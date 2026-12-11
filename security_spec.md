# Security Specification — UTKARSH EVENTS & MANAGEMENT

## 1. Data Invariants
1. **No PII Leakage**: Customer `bookings` and `callbacks` contain `phone` (and optional `email`) and MUST NEVER be readable (`get` or `list`) by unauthenticated or non-admin users. Only verified admin (`tarlenakul66@gmail.com` with `email_verified == true` or `/admins/{uid}`) may read/update/delete bookings or callbacks.
2. **Immutable Initial State**: Public booking submissions MUST set `status == "pending"`; public callback submissions MUST set `status == "requested"`. Non-admins cannot jump straight to `"confirmed"` or `"completed"`.
3. **Strict Shape & Size Bounds**: Every incoming document MUST satisfy `keys().hasAll(...)` and `keys().hasOnly(...)` matching `firebase-blueprint.json` with strict string `.size()` and numeric bounds. No shadow/ghost fields allowed.
4. **Path Integrity**: All document IDs (`bookingId`, `callbackId`, `dateId`, `reviewId`) must match `^[a-zA-Z0-9_\-]+$` (`<= 128` chars), and `/event_dates/{dateId}` requires `incoming().date == dateId` matching `^\d{4}-\d{2}-\d{2}$`.
5. **No Fake Data & Honest Public Surfaces**: `/event_dates` and `/reviews` hold zero PII, allow public reads, enforce strict validation on writes, and restrict availability updates and review moderation strictly to verified admin.
6. **Temporal Integrity**: `createdAt` and `updatedAt` timestamps MUST equal `request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow/Ghost Field on Booking**: `{ ...validBooking, isAdmin: true }` -> DENIED (`hasOnly` check).
2. **Booking Status Shortcutting**: `{ ...validBooking, status: "confirmed" }` on create -> DENIED (`status == "pending"` enforced).
3. **Oversized Booking Notes (DoS / Denial of Wallet)**: `{ ...validBooking, notes: "A".repeat(801) }` -> DENIED (`notes.size() <= 800`).
4. **Malformed Event Date Pattern**: `{ ...validBooking, eventDate: "12/31/2026" }` -> DENIED (`^\d{4}-\d{2}-\d{2}$`).
5. **Invalid Phone Injection**: `{ ...validBooking, phone: "<script>alert(1)</script>" }` -> DENIED (`^[0-9+\-\s()]{7,20}$`).
6. **Public PII Read on Bookings**: Unauthenticated or non-admin `get` / `list` on `/bookings` -> DENIED.
7. **Public PII Read on Callbacks**: Unauthenticated or non-admin `get` / `list` on `/callbacks` -> DENIED.
8. **Callback Status Tampering**: `{ ...validCallback, status: "called" }` on create -> DENIED (`status == "requested"`).
9. **Spoofed Admin Email (`email_verified: false`)**: Admin email claim without `email_verified == true` updating `/event_dates` -> DENIED.
10. **Non-Admin Availability Fabrication**: Regular visitor writing `/event_dates/2026-12-25` -> DENIED.
11. **Date ID / Payload Mismatch**: Admin writing `/event_dates/2026-12-25` with `{ date: "2026-12-26", ... }` -> DENIED (`date == dateId`).
12. **Out-of-Range Review Rating or Ghost Field**: `{ ...validReview, rating: 99 }` or `{ ...validReview, verifiedByAdmin: true }` -> DENIED.
