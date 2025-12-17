DROP TABLE IF EXISTS Messages;
DROP TABLE IF EXISTS Threads;
DROP TABLE IF EXISTS Replies;
DROP TABLE IF EXISTS Comments;
DROP TABLE IF EXISTS Requests;
DROP TABLE IF EXISTS Notes;
DROP TABLE IF EXISTS Musician;
DROP TABLE IF EXISTS Not_A_Musician;
DROP TABLE IF EXISTS Users;
DROP TYPE IF EXISTS user_type;
DROP TYPE IF EXISTS theme;

CREATE TYPE user_type AS ENUM('musician','not_a_musician');

create table users(
  user_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_type user_type DEFAULT 'musician'
);

CREATE TYPE theme AS ENUM ('black','grey','blue','purple','taupe','red','brown');

create table not_a_musician (
not_a_musician_id uuid PRIMARY KEY references Users(user_id),
  company_name text,
  remote boolean,
  phone_number varchar(15),
  location text,
  profile_image text,
  about_me text,
  bio text,
  wants text[],
  genres text[],
  theme theme DEFAULT 'blue'
  
);

CREATE TABLE musician (
    musician_id uuid PRIMARY KEY references Users(user_id),
    first_name text NOT NULL,
    last_name text NOT NULL,
    birth_date date,
    phone_number varchar(15),
    location text,
    profile_picture_url text,
    biography text,
    about_me text,
    wants text[],         
    genres text[],       
    theme theme DEFAULT 'blue' 
);

CREATE TABLE notes (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL,
    people JSON,
    title TEXT NOT NULL,
    description TEXT,
    media TEXT,
    tags JSON,
    likes INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

CREATE TABLE requests (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL,
    title TEXT,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    paid_opp BOOLEAN,
    location TEXT,
    media TEXT,
    genres JSON,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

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