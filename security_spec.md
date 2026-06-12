# Security Specification: Mowajjeh Tech Guide (Firebase Hardening)

This document outlines the security architecture and attribute-based security invariants for the Mowajjeh Tech Guide platform.

## 1. Data Invariants and Relational Constraints

- **User Career States**: A user career state must only be read and written by the authenticated account owner (`request.auth.uid == userId`).
- **Subcollections constraints**: Custom roadmaps under a user's document must strictly belong to that user and verify that they match the respective track path.
- **Forum Validation**: A community forum post must be validly structured, and can only be updated for voting or commenting.
- **PII isolation**: The user state contains personal progress logs. These are closed by default to other users.

## 2. The "Dirty Dozen" Payloads (Vulnerability Scenarios)

The following 12 payloads represent attacks that must be blocked at the database engine level (using `firestore.rules` validation):

1. **Identity Spoofing**: Attempt to write a `userState` document with a different user's UID.
2. **Ghost Field Injection**: Attempt to append an unmapped field `isAdmin: true` into the `UserCareerState` schema.
3. **Poisoned Document ID**: Writing a forum post with a document ID representing a SQL/NoSQL injection string or oversized value (> 128 characters).
4. **Invalid Type Assignment**: Setting `streak` to a string value `"ten"` or negative value instead of integer.
5. **PII Leak Exposure**: Unauthorized users attempting a blanket query list on `/userStates` instead of their own record.
6. **Self-Promoted Role**: Setting `authorRole: "mentor"` or `"ai_mowajjeh"` when creating a forum post or reply comment from a standard student token.
7. **Negative/Hijacked Votes**: Attempting to decrease or arbitrarily increment another post's `votes` by more than 1 in a single transaction.
8. **Forged Timestamping**: Providing client-side timestamp values instead of restricting update to `request.time` (Server Timestamp).
9. **Bypassed Schema size limits**: Injecting over-sized text values (e.g., > 10KB paragraphs) inside daily goal texts.
10. **State short-circuit**: Promoting completed milestones without having them listed in the user's career roadmaps.
11. **Malicious Empty Fields**: Submitting a forum post with missing title or description keys.
12. **Out of bounds indexes**: Passing negative arrays or corrupted index maps for quiz answer tracking.

## 3. Test Cases (TDD Reference)

All Dirty Dozen payloads must evaluate to `PERMISSION_DENIED` under any context other than their exact allowed attributes.
These rules are enforced inside `/firestore.rules`.
