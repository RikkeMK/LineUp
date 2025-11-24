CREATE TABLE comments (
    user_owner uuid NOT NULL,
    note_owner uuid NOT NULL,
    message TEXT NOT NULL,
    likes INT DEFAULT 0,
    id INT AUTO_INCREMENT PRIMARY KEY,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (note_owner) REFERENCES notes(id),
    FOREIGN KEY (user_owner) REFERENCES users(user_id)
);