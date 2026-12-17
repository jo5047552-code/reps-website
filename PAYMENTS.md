# Payments setup (Stripe Payment Links)

The site is static (GitHub Pages), so checkout uses **Stripe Payment Links**: Stripe hosts the checkout page, card handling, receipts, tax and subscriptions. No server or API keys live in this repo.

Teams stays on **Book a demo** (no checkout). Free stays on the free-preview sign-up.

## What you do in Stripe (about 20 minutes)

1. **Create the account** at https://dashboard.stripe.com/register using the business email. Leave it in **Test mode** (toggle at the top right) for steps 2 to 5.
2. **Business details**: Settings > Business > Public details. Business name "Reps", support email, and the website URL `https://repsortho.com/`. Statement descriptor: `REPS TRAINING`. Then Settings > Customer emails: turn on **Successful payments** so buyers get the receipt the thanks page mentions.
3. **Create the products** (Product catalog > Add product). Pick **Recurring** pricing for each:

   | Product name | Price | Billing period | Key |
   |---|---|---|---|
   | Reps Pro | $349.00 USD | Yearly | `pro-yearly` |
   | Reps Pro | $50.00 USD | Monthly (add as a second price on the same product) | `pro-monthly` |
   | Reps Pro + Mentor | $125.00 USD | Monthly | `mentor` |

4. **Create one Payment Link per price** (Payment Links > New). For each one:
   - Select the product and price from the table.
   - Under **After payment**, choose *Don't show confirmation page* and redirect to
     `https://repsortho.com/thanks.html?plan=KEY` (use the key from the table).
   - Turn on **Collect customers' names** and leave quantity adjustment **off**.
   - Optional: turn on **Allow promotion codes** if you plan to run launch codes.
   - Click **Create link**, then **Copy**. The link looks like `https://buy.stripe.com/test_...`.
5. **Customer portal** (so people can cancel, which the FAQ promises): Settings > Billing > Customer portal. Turn on *Cancel subscriptions* and *Update payment methods*, set the default redirect to the site, save, then copy the **login link** (`https://billing.stripe.com/p/login/...`).
6. **Paste the links** into `payments.js` at the top of the repo:

   ```js
   var REPS_PAY = {
     proYearly:  'https://buy.stripe.com/...',
     proMonthly: 'https://buy.stripe.com/...',
     mentor:     'https://buy.stripe.com/...',
     portal:     'https://billing.stripe.com/p/login/...'
   };
   ```

   Commit to `main`. GitHub Pages republishes in a minute or two. Or send the four links to Claude and it will open the PR.
7. **Test** with card `4242 4242 4242 4242`, any future date, any CVC. You should land on the "You're in" page, and the payment shows under Payments in test mode.
8. **Go live**: finish account activation (Settings > Account details: identity, bank account for payouts), switch off Test mode, recreate the three Payment Links and the portal link in live mode (test links do not work for real cards), and paste the live links into `payments.js`.

## How the site uses the links

- `payments.js` wires **Get Pro yearly / Get Pro monthly** (follows the Yearly/Monthly toggle) and **Get a mentor** to the matching link.
- Any link left empty keeps its button pointing at the free-preview sign-up, so nothing looks broken before Stripe is ready.
- Only `https://buy.stripe.com/` and `https://billing.stripe.com/` links are accepted.
- The **Manage or cancel your plan** link in the FAQ appears once `portal` is set.

## After someone pays (manual for now)

There is no account system yet, so access is granted by hand:

1. Stripe emails you about each new subscription (Settings > Notifications > *Successful payments*; turn it on).
2. Send the customer their Reps login within one business day (the thanks page promises this).
3. For Pro + Mentor, email to book the first mentor call.

When the app gets real accounts, replace this with a Stripe webhook that unlocks Pro automatically.

## Price change 2026-12-07

Pro went from $29/mo and $199/yr to $50/mo and $349/yr and Pro + Mentor from $99/mo to $125/mo (monthly only). Stripe prices can't be edited, so new prices and Payment Links were made. Existing subscribers stay on the price they signed up at. The old Payment Links are deactivated in Stripe, and their ids stay in the app's webhook map so renewals keep working.

> **2026-12-17:** plans are now **Training** ($50/month) and **Mentor + Training** ($125/month). The yearly plan was dropped from the site; its Payment Link should be deactivated in Stripe. Older notes below may still say Pro / Pro + Mentor / yearly.
