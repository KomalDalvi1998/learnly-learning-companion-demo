# Migration tasks

- [x] Import original Learnly screens, styling, catalogues, and tests; 279 tests pass.
- [x] Recreate eleven family/learning tables in Lovable Cloud and verify grants and ownership policies.
- [x] Preserve Gemini assistant server logic and verify unsigned caller rejection and missing-key failure handling.
- [x] Verify sign-in, account creation/recovery forms, private redirects, and phone sign-in layout.
- Deferred: existing application records and user identities, skipped for now at user request.
- [ ] Verify signed-in screens, create/read/update/delete, account isolation, and PDF/Word downloads (test account declined; waiting for user sign-in).
- [ ] Verify real email confirmation/recovery (waiting for user email interaction); imported-user linking is deferred with user import.
- [ ] Verify live Gemini responses (secure key form declined; waiting for existing Gemini key).
- [ ] Publish and confirm production redirects and external endpoint cutover (waiting for publishing).
