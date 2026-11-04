// COPHONE: frontend Cloudflare Pages; backend Supabase Edge Functions.
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if(!url.pathname.startsWith('/api/'))return env.ASSETS.fetch(request);
  if(!env.COPHONE_EDGE_TOKEN||!env.SUPABASE_ANON_KEY)return new Response(JSON.stringify({error:'El servicio estÃ¡ en mantenimiento.'}),{status:503,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
  const headers=new Headers(request.headers);
  headers.set('X-Cophone-Proxy',env.COPHONE_EDGE_TOKEN);
  headers.set('X-Cophone-Client-IP',request.headers.get('CF-Connecting-IP')||'unknown');
  headers.delete('Host');headers.set('Authorization','Bearer '+env.SUPABASE_ANON_KEY);headers.set('apikey',env.SUPABASE_ANON_KEY);
  try{
   const response=await fetch('https://fcuubcexadtqgwrbsbvt.supabase.co/functions/v1/cophone'+url.pathname+url.search,{method:request.method,headers,...(['GET','HEAD'].includes(request.method)?{}:{body:request.body}),redirect:'manual',signal:AbortSignal.timeout(25000)});
   if(response.status>=300 && response.status<400)throw Error('Unexpected redirect');
   return response;
  }catch(error){console.error("COPHONE proxy:",error.name,String(error.message).replace(env.COPHONE_EDGE_TOKEN,"[redacted]"));return new Response(JSON.stringify({error:'El servicio no estÃ¡ disponible temporalmente. No se ha realizado ningÃºn cobro.'}),{status:503,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});}
 }
};
