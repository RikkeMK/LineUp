CREATE TABLE Threads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id1 UUID NOT NULL,
    user_id2 UUID NOT NULL,
    Name_user1 VARCHAR(255),
    Name_user2 VARCHAR(255)
);

CREATE TABLE Messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id UUID NOT NULL,
    thread_id UUID NOT NULL,
    FOREIGN KEY (thread_id) REFERENCES Threads(id) ON DELETE CASCADE
);