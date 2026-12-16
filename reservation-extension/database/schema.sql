CREATE TABLE IF NOT EXISTS students (id TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL) STRICT;
CREATE TABLE IF NOT EXISTS rooms (id TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL) STRICT;
CREATE TABLE IF NOT EXISTS reservations (
 id TEXT PRIMARY KEY NOT NULL, user_id TEXT NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
 room_id TEXT NOT NULL REFERENCES rooms(id) ON DELETE RESTRICT,
 start_time INTEGER NOT NULL, end_time INTEGER NOT NULL CHECK(end_time > start_time),
 people INTEGER NOT NULL CHECK(people > 0), status TEXT NOT NULL CHECK(status IN ('CONFIRMED','CANCELLED')),
 created_at INTEGER NOT NULL
) STRICT;
CREATE TABLE IF NOT EXISTS reservation_extensions (
 id INTEGER PRIMARY KEY AUTOINCREMENT, reservation_id TEXT NOT NULL REFERENCES reservations(id) ON DELETE RESTRICT,
 user_id TEXT NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
 previous_end_time INTEGER NOT NULL, new_end_time INTEGER NOT NULL CHECK(new_end_time > previous_end_time),
 extended_at INTEGER NOT NULL
) STRICT;
CREATE INDEX IF NOT EXISTS reservations_room_interval ON reservations(room_id,status,start_time,end_time);
CREATE INDEX IF NOT EXISTS extensions_reservation ON reservation_extensions(reservation_id,id);
