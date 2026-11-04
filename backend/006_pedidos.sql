begin;
set local search_path=cophone_backend,pg_catalog;
CREATE TABLE IF NOT EXISTS quote_requests (
 id TEXT PRIMARY KEY, idempotency_key TEXT NOT NULL UNIQUE, request_hash TEXT NOT NULL,
 customer_name TEXT NOT NULL CHECK(length(customer_name) BETWEEN 2 AND 100),
 customer_email TEXT NOT NULL, phone TEXT NOT NULL, city TEXT NOT NULL, note TEXT NOT NULL DEFAULT '',
 items_json TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'nuevo' CHECK(status IN ('nuevo','contactado','cotizado','cerrado','cancelado')),
 email_status TEXT NOT NULL DEFAULT 'pending' CHECK(email_status IN ('pending','sending','sent','failed')),
 email_error TEXT NOT NULL DEFAULT '', email_attempt_at INTEGER NOT NULL DEFAULT 0,
 created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS quote_requests_created ON quote_requests(created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS quote_requests_status ON quote_requests(status,created_at DESC);
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON quote_requests FROM public,anon,authenticated;
GRANT ALL ON quote_requests TO service_role;
INSERT INTO safe_queries(id,statement) VALUES ('r0','SELECT * FROM quote_requests WHERE idempotency_key=?') ON CONFLICT(id) DO UPDATE SET statement=excluded.statement;
INSERT INTO safe_queries(id,statement) VALUES ('r1','INSERT INTO quote_requests (id,idempotency_key,request_hash,customer_name,customer_email,phone,city,note,items_json,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?) RETURNING 1 AS changed') ON CONFLICT(id) DO UPDATE SET statement=excluded.statement;
INSERT INTO safe_queries(id,statement) VALUES ('r2','SELECT * FROM quote_requests WHERE id<? ORDER BY id DESC LIMIT 51') ON CONFLICT(id) DO UPDATE SET statement=excluded.statement;
INSERT INTO safe_queries(id,statement) VALUES ('r3','SELECT * FROM quote_requests ORDER BY created_at DESC,id DESC LIMIT 50') ON CONFLICT(id) DO UPDATE SET statement=excluded.statement;
INSERT INTO safe_queries(id,statement) VALUES ('r4','UPDATE quote_requests SET status=?,updated_at=? WHERE id=? RETURNING 1 AS changed') ON CONFLICT(id) DO UPDATE SET statement=excluded.statement;
INSERT INTO safe_queries(id,statement) VALUES ('r5','SELECT * FROM quote_requests WHERE id=?') ON CONFLICT(id) DO UPDATE SET statement=excluded.statement;
INSERT INTO safe_queries(id,statement) VALUES ('r6','UPDATE quote_requests SET email_status=''sending'',email_attempt_at=? WHERE id=? AND (email_status IN (''pending'',''failed'') OR (email_status=''sending'' AND email_attempt_at<?)) RETURNING id') ON CONFLICT(id) DO UPDATE SET statement=excluded.statement;
INSERT INTO safe_queries(id,statement) VALUES ('r7','UPDATE quote_requests SET email_status=?,email_error=? WHERE id=? RETURNING 1 AS changed') ON CONFLICT(id) DO UPDATE SET statement=excluded.statement;
INSERT INTO safe_queries(id,statement) VALUES ('r8','SELECT COUNT(*) AS total FROM quote_requests WHERE status=''nuevo''') ON CONFLICT(id) DO UPDATE SET statement=excluded.statement;
commit;