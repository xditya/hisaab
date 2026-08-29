# Hisaab — tax, simply

A citizen-first prototype that rebuilds the four most common tasks on India's
income-tax portal as one short mobile screen each. Built for the
**Build What Moves India** hackathon (Varun Mayya × OpenAI).

## Demo

![Hisaab walkthrough: landing, hub, refund re-issue, pay tax, my dates, fix PAN](docs/demo.gif)

**This is a demo. It is not a government website. Every number is made up and
nothing here calls a real system.**

## The problem

Today each task spans two or three separate government sites
(incometaxindia.gov.in, e-Filing, Protean, UTIITSL, TRACES), with section
numbers, form codes and vendor choices the citizen is expected to know.

| You want to… | Today | Hisaab |
|---|---|---|
| Where is my refund? | 3 portals, and you must know a 31-Mar-2023 cut-off to pick the right one | One timeline for every year; fix a bounced refund in 2 taps |
| Pay some tax | Know AY vs FY, pick a "minor head" code, split tax and cess by hand | Type an amount and a reason; the app derives year, type and cess |
| Which deadlines apply to me? | 185 undifferentiated calendar rows | 6 plain questions → only your dates, with days-to-go |
| Get or fix a PAN | 2 vendors, 2 form-numbering schemes, an 8-cell fee grid | One path; form (93/94/95/96/CR-01) and fee picked for you |

## What is real vs mocked

- **Real (deterministic code):** due-date rule filtering, AY derivation, the
  4% cess split, the refund state machine, PAN form + fee selection.
- **Mocked:** identity (a sample person, "Priya"), OTP, bank pages, payments,
  document upload, vendor submission. Every minted reference is prefixed
  `DEMO-` and every transactional screen says what is mocked.
- No government endpoint is called. No logos are used.

## Run

```
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

Routes (hash-based): `#/` landing · `#/home` hub · `#/refund` · `#/refund/fix`
· `#/pay` · `#/dates` · `#/pan`.

## Stack

React 19 + Vite, no other dependencies. Fonts: Fraunces + Inter.
Design and feature audit of the existing portal were drafted with Codex.
