# PledgeDesk

**A mobile-first Hindi ledger for jewellers and moneylenders who lend against pledged items (girvi). It replaces the paper account book.**

[Open the live app](https://girvi-ledger.vercel.app) · [View the source](https://github.com/manan-dude/girvi-ledger)

![PledgeDesk sign-in screen in Hindi](readmes/pledgedesk.png)

## What a shop can do

| Task | How PledgeDesk helps |
|---|---|
| Open a loan | New or existing customer, with a duplicate-name warning |
| Track pledged items | Several items per loan: pledge, release, exchange or add later |
| Take payments | Top-ups, principal, interest only, or settlement with a discount |
| Find an account | Search by name, village, mobile, item or weight |
| Spot late accounts | Flags accounts with no payment for more than 180 days |
| Give a receipt | Printable Hindi receipt that can be saved as a PDF |
| Keep records safe | JSON backup and restore, plus Excel export |

## How interest is calculated

Daily interest = principal × monthly rate ÷ 30

The ledger starts a new interval whenever the principal changes and rounds each interval to the nearest rupee. An interest-only payment never reduces the principal. Unit tests cover the interest engine.

## Under the hood

- **React and Vite** with Tailwind CSS for a fast, phone-first interface
- **Supabase** for sign-in and the Postgres database
- **Row-level security** so each shop can read only its own records
- **Vercel** for hosting
