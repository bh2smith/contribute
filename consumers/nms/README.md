# NMS consumer preview

This folder holds the first consumer's configuration, separate from the generic core, themes, and examples. No consumer-specific behavior is added to reusable components. The repository name and default catalog remain generic.

## Build

```sh
bun run build:nms-preview
bun run preview
```

The result is one `dist/index.html` labelled as a draft. This command replaces the previous build in `dist/`; run `bun run build` to restore the generic catalog. All eight checkout destinations use unsupported `example.com` placeholders and remain non-clickable. The generic sandbox prices are not used as consumer payment links.

## Sandbox demonstration

```sh
bun run build:nms-sandbox
bun run preview
```

This also produces one `dist/index.html`, explicitly labelled as a sandbox with no real payments. All seven membership options and the one-time donation are enabled, using the operator's Stripe test links. Membership test prices match the amounts and monthly/annual intervals in the preview. These are separate from the generic sandbox fixtures.

Open a checkout and verify Stripe shows Sandbox and the expected price and billing interval. For donations, choose an amount. Use only Stripe's documented test payment details, never real card information. See [sandbox verification](../../docs/sandbox-verification.md) for links and scope. This demo does not activate membership or confirm payments in the catalog.

## Live build

Production payment links stay out of this public repository and CI. Create a file named `.env.nms-live` in the repository root, which git ignores, with one live Payment Link per option:

```sh
NMS_LIVE_BASIC_ANNUAL=https://buy.stripe.com/...
NMS_LIVE_BASIC_MONTHLY=https://buy.stripe.com/...
NMS_LIVE_PLUS_ANNUAL=https://buy.stripe.com/...
NMS_LIVE_PLUS_MONTHLY=https://buy.stripe.com/...
NMS_LIVE_BUILDER_ANNUAL=https://buy.stripe.com/...
NMS_LIVE_BUILDER_MONTHLY=https://buy.stripe.com/...
NMS_LIVE_ALUMNI_ANNUAL=https://buy.stripe.com/...
NMS_LIVE_DONATION_ONE_TIME=https://buy.stripe.com/...
```

Then build and preview:

```sh
bun run build:nms-live
bun run preview
```

The build fails, naming each variable, if a link is missing or is not a live `https://buy.stripe.com/` link; test-mode `test_` links are rejected. Before sending `dist/index.html` to the school, open each checkout and confirm Stripe shows the intended account, the amount, and the billing interval, without completing a payment. Do not commit the file or the built page, or attach them to issues. Run `bun run build` afterwards to restore the generic catalog in `dist/`.

## Content basis

The published [membership application](https://www.nelson-mandela-schule.net/en/friends-of-nms/membership-application.html), checked 2026-10-18, is the source for tier names, prices, and summarized benefits. English copy is shortened for the cards; German copy is a draft translation. The pricing direction was confirmed in the implementation conversation. No logos or official design assets have been copied.

Keep the published monthly and annual amounts separate: monthly payments are not an annual amount divided by twelve. Minor currency units and billing intervals are explicit in `config.ts`.

## Before release

- Obtain owner approval of both languages, tier benefits, and current prices, including whether the yearbook benefit still applies.
- Confirm approved branding and whether a dedicated theme or logo is needed. The preview uses the existing Meadow theme.
- Confirm membership terms, cancellation/renewal wording, and the relationship between calendar-year membership and provider subscription billing. The old form's application declaration is not copied into this link-only preview.
- Resolve any additional registration requirements outside this application. It does not collect children's names, classes, or other personal information.
- Configure the intended merchant's production links and validate them against these offerings (#21).
- Verify the recipient environment and final handoff (#20).

Issue #19 stays open for the content/branding approval. This preview is reviewable implementation work, not an official published membership application.
