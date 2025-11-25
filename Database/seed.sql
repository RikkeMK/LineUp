-- ============================
-- USERS
-- ============================
INSERT INTO users (user_id, user_type) VALUES
('11111111-1111-1111-1111-111111111111', 'musician'),
('22222222-2222-2222-2222-222222222222', 'musician'),
('33333333-3333-3333-3333-333333333333', 'not_a_musician'),
('44444444-4444-4444-4444-444444444444', 'not_a_musician');

-- ============================
-- MUSICIAN PROFILES
-- ============================
INSERT INTO musician (
    musician_id, first_name, last_name, birth_date, phone_number, 
    location, profile_picture_url, biography, about_me, wants, genres, theme
) VALUES
(
 '11111111-1111-1111-1111-111111111111',
 'Lars', 'Hansen', '1990-05-10', '+4511111111',
 'København', 'https://img.com/lars.png',
 'Guitarist med 15 års erfaring.', 'Leder efter band.',
 ARRAY['collabs','gigs'], ARRAY['rock','blues'], 'purple'
),
(
 '22222222-2222-2222-2222-222222222222',
 'Maria', 'Nielsen', '1995-08-21', '+4522222222',
 'Aarhus', 'https://img.com/maria.png',
 'Professionel sangerinde.', 'Vil lave studiearbejde.',
 ARRAY['studio','vocals'], ARRAY['pop','jazz'], 'red'
);

-- ============================
-- NOT_A_MUSICIAN PROFILES
-- ============================
INSERT INTO not_a_musician (
    not_a_musician_id, company_name, remote, phone_number, location, 
    profile_image, about_me, bio, wants, genres, theme
) VALUES
(
 '33333333-3333-3333-3333-333333333333',
 'StagePro', true, '+4533333333', 'Odense',
 'https://img.com/stagepro.png',
 'Eventkoordinator.', 'Vi arbejder med live events.',
 ARRAY['bookings','events'], ARRAY['rock','metal'], 'grey'
),
(
 '44444444-4444-4444-4444-444444444444',
 'SoundBoost', false, '+4544444444', 'Aalborg',
 'https://img.com/soundboost.png',
 'Lydproduktion.', 'Specialiseret i mastering.',
 ARRAY['mixing','mastering'], ARRAY['jazz','electronic'], 'brown'
);

-- ============================
-- NOTES
-- ============================
INSERT INTO notes (id, user_id, people, title, description, media, tags) VALUES
(
 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
 '11111111-1111-1111-1111-111111111111',
 '{"friends":["Maria","Jonas"]}',
 'Idé til nyt nummer',
 'Skal bygges over en blues progression.',
 'https://media.com/note1',
 '{"tags":["songwriting","blues"]}'
),
(
 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
 '22222222-2222-2222-2222-222222222222',
 '{"people":["Lars"]}',
 'Vokaløvelse plan',
 'Øvelser til næste uge.',
 NULL,
 '{"tags":["vocals","practice"]}'
);

-- ============================
-- REQUESTS
-- ============================
INSERT INTO requests (id, user_id, title, description, paid_opp, location, media, genres) VALUES
(
 'cccccccc-cccc-cccc-cccc-cccccccccccc',
 '33333333-3333-3333-3333-333333333333',
 'Søger guitarist til event',
 'Vi mangler en erfaren guitarist.',
 true,
 'Odense',
 NULL,
 '{"preferred":["rock","pop"]}'
),
(
 'dddddddd-dddd-dddd-dddd-dddddddddddd',
 '11111111-1111-1111-1111-111111111111',
 'Søger lydtekniker',
 'Skal bruge tekniker til studieoptagelse.',
 false,
 'København',
 'https://media.com/request2',
 '{"preferred":["jazz","acoustic"]}'
);

-- ============================
-- COMMENTS
-- ============================
INSERT INTO comments (user_owner, note_owner, message, likes, id) VALUES
(
 '22222222-2222-2222-2222-222222222222',
 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
 'Super fed idé!',
 3,
 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'
),
(
 '33333333-3333-3333-3333-333333333333',
 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
 'Glæder mig til at høre resultatet!',
 1,
 'ffffffff-ffff-ffff-ffff-ffffffffffff'
);

-- ============================
-- REPLIES
-- ============================
INSERT INTO replies (user_owner, comment_id, message, likes, id) VALUES
(
 '11111111-1111-1111-1111-111111111111',
 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
 'Tak! Arbejder på det :)',
 2,
 '12121212-1212-1212-1212-121212121212'
),
(
 '22222222-2222-2222-2222-222222222222',
 'ffffffff-ffff-ffff-ffff-ffffffffffff',
 'Det skal nok blive godt!',
 0,
 '34343434-3434-3434-3434-343434343434'
);

-- ============================
-- THREADS
-- ============================
INSERT INTO Threads (id, user_id1, user_id2, name_user1, name_user2) VALUES
(
 '99999999-9999-9999-9999-999999999999',
 '11111111-1111-1111-1111-111111111111',
 '22222222-2222-2222-2222-222222222222',
 'Lars', 'Maria'
);

-- ============================
-- MESSAGES
-- ============================
INSERT INTO Messages (id, content, user_id, thread_id) VALUES
(
 'abababab-abab-abab-abab-abababababab',
 'Hey Maria, skal vi øve på torsdag?',
 '11111111-1111-1111-1111-111111111111',
 '99999999-9999-9999-9999-999999999999'
),
(
 'cdcdcdcd-cdcd-cdcd-cdcd-cdcdcdcdcdcd',
 'Ja, det passer mig fint!',
 '22222222-2222-2222-2222-222222222222',
 '99999999-9999-9999-9999-999999999999'
);
