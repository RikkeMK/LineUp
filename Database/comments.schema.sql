CREATE TABLE comments (
    user_owner uuid NOT NULL,
    note_owner uuid NOT NULL,
    message TEXT NOT NULL,
    likes INT DEFAULT 0,
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (note_owner) REFERENCES notes(id),
    FOREIGN KEY (user_owner) REFERENCES users(user_id)
);