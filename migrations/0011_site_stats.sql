-- Single-number stats for the website, written by the Salesforce sync
-- (customer_count = Accounts with Type 'Customer')
CREATE TABLE IF NOT EXISTS site_stats (
  key TEXT PRIMARY KEY,
  value INTEGER NOT NULL,
  synced_at TEXT NOT NULL DEFAULT (datetime('now'))
);
