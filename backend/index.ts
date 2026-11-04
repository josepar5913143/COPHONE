const queryIds=new Map([["INSERT INTO rate_limits (key,hits,expires_at) VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET hits=hits+1 WHERE hits<? RETURNING hits", "q0"], ["SELECT u.*,s.token_hash FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>? AND u.disabled=0", "q1"], ["DELETE FROM sessions WHERE expires_at<=? OR (user_id=? AND token_hash NOT IN (SELECT token_hash FROM sessions WHERE user_id=? ORDER BY created_at DESC LIMIT 4))", "q2"], ["INSERT INTO sessions (token_hash,user_id,created_at,expires_at) VALUES (?,?,?,?)", "q3"], ["DELETE FROM rate_limits WHERE key IN (SELECT key FROM rate_limits WHERE expires_at<? LIMIT 100)", "q4"], ["SELECT * FROM products WHERE active=1 ORDER BY sort_order,id LIMIT 200", "q5"], ["INSERT INTO contact_messages (id,name,email,subject,message,created_at) VALUES (?,?,?,?,?,?)", "q6"], ["SELECT id FROM users WHERE email=?", "q7"], ["SELECT value FROM settings WHERE key='admin_activated'", "q8"], ["INSERT INTO users (id,email,name,password_hash,password_salt,role,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?)", "q9"], ["INSERT INTO settings (key,value) VALUES ('admin_activated',?)", "q10"], ["SELECT * FROM users WHERE id=?", "q11"], ["SELECT * FROM users WHERE email=?", "q12"], ["DELETE FROM sessions WHERE token_hash=?", "q13"], ["UPDATE users SET name=?,phone=?,city=?,address=?,updated_at=? WHERE id=?", "q14"], ["UPDATE users SET state_json=? WHERE id=?", "q15"], ["UPDATE users SET password_hash=?,password_salt=?,updated_at=? WHERE id=?", "q16"], ["DELETE FROM sessions WHERE user_id=?", "q17"], ["SELECT * FROM orders WHERE user_id=? ORDER BY created_at DESC,id DESC LIMIT 50", "q18"], ["SELECT * FROM orders WHERE user_id=? AND idempotency_key=?", "q19"], ["INSERT INTO orders (id,user_id,customer_name,customer_email,items_json,total_cents,status,note,idempotency_key,request_hash,created_at,updated_at) VALUES (?,?,?,?,?,?,'recibida',?,?,?,?,?)", "q20"], ["SELECT * FROM orders WHERE id=?", "q21"], ["SELECT id,name,email,subject,message,created_at FROM contact_messages ORDER BY created_at DESC LIMIT 50", "q22"], ["SELECT COUNT(*) AS total FROM users WHERE disabled=0", "q23"], ["SELECT COUNT(*) AS total FROM products WHERE active=1", "q24"], ["SELECT COUNT(*) AS total FROM orders WHERE status='recibida'", "q25"], ["SELECT * FROM products ORDER BY sort_order,id LIMIT 200", "q26"], ["INSERT INTO products (id,name,category,tag,price_cents,storage,spec,features_json,color,stock,active,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)", "q27"], ["UPDATE products SET name=?,category=?,tag=?,price_cents=?,storage=?,spec=?,features_json=?,color=?,stock=?,active=?,updated_at=? WHERE id=?", "q28"], ["SELECT * FROM orders WHERE id>? ORDER BY id LIMIT 26", "q29"], ["UPDATE orders SET status=?,updated_at=? WHERE id=?", "q30"], ["SELECT id,email,name,role,disabled,created_at FROM users WHERE id>? ORDER BY id LIMIT 26", "q31"], ["SELECT role FROM users WHERE id=?", "q32"], ["UPDATE users SET disabled=?,updated_at=? WHERE id=?", "q33"], ["SELECT * FROM products WHERE id IN (?) AND active=1", "q34"], ["SELECT * FROM products WHERE id IN (?,?) AND active=1", "q35"], ["SELECT * FROM products WHERE id IN (?,?,?) AND active=1", "q36"], ["SELECT * FROM products WHERE id IN (?,?,?,?) AND active=1", "q37"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?) AND active=1", "q38"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?) AND active=1", "q39"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?) AND active=1", "q40"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?) AND active=1", "q41"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?) AND active=1", "q42"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?) AND active=1", "q43"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q44"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q45"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q46"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q47"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q48"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q49"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q50"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q51"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q52"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q53"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q54"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q55"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q56"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q57"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q58"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q59"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q60"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q61"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q62"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q63"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q64"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q65"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q66"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q67"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q68"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q69"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q70"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q71"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q72"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q73"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q74"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q75"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q76"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q77"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q78"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q79"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q80"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q81"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q82"], ["SELECT * FROM products WHERE id IN (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) AND active=1", "q83"]]);
for(const [sql,id] of [["SELECT * FROM quote_requests WHERE idempotency_key=?", "r0"], ["INSERT INTO quote_requests (id,idempotency_key,request_hash,customer_name,customer_email,phone,city,note,items_json,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)", "r1"], ["SELECT * FROM quote_requests WHERE id<? ORDER BY id DESC LIMIT 51", "r2"], ["SELECT * FROM quote_requests ORDER BY created_at DESC,id DESC LIMIT 50", "r3"], ["UPDATE quote_requests SET status=?,updated_at=? WHERE id=?", "r4"], ["SELECT * FROM quote_requests WHERE id=?", "r5"], ["UPDATE quote_requests SET email_status='sending',email_attempt_at=? WHERE id=? AND (email_status IN ('pending','failed') OR (email_status='sending' AND email_attempt_at<?)) RETURNING id", "r6"], ["UPDATE quote_requests SET email_status=?,email_error=? WHERE id=?", "r7"], ["SELECT COUNT(*) AS total FROM quote_requests WHERE status='nuevo'", "r8"]])queryIds.set(sql,id);
class SupabaseDatabase {
 constructor(url,key){this.url=url;this.key=key;}
 prepare(sql){
  const id=queryIds.get(sql);if(!id)throw Error('Unknown database operation');
  const db=this;return {id,values:[],bind(...values){this.values=values;return this;},async first(){return (await db.batch([this]))[0].results[0]||null;},async all(){return (await db.batch([this]))[0];},async run(){return (await db.batch([this]))[0];}};
 }
 async batch(statements){
  const r=await fetch(this.url+'/rest/v1/rpc/cophone_queries',{method:'POST',headers:{apikey:this.key,Authorization:'Bearer '+this.key,'Content-Type':'application/json'},body:JSON.stringify({commands:statements.map(s=>({id:s.id,values:s.values}))}),signal:AbortSignal.timeout(15000)});
  const data=await r.json();if(!r.ok)throw Error(data.code==='23505'?'UNIQUE constraint':('Database operation failed: '+(data.code||r.status)));return data;
 }
}

// COPHONE: API para Cloudflare Pages + D1. No requiere paquetes externos.
const verifiedMetadata = {"iphone-16": {"id": "iphone-16", "name": "iPhone 16", "brand": "Apple", "category": "premium", "tag": "Apple", "price": null, "storage": "128 GB", "storageGb": 128, "ram": null, "camera": 48, "os": "iOS", "osFull": "iOS", "battery": null, "batteryNote": "Apple publica hasta 22 horas de reproducción de vídeo; no publica capacidad en mAh. Valores de laboratorio.", "spec": "Pantalla OLED de 6,1 pulgadas y cámara principal de 48 MP.", "features": ["Chip A18", "USB-C", "Dynamic Island"], "device": "#171717", "image": "activos/productos/iphone-16.png", "colors": [{"name": "Black", "hex": "#171717"}, {"name": "White", "hex": "#F4F4F2"}, {"name": "Pink", "hex": "#EFA6C1"}, {"name": "Teal", "hex": "#85ADA6"}, {"name": "Ultramarine", "hex": "#6574CF"}], "source": "https://support.apple.com/en-us/121029", "stock": 0, "active": true, "createdAt": 1793664000, "soldCount": 0}, "iphone-16-plus": {"id": "iphone-16-plus", "name": "iPhone 16 Plus", "brand": "Apple", "category": "premium", "tag": "Apple", "price": null, "storage": "128 GB", "storageGb": 128, "ram": null, "camera": 48, "os": "iOS", "osFull": "iOS", "battery": null, "batteryNote": "Apple publica hasta 27 horas de reproducción de vídeo; no publica capacidad en mAh. Valores de laboratorio.", "spec": "Pantalla OLED de 6,7 pulgadas y cámara principal de 48 MP.", "features": ["Chip A18", "USB-C", "Dynamic Island"], "device": "#171717", "image": "activos/productos/iphone-16-plus.png", "colors": [{"name": "Black", "hex": "#171717"}, {"name": "White", "hex": "#F4F4F2"}, {"name": "Pink", "hex": "#EFA6C1"}, {"name": "Teal", "hex": "#85ADA6"}, {"name": "Ultramarine", "hex": "#6574CF"}], "source": "https://support.apple.com/en-us/121030", "stock": 0, "active": true, "createdAt": 1793664000, "soldCount": 0}, "iphone-16-pro": {"id": "iphone-16-pro", "name": "iPhone 16 Pro", "brand": "Apple", "category": "premium", "tag": "Apple", "price": null, "storage": "128 GB", "storageGb": 128, "ram": null, "camera": 48, "os": "iOS", "osFull": "iOS", "battery": null, "batteryNote": "Apple publica hasta 27 horas de reproducción de vídeo; no publica capacidad en mAh. Valores de laboratorio.", "spec": "Pantalla OLED de 6,3 pulgadas y cámara principal de 48 MP.", "features": ["Chip A18 Pro", "USB-C", "ProMotion hasta 120 Hz"], "device": "#3D3D3B", "image": "activos/productos/iphone-16-pro.png", "colors": [{"name": "Black Titanium", "hex": "#3D3D3B"}, {"name": "White Titanium", "hex": "#E9E7DF"}, {"name": "Natural Titanium", "hex": "#A5A197"}, {"name": "Desert Titanium", "hex": "#C6AD94"}], "source": "https://support.apple.com/en-us/121031", "stock": 0, "active": true, "createdAt": 1793664000, "soldCount": 0}, "iphone-16-pro-max": {"id": "iphone-16-pro-max", "name": "iPhone 16 Pro Max", "brand": "Apple", "category": "premium", "tag": "Apple", "price": null, "storage": "256 GB", "storageGb": 256, "ram": null, "camera": 48, "os": "iOS", "osFull": "iOS", "battery": null, "batteryNote": "Apple publica hasta 33 horas de reproducción de vídeo; no publica capacidad en mAh. Valores de laboratorio.", "spec": "Pantalla OLED de 6,9 pulgadas y cámara principal de 48 MP.", "features": ["Chip A18 Pro", "USB-C", "ProMotion hasta 120 Hz"], "device": "#3D3D3B", "image": "activos/productos/iphone-16-pro-max.png", "colors": [{"name": "Black Titanium", "hex": "#3D3D3B"}, {"name": "White Titanium", "hex": "#E9E7DF"}, {"name": "Natural Titanium", "hex": "#A5A197"}, {"name": "Desert Titanium", "hex": "#C6AD94"}], "source": "https://support.apple.com/en-us/121032", "stock": 0, "active": true, "createdAt": 1793664000, "soldCount": 0}, "galaxy-s26": {"id": "galaxy-s26", "name": "Galaxy S26", "brand": "Samsung", "category": "premium", "tag": "Samsung", "price": null, "storage": "256 GB", "storageGb": 256, "ram": 12, "camera": 50, "os": "Android", "osFull": "Android 16 / One UI 8.5", "battery": 4300, "batteryNote": "Capacidad típica publicada por Samsung.", "spec": "Pantalla AMOLED de 6,3 pulgadas y cámara principal de 50 MP.", "features": ["Hasta 120 Hz", "12 GB RAM", "USB-C"], "device": "#6A668B", "image": "activos/productos/galaxy-s26.jpg", "colors": [{"name": "Cobalt Violet", "hex": "#6A668B"}, {"name": "Black", "hex": "#28292D"}, {"name": "White", "hex": "#F2F1EC"}], "source": "https://api.samsungmobilepress.com/press-releases/samsung-unveils-galaxy-s26-series-intuitive-galaxy-ai", "stock": 0, "active": true, "createdAt": 1793664000, "soldCount": 0}, "galaxy-s26-plus": {"id": "galaxy-s26-plus", "name": "Galaxy S26+", "brand": "Samsung", "category": "premium", "tag": "Samsung", "price": null, "storage": "256 GB", "storageGb": 256, "ram": 12, "camera": 50, "os": "Android", "osFull": "Android 16 / One UI 8.5", "battery": 4900, "batteryNote": "Capacidad típica publicada por Samsung.", "spec": "Pantalla AMOLED de 6,7 pulgadas y cámara principal de 50 MP.", "features": ["Hasta 120 Hz", "12 GB RAM", "USB-C"], "device": "#6A668B", "image": "activos/productos/galaxy-s26-plus.jpg", "colors": [{"name": "Cobalt Violet", "hex": "#6A668B"}, {"name": "Black", "hex": "#28292D"}, {"name": "White", "hex": "#F2F1EC"}], "source": "https://api.samsungmobilepress.com/press-releases/samsung-unveils-galaxy-s26-series-intuitive-galaxy-ai", "stock": 0, "active": true, "createdAt": 1793664000, "soldCount": 0}, "galaxy-s26-ultra": {"id": "galaxy-s26-ultra", "name": "Galaxy S26 Ultra", "brand": "Samsung", "category": "premium", "tag": "Samsung", "price": null, "storage": "256 GB", "storageGb": 256, "ram": 12, "camera": 200, "os": "Android", "osFull": "Android 16 / One UI 8.5", "battery": 5000, "batteryNote": "Capacidad típica publicada por Samsung.", "spec": "Pantalla AMOLED de 6,9 pulgadas y cámara principal de 200 MP.", "features": ["Hasta 120 Hz", "S Pen", "Snapdragon 8 Elite Gen 5 for Galaxy"], "device": "#6A668B", "image": "activos/productos/galaxy-s26-ultra.jpg", "colors": [{"name": "Cobalt Violet", "hex": "#6A668B"}, {"name": "Black", "hex": "#28292D"}, {"name": "White", "hex": "#F2F1EC"}], "source": "https://api.samsungmobilepress.com/press-releases/samsung-unveils-galaxy-s26-series-intuitive-galaxy-ai", "stock": 0, "active": true, "createdAt": 1793664000, "soldCount": 0}, "galaxy-z-fold7": {"id": "galaxy-z-fold7", "name": "Galaxy Z Fold7", "brand": "Samsung", "category": "fold", "tag": "Samsung", "price": null, "storage": "256 GB", "storageGb": 256, "ram": 12, "camera": 200, "os": "Android", "osFull": "Android 16 / One UI 8", "battery": 4400, "batteryNote": "Capacidad típica de las dos baterías combinadas.", "spec": "Teléfono plegable con pantalla interior de 8 pulgadas.", "features": ["Pantalla exterior de 6,5 pulgadas", "Snapdragon 8 Elite for Galaxy", "Hasta 120 Hz"], "device": "#596C80", "image": "activos/productos/galaxy-z-fold7.jpg", "colors": [{"name": "Blue Shadow", "hex": "#596C80"}, {"name": "Silver Shadow", "hex": "#B7BCC2"}, {"name": "Jetblack", "hex": "#232427"}], "source": "https://news.samsung.com/global/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones", "stock": 0, "active": true, "createdAt": 1793664000, "soldCount": 0}, "xiaomi-17": {"id": "xiaomi-17", "name": "Xiaomi 17", "brand": "Xiaomi", "category": "premium", "tag": "Xiaomi", "price": null, "storage": "256 GB", "storageGb": 256, "ram": 12, "camera": 50, "os": "Android", "osFull": "Android / Xiaomi HyperOS", "battery": 6330, "batteryNote": "Capacidad típica del modelo global; no mezclar con la variante china.", "spec": "Pantalla OLED de 6,3 pulgadas y sistema de cámaras Leica.", "features": ["Snapdragon 8 Elite Gen 5", "Carga por cable de hasta 100 W", "Pantalla de hasta 120 Hz"], "device": "#DEBECA", "image": "activos/productos/xiaomi-17.jpg", "colors": [{"name": "Alpine Pink", "hex": "#DEBECA"}, {"name": "Ice Blue", "hex": "#B4CBDC"}, {"name": "Black", "hex": "#232427"}, {"name": "Venture Green", "hex": "#7A8A72"}], "source": "https://www.mi.com/global/product/xiaomi-17/specs/", "stock": 0, "active": true, "createdAt": 1793664000, "soldCount": 0}, "pixel-11": {"id": "pixel-11", "name": "Pixel 11", "brand": "Google", "category": "premium", "tag": "Google", "price": null, "storage": "256 GB", "storageGb": 256, "ram": 12, "camera": 48, "os": "Android", "osFull": "Android", "battery": 4985, "batteryNote": "Capacidad típica; capacidad mínima publicada de 4840 mAh.", "spec": "Pantalla Actua de 6,3 pulgadas y procesador Tensor G6.", "features": ["Google Tensor G6", "Pantalla de hasta 120 Hz", "Teleobjetivo óptico 5x"], "device": "#E3E7E5", "image": "activos/productos/pixel-11.webp", "colors": [{"name": "Frost", "hex": "#E3E7E5"}, {"name": "Hibiscus", "hex": "#D96883"}, {"name": "Pistachio", "hex": "#C7D2A5"}, {"name": "Obsidian", "hex": "#343639"}], "source": "https://support.google.com/pixelphone/answer/7158570?hl=en", "stock": 0, "active": true, "createdAt": 1793664000, "soldCount": 0}, "motorola-edge-50-ultra": {"id": "motorola-edge-50-ultra", "name": "Motorola edge 50 ultra", "brand": "Motorola", "category": "premium", "tag": "Motorola", "price": null, "storage": "512 GB", "storageGb": 512, "ram": 12, "camera": 50, "os": "Android", "osFull": "Android 14", "battery": 4500, "batteryNote": "Capacidad típica; referencia regional de Argentina.", "spec": "Pantalla pOLED de 6,7 pulgadas y cámara principal de 50 MP.", "features": ["Snapdragon 8s Gen 3", "Pantalla de hasta 144 Hz", "Carga por cable de hasta 125 W"], "device": "#575C56", "image": "activos/productos/motorola-edge-50-ultra.png", "colors": [{"name": "Forest Grey", "hex": "#575C56"}], "source": "https://www.motorola.com.ar/motorola-edge-50-ultra/p", "stock": 0, "active": true, "createdAt": 1793664000, "soldCount": 0}};
const COOKIE = "__Host-cophone_session";
const SESSION_SECONDS = 60 * 60 * 24 * 7;
const encoder = new TextEncoder();
const ORDER_STATUSES = ["recibida", "en_revision", "confirmada", "cancelada"];
const securityHeaders = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "same-origin",
  "Vary": "Cookie, Origin"
};

class ApiError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
const fail = (status, message) => { throw new ApiError(status, message); };
const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {status, headers: {...securityHeaders, ...headers}});
const now = () => Math.floor(Date.now() / 1000);
const hex = bytes => [...new Uint8Array(bytes)].map(value => value.toString(16).padStart(2, "0")).join("");
const random = () => hex(crypto.getRandomValues(new Uint8Array(32)));
const digest = async text => hex(await crypto.subtle.digest("SHA-256", encoder.encode(text)));
const safeEqual = (a, b) => {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let difference = 0;
  for (let i = 0; i < a.length; i++) difference |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return difference === 0;
};
function settings(env) {
  try {
    const value = JSON.parse(env.COPHONE_CONFIG || "{}");
    if (!value.passwordPepper || !value.adminEmail || !value.adminSetupHash) throw new Error();
    return value;
  } catch { fail(503, "Las cuentas están en mantenimiento. Inténtalo más tarde."); }
}
function text(value, label, maximum = 120, minimum = 0) {
  if (typeof value !== "string") fail(400, `${label}: valor no válido.`);
  const clean = value.trim();
  if (clean.length < minimum || clean.length > maximum || /[\u0000-\u001f]/.test(clean)) fail(400, `${label}: revisa la longitud o los caracteres.`);
  return clean;
}
function email(value) {
  const clean = text(value, "Correo", 254, 5).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) fail(400, "Introduce un correo válido.");
  return clean;
}
function password(value) {
  if (typeof value !== "string" || value.length < 12 || value.length > 128) fail(400, "La contraseña debe tener entre 12 y 128 caracteres.");
  return value;
}
async function passwordHash(value, salt, pepper) {
  const pepperKey = await crypto.subtle.importKey("raw", encoder.encode(pepper), {name:"HMAC",hash:"SHA-256"}, false, ["sign"]);
  const material = await crypto.subtle.sign("HMAC", pepperKey, encoder.encode(value));
  const key = await crypto.subtle.importKey("raw", material, "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:encoder.encode(salt),iterations:100000}, key, 256));
}
async function readBody(request) {
  if (!request.headers.get("Content-Type")?.toLowerCase().startsWith("application/json")) fail(415, "Se requiere JSON.");
  if (Number(request.headers.get("Content-Length")) > 32768) fail(413, "La solicitud es demasiado grande.");
  const reader = request.body?.getReader();
  if (!reader) fail(400, "Faltan los datos.");
  const chunks = [];
  let length = 0;
  while (true) {
    const chunk = await reader.read();
    if (chunk.done) break;
    length += chunk.value.length;
    if (length > 32768) { await reader.cancel(); fail(413, "La solicitud es demasiado grande."); }
    chunks.push(chunk.value);
  }
  const data = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { data.set(chunk, offset); offset += chunk.length; }
  try {
    const value = JSON.parse(new TextDecoder().decode(data));
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error();
    return value;
  } catch { fail(400, "Los datos enviados no son válidos."); }
}
function guardOrigin(request, url) {
  if (["GET", "HEAD"].includes(request.method)) return;
  if (request.headers.get("Origin") !== url.origin || request.headers.get("X-Cophone-Request") !== "1") fail(403, "Origen no permitido.");
  if (request.headers.get("Sec-Fetch-Site") === "cross-site") fail(403, "Origen no permitido.");
}
async function limit(db, request, bucket, maximum, seconds, suffix = "") {
  const stamp = now();
  const ip = request.headers.get("CF-Connecting-IP") || "local";
  const key = await digest(`${bucket}:${ip}:${suffix}:${Math.floor(stamp / seconds)}`);
  const row = await db.prepare("INSERT INTO rate_limits (key,hits,expires_at) VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET hits=hits+1 WHERE hits<? RETURNING hits").bind(key, stamp + seconds * 2, maximum).first();
  if (!row) fail(429, "Demasiados intentos. Espera unos minutos antes de volver a intentarlo.");
}
function publicUser(user) {
  return {id:user.id,email:user.email,name:user.name,phone:user.phone,city:user.city,address:user.address,role:user.role,createdAt:user.created_at};
}
function parseCookie(request) {
  const token = (request.headers.get("Cookie") || "").split(";").map(part => part.trim()).find(part => part.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  return /^[a-f0-9]{64}$/.test(token || "") ? token : null;
}
async function session(db, request, required = true) {
  const token = parseCookie(request);
  if (!token) { if (required) fail(401, "Inicia sesión para continuar."); return null; }
  const hash = await digest(token);
  const user = await db.prepare("SELECT u.*,s.token_hash FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>? AND u.disabled=0").bind(hash, now()).first();
  if (!user && required) fail(401, "Tu sesión caducó. Vuelve a entrar.");
  return user;
}
async function administrator(db, request) {
  const user = await session(db, request);
  if (user.role !== "admin") fail(403, "Esta acción requiere una cuenta administradora.");
  return user;
}
async function newSession(db, userId) {
  const token = random();
  await db.batch([
    db.prepare("DELETE FROM sessions WHERE expires_at<=? OR (user_id=? AND token_hash NOT IN (SELECT token_hash FROM sessions WHERE user_id=? ORDER BY created_at DESC LIMIT 4))").bind(now(), userId, userId),
    db.prepare("INSERT INTO sessions (token_hash,user_id,created_at,expires_at) VALUES (?,?,?,?)").bind(await digest(token), userId, now(), now()+SESSION_SECONDS),
    db.prepare("DELETE FROM rate_limits WHERE key IN (SELECT key FROM rate_limits WHERE expires_at<? LIMIT 100)").bind(now())
  ]);
  return `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_SECONDS}`;
}
function productOutput(row) {
  return {...verifiedMetadata[row.id],id:row.id,name:row.name,category:row.category,tag:row.tag,price:row.tag === "price_pending" ? null : row.price_cents/100,storage:row.storage,spec:row.spec,features:JSON.parse(row.features_json),device:row.color,wallpaper:`linear-gradient(145deg,#102342,${row.color} 60%,#bddcf2)`,stock:row.stock,active:Boolean(row.active)};
}
function productInput(data, existingId = null) {
  const id = existingId || text(data.id, "Identificador", 40, 2);
  if (!/^[a-z0-9][a-z0-9-]{1,39}$/.test(id)) fail(400, "Usa letras minúsculas, números y guiones en el identificador.");
  const category = text(data.category, "Categoría", 20, 1);
  if (!["premium","fold","value"].includes(category)) fail(400, "Categoría no válida.");
  if (data.price !== null && (typeof data.price !== "number" || !Number.isFinite(data.price) || data.price < 1 || data.price > 999999)) fail(400, "Precio no válido.");
  if (!Number.isInteger(data.stock) || data.stock < 0 || data.stock > 99999) fail(400, "Stock no válido.");
  if (typeof data.active !== "boolean") fail(400, "Estado de producto no válido.");
  const features = data.features;
  if (!Array.isArray(features) || features.length < 1 || features.length > 8) fail(400, "Añade de 1 a 8 características.");
  const color = text(data.color, "Color", 7, 7);
  if (!/^#[a-f0-9]{6}$/i.test(color)) fail(400, "Color no válido.");
  return [id,text(data.name,"Nombre",100,2),category,data.price === null ? "price_pending" : (text(data.tag,"Etiqueta",40) === "price_pending" ? "" : data.tag.trim()),data.price === null ? 1 : Math.round(data.price*100),text(data.storage,"Almacenamiento",30,1),text(data.spec,"Resumen",200,1),JSON.stringify(features.map(value => text(value,"Característica",140,1))),color,data.stock,data.active?1:0,now()];
}
function stateInput(data) {
  const favorites = data.favorites;
  const cart = data.cart;
  if (!Array.isArray(favorites) || favorites.length > 100 || !Array.isArray(cart) || cart.length > 50) fail(400, "La selección es demasiado grande.");
  const validId = id => typeof id === "string" && /^[a-z0-9][a-z0-9-]{1,39}$/.test(id);
  if (favorites.some(id => !validId(id)) || cart.some(item => !item || !validId(item.id) || !Number.isInteger(item.qty) || item.qty < 1 || item.qty > 99)) fail(400, "Selección no válida.");
  const unique = new Map(cart.map(item => [item.id,{id:item.id,qty:item.qty}]));
  return {favorites:[...new Set(favorites)],cart:[...unique.values()]};
}
function orderOutput(row) {
  return {id:row.id,userId:row.user_id,name:row.customer_name,email:row.customer_email,items:JSON.parse(row.items_json),total:row.total_cents/100,status:row.status,paymentStatus:"proximamente",createdAt:row.created_at,note:row.note};
}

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

async function api(request, env, url) {
  if (!env.DB) fail(503, "Las cuentas están en mantenimiento. Inténtalo más tarde.");
  const db = env.DB;
  guardOrigin(request, url);
  const route = `${request.method} ${url.pathname}`;
  const quoteResponse=await quoteRoutes(route,request,db,env,url);if(quoteResponse)return quoteResponse;
  if (route === "GET /api/health") return json({ok:true,service:"cophone",payments:"proximamente"});
  if (route === "GET /api/products") {
    const rows = await db.prepare("SELECT * FROM products WHERE active=1 ORDER BY sort_order,id LIMIT 200").all();
    return json({products:rows.results.map(productOutput)});
  }
  if (route === "POST /api/contact") {
    await limit(db,request,"contact",5,3600);
    const data = await readBody(request);
    if (data.website) return json({ok:true},201);
    if (data.consent !== true) fail(400,"Debes aceptar el uso de tus datos para responder la consulta.");
    const name=text(data.name,"Nombre",100,2), address=email(data.email), subject=text(data.subject,"Asunto",120,2);
    if (typeof data.message !== "string") fail(400,"Mensaje no válido.");
    const message=data.message.trim();
    if(message.length<10 || message.length>2000 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(message)) fail(400,"El mensaje debe tener entre 10 y 2000 caracteres.");
    await db.prepare("INSERT INTO contact_messages (id,name,email,subject,message,created_at) VALUES (?,?,?,?,?,?)").bind(crypto.randomUUID(),name,address,subject,message,now()).run();
    return json({ok:true},201);
  }
  if (route === "POST /api/auth/register") {
    await limit(db,request,"register",5,3600);
    const config = settings(env);
    const data = await readBody(request);
    const address = email(data.email);
    const name = text(data.name,"Nombre",80,2);
    const pass = password(data.password);
    const owner = address === config.adminEmail.toLowerCase();
    if (owner && !safeEqual(await digest(String(data.setupCode || "")),config.adminSetupHash)) fail(403,"Este correo está reservado. Introduce el código privado de activación del administrador.");
    if (await db.prepare("SELECT id FROM users WHERE email=?").bind(address).first()) fail(409,"No se pudo crear la cuenta con ese correo. Prueba iniciar sesión.");
    if (owner && await db.prepare("SELECT value FROM settings WHERE key='admin_activated'").first()) fail(409,"La administración ya fue activada.");
    const id = crypto.randomUUID();
    const salt = random();
    const hash = await passwordHash(pass,salt,config.passwordPepper);
    const insert = db.prepare("INSERT INTO users (id,email,name,password_hash,password_salt,role,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?)").bind(id,address,name,hash,salt,owner?"admin":"user",now(),now());
    try {
      if (owner) await db.batch([db.prepare("INSERT INTO settings (key,value) VALUES ('admin_activated',?)").bind(id),insert]);
      else await insert.run();
    } catch (error) {
      if (String(error).includes("UNIQUE")) fail(409,"No se pudo crear la cuenta. Prueba iniciar sesión.");
      throw error;
    }
    const cookie = await newSession(db,id);
    const user = await db.prepare("SELECT * FROM users WHERE id=?").bind(id).first();
    return json({user:publicUser(user),state:{cart:[],favorites:[]}},201,{"Set-Cookie":cookie});
  }
  if (route === "POST /api/auth/login") {
    await limit(db,request,"login",12,900);
    const data = await readBody(request);
    const address = email(data.email);
    const pass = password(data.password);
    await limit(db,request,"login-account",8,900,address);
    const config = settings(env);
    const user = await db.prepare("SELECT * FROM users WHERE email=?").bind(address).first();
    const hash = await passwordHash(pass,user?.password_salt || "cophone-invalid-user-salt",config.passwordPepper);
    if (!user || user.disabled || !safeEqual(hash,user.password_hash)) fail(401,"Correo o contraseña incorrectos.");
    const cookie = await newSession(db,user.id);
    return json({user:publicUser(user),state:JSON.parse(user.state_json)},200,{"Set-Cookie":cookie});
  }
  if (route === "POST /api/auth/logout") {
    const token = parseCookie(request);
    if (token) await db.prepare("DELETE FROM sessions WHERE token_hash=?").bind(await digest(token)).run();
    return json({ok:true},200,{"Set-Cookie":`${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`});
  }
  if (route === "GET /api/me") {
    const user = await session(db,request,false);
    return json(user ? {user:publicUser(user),state:JSON.parse(user.state_json)} : {user:null});
  }
  if (route === "PATCH /api/me") {
    const user = await session(db,request);
    await limit(db,request,"profile",30,3600,user.id);
    const data = await readBody(request);
    await db.prepare("UPDATE users SET name=?,phone=?,city=?,address=?,updated_at=? WHERE id=?").bind(text(data.name,"Nombre",80,2),text(data.phone||"","Teléfono",25),text(data.city||"","Ciudad",80),text(data.address||"","Dirección",200),now(),user.id).run();
    return json({user:publicUser(await db.prepare("SELECT * FROM users WHERE id=?").bind(user.id).first())});
  }
  if (route === "PUT /api/me/state") {
    const user = await session(db,request);
    await limit(db,request,"state",120,3600,user.id);
    const selection = stateInput(await readBody(request));
    await db.prepare("UPDATE users SET state_json=? WHERE id=?").bind(JSON.stringify(selection),user.id).run();
    return json({ok:true});
  }
  if (route === "POST /api/me/password") {
    const user = await session(db,request);
    await limit(db,request,"password",5,3600,user.id);
    const data = await readBody(request);
    const config = settings(env);
    if (!safeEqual(await passwordHash(password(data.currentPassword),user.password_salt,config.passwordPepper),user.password_hash)) fail(401,"La contraseña actual no es correcta.");
    const salt = random();
    const hash = await passwordHash(password(data.newPassword),salt,config.passwordPepper);
    await db.batch([db.prepare("UPDATE users SET password_hash=?,password_salt=?,updated_at=? WHERE id=?").bind(hash,salt,now(),user.id),db.prepare("DELETE FROM sessions WHERE user_id=?").bind(user.id)]);
    return json({ok:true},200,{"Set-Cookie":await newSession(db,user.id)});
  }
  if (route === "GET /api/me/orders") {
    const user = await session(db,request);
    const rows = await db.prepare("SELECT * FROM orders WHERE user_id=? ORDER BY created_at DESC,id DESC LIMIT 50").bind(user.id).all();
    return json({orders:rows.results.map(orderOutput)});
  }
  if (route === "POST /api/orders") {
    const user = await session(db,request);
    await limit(db,request,"orders",12,3600,user.id);
    const data = await readBody(request);
    const key = text(data.idempotencyKey,"Referencia",80,16);
    const selection = stateInput({cart:data.items,favorites:[]});
    if (!selection.cart.length || selection.cart.length > 20) fail(400,"Selecciona entre 1 y 20 modelos.");
    const note = text(data.note || "","Nota",500);
    const fingerprint = await digest(JSON.stringify({items:selection.cart,note}));
    const prior = await db.prepare("SELECT * FROM orders WHERE user_id=? AND idempotency_key=?").bind(user.id,key).first();
    if (prior) {
      if (prior.request_hash !== fingerprint) fail(409,"Esta referencia ya pertenece a otra solicitud.");
      return json({order:orderOutput(prior)});
    }
    const ids = selection.cart.map(item => item.id);
    const rows = await db.prepare(`SELECT * FROM products WHERE id IN (${ids.map(()=>"?").join(",")}) AND active=1`).bind(...ids).all();
    const items = selection.cart.map(item => {
      const product = rows.results.find(row => row.id === item.id);
      if (!product || product.tag === "price_pending" || product.stock < item.qty) fail(409,"Uno de los modelos ya no tiene disponibilidad suficiente. Revisa el catálogo.");
      return {id:product.id,name:product.name,qty:item.qty,price:product.price_cents/100};
    });
    const total = items.reduce((sum,item)=>sum+Math.round(item.price*100)*item.qty,0);
    if (!Number.isSafeInteger(data.expectedTotalCents) || data.expectedTotalCents !== total) fail(409,"Los precios cambiaron. Actualiza el catálogo y revisa el total antes de volver a enviar.");
    const id = crypto.randomUUID();
    try {
      await db.prepare("INSERT INTO orders (id,user_id,customer_name,customer_email,items_json,total_cents,status,note,idempotency_key,request_hash,created_at,updated_at) VALUES (?,?,?,?,?,?,'recibida',?,?,?,?,?)").bind(id,user.id,user.name,user.email,JSON.stringify(items),total,note,key,fingerprint,now(),now()).run();
    } catch(error) {
      if (!String(error).includes("UNIQUE")) throw error;
      const duplicate = await db.prepare("SELECT * FROM orders WHERE user_id=? AND idempotency_key=?").bind(user.id,key).first();
      if (!duplicate || duplicate.request_hash !== fingerprint) fail(409,"La solicitud ya fue enviada con otros datos.");
      return json({order:orderOutput(duplicate)});
    }
    return json({order:orderOutput(await db.prepare("SELECT * FROM orders WHERE id=?").bind(id).first())},201);
  }
  if (url.pathname.startsWith("/api/admin/")) {
    const admin = await administrator(db,request);
    if (route === "GET /api/admin/messages") return json({messages:(await db.prepare("SELECT id,name,email,subject,message,created_at FROM contact_messages ORDER BY created_at DESC LIMIT 50").all()).results});
    if (route === "GET /api/admin/overview") {
      const results = await db.batch([db.prepare("SELECT COUNT(*) AS total FROM users WHERE disabled=0"),db.prepare("SELECT COUNT(*) AS total FROM products WHERE active=1"),db.prepare("SELECT COUNT(*) AS total FROM orders WHERE status='recibida'")]);
      return json({users:results[0].results[0].total,products:results[1].results[0].total,requests:results[2].results[0].total,payments:"proximamente"});
    }
    if (route === "GET /api/admin/products") return json({products:(await db.prepare("SELECT * FROM products ORDER BY sort_order,id LIMIT 200").all()).results.map(productOutput)});
    if (route === "POST /api/admin/products") {
      await limit(db,request,"admin-write",120,3600,admin.id);
      const values = productInput(await readBody(request));
      try { await db.prepare("INSERT INTO products (id,name,category,tag,price_cents,storage,spec,features_json,color,stock,active,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)").bind(...values).run(); }
      catch(error) { if (String(error).includes("UNIQUE")) fail(409,"Ya existe un producto con ese identificador."); throw error; }
      return json({ok:true},201);
    }
    const productMatch = url.pathname.match(/^\/api\/admin\/products\/([a-z0-9-]{2,40})$/);
    if (request.method === "PATCH" && productMatch) {
      await limit(db,request,"admin-write",120,3600,admin.id);
      const values = productInput(await readBody(request),productMatch[1]);
      const result = await db.prepare("UPDATE products SET name=?,category=?,tag=?,price_cents=?,storage=?,spec=?,features_json=?,color=?,stock=?,active=?,updated_at=? WHERE id=?").bind(...values.slice(1),values[0]).run();
      if (!result.meta.changes) fail(404,"Producto no encontrado.");
      return json({ok:true});
    }
    if (route === "GET /api/admin/orders") {
      const cursor = url.searchParams.get("cursor") || "";
      const rows = await db.prepare("SELECT * FROM orders WHERE id>? ORDER BY id LIMIT 26").bind(cursor).all();
      const visible = rows.results.slice(0,25);
      return json({orders:visible.map(orderOutput),next:rows.results.length>25?visible.at(-1).id:null});
    }
    const orderMatch = url.pathname.match(/^\/api\/admin\/orders\/([a-f0-9-]{36})$/);
    if (request.method === "PATCH" && orderMatch) {
      const data = await readBody(request);
      if (!ORDER_STATUSES.includes(data.status)) fail(400,"Estado no válido.");
      const result = await db.prepare("UPDATE orders SET status=?,updated_at=? WHERE id=?").bind(data.status,now(),orderMatch[1]).run();
      if (!result.meta.changes) fail(404,"Solicitud no encontrada.");
      return json({ok:true});
    }
    if (route === "GET /api/admin/users") {
      const cursor = url.searchParams.get("cursor") || "";
      const rows = await db.prepare("SELECT id,email,name,role,disabled,created_at FROM users WHERE id>? ORDER BY id LIMIT 26").bind(cursor).all();
      return json({users:rows.results.slice(0,25),next:rows.results.length>25?rows.results[24].id:null});
    }
    const userMatch = url.pathname.match(/^\/api\/admin\/users\/([a-f0-9-]{36})$/);
    if (request.method === "PATCH" && userMatch) {
      const data = await readBody(request);
      if (typeof data.disabled !== "boolean") fail(400,"Estado no válido.");
      if (userMatch[1] === admin.id) fail(400,"No puedes suspender tu propia cuenta.");
      const target = await db.prepare("SELECT role FROM users WHERE id=?").bind(userMatch[1]).first();
      if (!target) fail(404,"Cuenta no encontrada.");
      if (target.role === "admin") fail(400,"Las cuentas administradoras no pueden suspenderse desde este panel.");
      await db.batch([db.prepare("UPDATE users SET disabled=?,updated_at=? WHERE id=?").bind(data.disabled?1:0,now(),userMatch[1]),db.prepare("DELETE FROM sessions WHERE user_id=?").bind(userMatch[1])]);
      return json({ok:true});
    }
  }
  fail(404,"Esta ruta no existe.");
}

const application = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    try { return await api(request,env,url); }
    catch(error) {
      if (error instanceof ApiError) return json({error:error.message},error.status,error.status===429?{"Retry-After":"900"}:{});
      console.error("COPHONE API:", String(error?.message || "Error interno").replace(/(password|cookie|token|secret)[^\s]*/gi,"[redactado]"));
      return json({error:"El servicio no está disponible temporalmente. No se ha realizado ningún cobro."},503);
    }
  }
};

const database=new SupabaseDatabase(Deno.env.get('SUPABASE_URL'),Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'));
Deno.serve(async request=>{
 const incoming=request.headers.get('X-Cophone-Proxy')||'';
 const expected=Deno.env.get('COPHONE_PROXY_TOKEN')||'';
 if(!expected || !safeEqual(incoming,expected))return json({error:'Acceso no permitido.'},403);
 const url=new URL(request.url);
 const path=url.pathname.replace(/^\/cophone(?=\/)/,'').replace(/^\/functions\/v1\/cophone(?=\/)/,'');
 if(!path.startsWith('/api/'))return json({error:'Ruta no válida.'},404);
 const headers=new Headers(request.headers);headers.delete('X-Cophone-Proxy');headers.set('CF-Connecting-IP',request.headers.get('X-Cophone-Client-IP')||request.headers.get('CF-Connecting-IP')||'unknown');headers.delete('X-Cophone-Client-IP');
 const reconstructed=new Request('https://cophone.pages.dev'+path+url.search,{method:request.method,headers,...(['GET','HEAD'].includes(request.method)?{}:{body:request.body,duplex:'half'})});
 return application.fetch(reconstructed,{DB:database,COPHONE_CONFIG:Deno.env.get('COPHONE_CONFIG'),RESEND_API_KEY:Deno.env.get('RESEND_API_KEY'),ORDER_NOTIFICATION_EMAIL:Deno.env.get('ORDER_NOTIFICATION_EMAIL')});
});
