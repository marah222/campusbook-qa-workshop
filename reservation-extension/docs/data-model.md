# Reservation Extension — data model

Status: implementation baseline v1.0.

SQLite database, separate from the existing application. Foreign keys enabled for every connection. All stored timestamps are integer UTC epoch milliseconds; the API converts them to canonical UTC strings.

| Table | Columns |
|---|---|
| students | id TEXT PK, name TEXT NOT NULL |
| rooms | id TEXT PK, name TEXT NOT NULL |
| reservations | id TEXT PK, user_id TEXT FK students, room_id TEXT FK rooms, start_time INTEGER, end_time INTEGER, people INTEGER, status TEXT, created_at INTEGER |
| reservation_extensions | id INTEGER PRIMARY KEY AUTOINCREMENT, reservation_id TEXT FK reservations, user_id TEXT FK students, previous_end_time INTEGER, new_end_time INTEGER, extended_at INTEGER |

All listed fields are NOT NULL. Use STRICT tables. Reservation checks: end_time > start_time, people > 0, status in CONFIRMED or CANCELLED. Extension checks: new_end_time > previous_end_time. Foreign keys restrict deletion of referenced records.

Business invariants: valid seeded bookings obey the story's duration and operating hours; confirmed bookings in the same room do not overlap; audit user matches reservation owner; each successful extension adds one audit row; rejected extensions add none. These cross-row and business rules are enforced by application/repository behavior, not assumed to follow from foreign keys alone.

The update and audit insert must commit together or roll back together. The audit sequence ID defines history order even when the fixed clock produces equal timestamps. Audit history is append-only through the exposed API.

Development database persists across server restarts. Automated tests use isolated temporary databases or in-memory SQLite instances as appropriate; never reset the development database during tests. Seed data and reset commands will be documented with the implementation.

Sources: existing CampusBook reservation fixture fields and the new story's persistence criteria.

Initial dataset: alice, bob; rooms R101–R103; reservations BK-101, BK-102, BK-103 as in the original teaching fixtures. Schema version 1 is recorded in PRAGMA user_version.
