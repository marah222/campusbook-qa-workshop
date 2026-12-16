# CB-EXT-01 — Reservation Extension

Status: proposed baseline, pending instructor approval.

As a student with a confirmed reservation, I want to extend its end time so that I can continue using the same room without creating another booking or interfering with another reservation.

## Acceptance criteria

- AC01 — Only the owner of an existing reservation may extend it.
- AC02 — The reservation must be CONFIRMED and the application clock must be strictly before its current end. Extension before or during the booking is permitted.
- AC03 — The requested end must be strictly later than the stored end. Total duration from the original start must not exceed 120 minutes. The end must remain on the original campus date and no later than 18:00; the original start is at or after 09:00.
- AC04 — The extended interval must not overlap any other CONFIRMED reservation in the same room. Adjacent intervals are permitted. Cancelled reservations and reservations in other rooms do not block extension.
- AC05 — Success updates the existing reservation's end only and creates exactly one extension audit record. All other reservation fields remain unchanged.
- AC06 — Rejected requests leave reservations and audit records unchanged.
- AC07 — Updating the reservation and inserting its audit record form one atomic transaction. If either write or commit fails, report failure and leave no partial changes.
- AC08 — Further extensions are permitted subject to the same criteria. A request for the already stored end is rejected.

## Shared conventions

Campus operating time is defined as UTC for this isolated teaching module only; this is not a migration of the previous application's local-time data. Timestamps use canonical UTC ISO 8601 with milliseconds. Durations are elapsed time without rounding. Intervals include their start and exclude their end. The default fixed clock is 2027-03-18T08:00:00.000Z; test environments may supply a different clock. Existing seeded reservations are valid, including the original 30-minute minimum duration.

Out of scope: booking creation, cancellation, room changes, real authentication, UI, notifications and concurrent request guarantees. This module has its own database and does not modify the previous application.

Source: CampusBook root README (fixed teaching rules), adapted for the new extension story.
