CREATE TABLE IF NOT EXISTS inscricao (
  email     TEXT PRIMARY KEY,
  criado_em TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
