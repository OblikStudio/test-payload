# Reproduction: Saving drafts beyond `maxPerDoc` deletes the last published version

This repository is a minimal reproduction of a Payload CMS 3.88.0 issue where
saving drafts can make an existing published page unavailable.

## Problem

The `pages` collection has drafts enabled and retains at most nine versions:

```ts
versions: {
  maxPerDoc: 9,
  drafts: {
    validate: true,
  },
}
```

The frontend represents a public reader and explicitly requests the published
page by filtering on `_status: 'published'`.

After enough newer drafts are saved to exceed `maxPerDoc`, version cleanup
removes the only published version. The public page then returns 404 even though
an editor only saved drafts and never unpublished the document.

## Setup

1. Install dependencies with `pnpm install`.
2. Configure `DATABASE_URI` and `PAYLOAD_SECRET` in `.env`.
3. Make MongoDB available at the configured URI.
4. Start the application with `pnpm dev`.

Alternatively, run the development environment with `pnpm docker`.

## Reproduction steps

1. Open `/admin` and create the first user if necessary.
2. Open the `pages` collection.
3. Create a page with the slug `published-page`, enter any text, and click
   **Publish**.
4. Open `/published-page` in another tab and confirm that the published content
   renders.
5. Change the page text to `Draft 1` and click **Save Draft**.
6. Repeat the previous step eight more times, changing the text each time from
   `Draft 2` through `Draft 9`. Do not publish any of these changes.
7. Refresh `/published-page` after saving `Draft 9` and observe that the route
   returns 404.

## Expected behavior

The last published version should remain publicly available until the document
is explicitly unpublished or another version is published.

## Actual behavior

Version cleanup deletes the only published version. A query constrained to
`_status: 'published'` no longer returns the page, so the frontend responds with
404.
