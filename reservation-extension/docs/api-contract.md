# Reservation Extension — API contract

Status: proposed baseline, pending instructor approval. See [story](user-story.md).

Local standalone server, proposed default port 3001. JSON responses use application/json. Demo identity header x-demo-user must be exactly alice or bob. It is not authentication.

## Endpoints

- POST /api/v1/reservations/{reservationId}/extensions
- GET /api/v1/reservations/{reservationId}
- GET /api/v1/reservations/{reservationId}/extensions

Identifiers contain 1–64 ASCII letters, digits, underscores or hyphens. POST requires application/json (optional charset) and a JSON object containing exactly one field, newEndTime, a valid calendar timestamp in YYYY-MM-DDTHH:mm:ss.sssZ format. No coercion or rounding. Maximum body size: 100000 bytes.

Successful POST: 200 with an object containing reservation and extension. GET reservation: 200 with the reservation object. GET extensions: 200 with an array of extension objects ordered by ascending sequence ID; empty array if none. Both GET endpoints require ownership, but do not require confirmed status or an unexpired reservation.

Reservation object: id, userId, roomId, startTime, endTime, people, status, createdAt. All fields except people are strings; people is an integer. Status is CONFIRMED or CANCELLED.

Extension object: id (positive integer), reservationId, userId, previousEndTime, newEndTime, extendedAt (strings). All timestamps use the canonical format above.

## Errors

Error body: {"code":"ERROR_CODE","message":"Human-readable explanation"}. Code is contractual; message wording is not.

For a recognized endpoint, return the first applicable error in this order:

| HTTP | Code | Condition |
|---|---|---|
| 401 | UNAUTHORIZED | Missing or unrecognized demo identity |
| 400 | INVALID_REQUEST | Invalid identifier |
| 413 | BODY_TOO_LARGE | POST body exceeds limit |
| 415 | UNSUPPORTED_MEDIA_TYPE | POST content type is not JSON |
| 400 | INVALID_REQUEST | Malformed JSON, wrong object shape or invalid timestamp |
| 404 | RESERVATION_NOT_FOUND | Reservation does not exist |
| 403 | NOT_RESERVATION_OWNER | Reservation belongs to another user |
| 409 | INVALID_RESERVATION_STATUS | POST reservation is not confirmed |
| 409 | RESERVATION_EXPIRED | POST clock is at or after stored end |
| 422 | INVALID_EXTENSION_TIME | POST requested end is not later |
| 422 | MAX_DURATION_EXCEEDED | POST total duration exceeds 120 minutes |
| 422 | OUTSIDE_OPERATING_HOURS | POST end is on another date or after 18:00 |
| 409 | RESERVATION_CONFLICT | POST conflicts with another confirmed booking |
| 500 | PERSISTENCE_ERROR | Database operation fails |

GET skips POST-only checks. A database failure encountered during any required lookup or write returns PERSISTENCE_ERROR immediately. Unknown routes or unsupported methods return 404 NOT_FOUND before identity checks. No successful POST response is sent before commit.

Source: existing CampusBook demo identity and error envelope, adapted to the isolated extension API.
