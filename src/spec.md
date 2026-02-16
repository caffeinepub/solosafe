# Specification

## Summary
**Goal:** Add an ID-verification gate and nickname-first onboarding, and populate the app with seeded demo data for guides, stays, and community chat.

**Planned changes:**
- Add a blocking post–Internet Identity sign-in verification step that requires uploading and submitting a government ID proof file before accessing authenticated areas.
- Store only privacy-preserving verification records (status + timestamp + non-reversible hash/opaque reference), with APIs to submit and read the signed-in user’s verification status.
- Update onboarding so verified/submitted users must set a public nickname before participating in Community chat, and use that nickname consistently as the chat display name.
- Fix/harden backend Community chat so messages are stored and fetched by group (not caller), returned in a stable chronological order, and only allow group members to post.
- Add backend demo seeding for multiple verified local guides, multiple community groups, and seeded group messages (safe to run multiple times).
- Implement a functional Local Stays (Safe Stays) listing backed by canister dummy data (no booking/payments claims), included in the same seeding mechanism.

**User-visible outcome:** After signing in, users must submit ID verification, then set a public nickname; once completed, they can access authenticated sections with non-empty Verified Local Guides, Community Groups with seeded chat history, and a Local Stays listing populated from backend demo data.
