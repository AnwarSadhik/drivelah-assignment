# AI Usage

## AI Tools Used

- ChatGPT
- GitHub Copilot (mostly for autocomplete and small suggestions)

---

## How I Used AI

I used AI mainly as a development assistant and brainstorming tool during the assignment.

Mostly for:
- discussing backend architecture and flow
- validating settlement calculation logic
- understanding retry + idempotency patterns properly
- generating some TypeScript boilerplate
- debugging TypeScript issues faster
- improving folder structure and code organization

The implementation itself was still manually written, connected, debugged, and tested by me.
I tried to use AI the same way I’d use documentation, StackOverflow, or talking through architecture with another engineer.

---

## One Place AI Was Wrong

AI initially suggested a more modern ESM/NodeNext TypeScript setup.
While technically valid, it added unnecessary complexity for this assignment and caused module resolution/import issues during development.
I simplified the project back to a CommonJS-based TypeScript setup which made development much smoother and easier to reason about.

---

## Final Thoughts
I intentionally kept the project simple and focused on clarity over unnecessary abstractions.
The goal was to understand the system properly rather than blindly generating code and stitching files together.