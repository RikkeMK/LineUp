CREATE TABLE notes (
    Id INTEGER PRIMARY KEY,
    User_id INT NOT NULL,
    People JSON,
    Title TEXT NOT NULL,
    Description TEXT,
    Media TEXT,
    Tags JSON,
    FOREIGN KEY (User_id) REFERENCES Users(Id)
);

CREATE TABLE requests (
    Id INTEGER PRIMARY KEY,
    User_id INT NOT NULL,
    Title TEXT,
    Description TEXT,
    Created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Paid_opp BOOLEAN,
    Location TEXT,
    Media TEXT,
    Genres JSON,
    FOREIGN KEY (User_id) REFERENCES Users(Id)
);