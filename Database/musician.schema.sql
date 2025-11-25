CREATE TYPE theme AS ENUM ('black', 'grey', 'blue', 'purple', 'taupe', 'red', 'brown');

CREATE TABLE musician (
    musician_id uuid PRIMARY KEY DEFAULT gen_random_uuid() FOREIGN KEY REFERENCES users(user_id),
    first_name text NOT NULL,
    last_name text NOT NULL,
    birth_date date,
    phone_number varchar(15),
    location text,
    profile_picture_url text,
    biography text,
    about_me text,
    wants text[],         -- Array af ønsker
    genres text[],        -- Array af musikgenrer
    theme theme DEFAULT 'blue' -- Enum-type
);
