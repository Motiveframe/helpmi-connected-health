# HelpMI project guidance

- `helpmi-product-spec.md` is authoritative and must never be edited.
- Keep Patient, Doctor, and Diagnostics on one typed shared state.
- Every workflow change must be implemented as a domain action and reflected across roles.
- Persist demo progress in localStorage and keep Reset Demo deterministic.
- Use fictional data only. Never add diagnosis, medical advice, real OTP, dispatch, payments, or integrations.
- The product owner is non-technical; Codex owns implementation, testing, debugging, and refactoring.
- Do not commit or push unless explicitly requested.
