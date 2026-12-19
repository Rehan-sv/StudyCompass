# Security

## Report a problem privately

Please don’t open a public issue for a security problem. Use GitHub’s private reporting instead:

1. Open the **Security** tab of this repository.
2. Press **Report a vulnerability** and describe what you found and how to reproduce it.

We aim to reply within 3 working days and will keep you updated until it’s fixed.

## Known limitation of the demo

The live site is a front-end demo. Its login stores accounts and passwords in the browser’s `localStorage` so the flow can be shown without a server. This is by design for the demo and is **not** real security, so please don’t report it, and never enter a real password there.

Before launch it is replaced by server-side authentication (Supabase Auth) with row-level security, rate limits and no keys in the browser. See the [launch checklist](docs/LAUNCH-CHECKLIST.md#accounts-and-security).

## Supported versions

Only the latest version on the `main` branch, which is the version that’s live, receives fixes.
