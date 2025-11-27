CREATE TABLE Threads (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id1 uuid REFERENCES Users(user_id),
    user_id2 uuid REFERENCES Users(user_id),
    name_user1 VARCHAR(255),
    name_user2 VARCHAR(255)
);

CREATE TABLE Messages (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id uuid REFERENCES Users(user_id),
    thread_id uuid NOT NULL,
    FOREIGN KEY (thread_id) REFERENCES Threads(id) ON DELETE CASCADE
);