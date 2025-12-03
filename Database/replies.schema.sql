CREATE TABLE replies (
    user_owner uuid NOT NULL,
    comment_id uuid NOT NULL,
    message TEXT NOT NULL,
    likes INT DEFAULT 0,
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (comment_id) REFERENCES comments(id),
    FOREIGN KEY (user_owner) REFERENCES users(user_id)
);