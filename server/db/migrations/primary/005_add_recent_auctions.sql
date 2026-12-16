CREATE TABLE recent_auctions_content (
    id INTEGER PRIMARY KEY
        CHECK (id = 1),
    payload_json TEXT NOT NULL
        CHECK (json_valid(payload_json)),
    generated_at TEXT,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
