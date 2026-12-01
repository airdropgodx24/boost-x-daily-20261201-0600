# Job summary — boost-x-daily-20261201-0600

This job is the make.fun competition "Boost make.fun's newest posts on X" (program/v1).

The entry is up to four posts on X from one public account. Each post must be either a quote of, or a direct reply to, a different post from the @makefunai pool. The pool is every @makefunai post from the floor post https://x.com/makefunai/status/2127044154693984262 onward, including that floor post itself. Reusing the same pool post for two entry posts is not allowed.

Each entry post also has to carry, in its own text, either make.fun or @makefunai, together with a play code.

Scoring is done by the house reading engagement through FxTwitter and summing it across the entry posts: 2 points for each repost, 2 points for each quote, and 1 point for each like. The posts must remain public until results on 2026-12-16.

The code side is deliberately tiny. `main.ts` only copies `POSTS.json` from the bot directory to the output directory, creating the output directory if needed, and exits 0 on success or 1 with an error message on failure. It makes no network calls and reads no clock.

`POSTS.json` currently holds only the placeholder template `{"posts": ["https://x.com/<handle>/status/<id>"]}`. The house refuses that placeholder by design. The entry only becomes real once the account holder replaces the placeholder with the actual post URLs. Nothing in this repo posts to X, submits anything, or touches any keypair or credentials.
