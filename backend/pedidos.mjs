function quoteOutput(row,admin=false) {
 const result={id:row.id,status:row.status,createdAt:row.created_at,items:JSON.parse(row.items_json)};
 if(admin)Object.assign(result,{name:row.customer_name,email:row.customer_email,phone:row.phone,city:row.city,note:row.note,emailStatus:row.email_status,emailError:row.email_error});
 return result;
}
async function notifySeller(db,row,env) {
 if(row.email_status==='sent')return 'sent';
 if(!env.RESEND_API_KEY)return 'pending';
 const claim=await db.prepare("UPDATE quote_requests SET email_status='sending',email_attempt_at=? WHERE id=? AND (email_status IN ('pending','failed') OR (email_status='sending' AND email_attempt_at<?)) RETURNING id").bind(now(),row.id,now()-120).first();
 if(!claim)return row.email_status;
 let status='failed',reason='unavailable';
 try {
  const items=JSON.parse(row.items_json);
  const content=['Nuevo pedido de COPHONE: '+row.id,'','Cliente: '+row.customer_name,'Correo: '+row.customer_email,'Teléfono: '+row.phone,'Ciudad: '+row.city,'',...items.map(p=>`${p.name} (${p.storage}) × ${p.qty} — ${p.price===null?'Precio por cotizar':'S/ '+p.price.toFixed(2)}`),'','Nota: '+row.note,'','Pedido pendiente de cotización/confirmación. No se realizó ningún cobro.','Panel: https://cophone.pages.dev/#/vendedor'].join('\n');
  const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'cophone-request-'+row.id},body:JSON.stringify({from:'COPHONE <onboarding@resend.dev>',to:[env.ORDER_NOTIFICATION_EMAIL||settings(env).adminEmail],reply_to:row.customer_email,subject:'Nuevo pedido COPHONE · '+row.id.slice(0,8),text:content}),signal:AbortSignal.timeout(8000)});
  if(response.ok){status='sent';reason='';}else reason='provider_'+response.status;
 }catch{reason='timeout_or_network';}
 await db.prepare('UPDATE quote_requests SET email_status=?,email_error=? WHERE id=?').bind(status,reason,row.id).run();
 return status;
}
async function quoteRoutes(route,request,db,env,url) {
 if(route==='POST /api/requests'){
  const data=await readBody(request);
  if(data.website)return json({error:'Revisa los datos del pedido.'},400);
  if(data.consent!==true)fail(400,'Acepta el uso de tus datos para gestionar el pedido.');
  const key=text(data.idempotencyKey,'Referencia',36,36);if(!/^[a-f0-9-]{36}$/.test(key))fail(400,'Referencia no válida.');
  const name=text(data.name,'Nombre',100,2),address=email(data.email),phone=text(data.phone,'Teléfono',25,7),city=text(data.city,'Ciudad',80,2),note=text(typeof data.note==='string'?data.note.replace(/\r?\n/g,' '):'','Nota',1000);
  if(!/^[+()\d\s-]{7,25}$/.test(phone))fail(400,'Revisa tu teléfono.');
  if(!Array.isArray(data.items)||data.items.length<1||data.items.length>10)fail(400,'Elige entre 1 y 10 modelos.');
  const selection=data.items.map(item=>{if(!item||!/^[a-z0-9-]{2,40}$/.test(item.id)||!Number.isInteger(item.qty)||item.qty<1||item.qty>5)fail(400,'Revisa los modelos y cantidades.');return {id:item.id,qty:item.qty};}).sort((a,b)=>a.id.localeCompare(b.id));
  if(new Set(selection.map(p=>p.id)).size!==selection.length)fail(400,'No repitas modelos.');
  const fingerprint=await digest(JSON.stringify({name,address,phone,city,note,selection}));
  let row=await db.prepare('SELECT * FROM quote_requests WHERE idempotency_key=?').bind(key).first();
  if(row){if(row.request_hash!==fingerprint)fail(409,'Esta referencia ya se usó para otro pedido.');return json({request:quoteOutput(row),duplicate:true});}
  await limit(db,request,'quote-request',5,3600);
  const catalog=(await db.prepare('SELECT * FROM products WHERE active=1 ORDER BY sort_order,id LIMIT 200').all()).results;
  const items=selection.map(item=>{const p=catalog.find(p=>p.id===item.id);if(!p)fail(409,'Un modelo ya no está disponible en el catálogo.');return {id:p.id,name:p.name,storage:p.storage,qty:item.qty,price:p.tag==='price_pending'?null:p.price_cents/100};});
  const id=crypto.randomUUID();
  try{await db.prepare('INSERT INTO quote_requests (id,idempotency_key,request_hash,customer_name,customer_email,phone,city,note,items_json,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)').bind(id,key,fingerprint,name,address,phone,city,note,JSON.stringify(items),now(),now()).run();}
  catch(error){if(!String(error).includes('UNIQUE'))throw error;row=await db.prepare('SELECT * FROM quote_requests WHERE idempotency_key=?').bind(key).first();if(!row||row.request_hash!==fingerprint)fail(409,'Referencia ya utilizada.');return json({request:quoteOutput(row),duplicate:true});}
  row=await db.prepare('SELECT * FROM quote_requests WHERE id=?').bind(id).first();
  try{await notifySeller(db,row,env);}catch{console.error('COPHONE: pedido guardado; aviso pendiente.');}
  return json({request:quoteOutput(row)},201);
 }
 if(url.pathname.startsWith('/api/admin/requests')){
  const admin=await administrator(db,request);
  if(route==='GET /api/admin/requests')return json({requests:(await db.prepare('SELECT * FROM quote_requests ORDER BY created_at DESC,id DESC LIMIT 50').all()).results.map(r=>quoteOutput(r,true))});
  const match=url.pathname.match(/^\/api\/admin\/requests\/([a-f0-9-]{36})(\/notify)?$/);
  if(match){
   const row=await db.prepare('SELECT * FROM quote_requests WHERE id=?').bind(match[1]).first();if(!row)fail(404,'Pedido no encontrado.');
   if(request.method==='PATCH'&&!match[2]){const data=await readBody(request);if(!['nuevo','contactado','cotizado','cerrado','cancelado'].includes(data.status))fail(400,'Estado no válido.');await db.prepare('UPDATE quote_requests SET status=?,updated_at=? WHERE id=?').bind(data.status,now(),row.id).run();return json({ok:true});}
   if(request.method==='POST'&&match[2]){await limit(db,request,'quote-notify',20,3600,admin.id);return json({emailStatus:await notifySeller(db,row,env)});}
  }
 }
 return null;
}
