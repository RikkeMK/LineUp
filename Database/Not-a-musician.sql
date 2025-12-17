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