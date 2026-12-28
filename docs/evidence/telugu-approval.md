# Telugu approval release

## Scope

The owner explicitly approved the Telugu text for the main interface and eight published schemes, and asked to remove their draft labels. NTR Bharosa must remain a draft. This approval is linguistic only: it does not resolve outstanding policy/source questions or approve factual guides, benefit amounts or eligibility. The [owner checklist](../owner-review.md) records the approved Telugu boxes separately.

The new source bundle is revision 5; the new published release is revision 6 (strictly above the previous published revision 4 and new bundled revision). All eight records have `teluguReviewRequired: false` and individual versions increase by one. Rule thresholds, exclusions, steps, documents, text, source URLs and last-checked dates are otherwise identical to revision 4. Guide version pointers match the new record versions, but guide status remains draft. The NTR Bharosa data and draft schema retain `status: demo` and `teluguReviewRequired: true`.

The direct language switch, results, print and shared checklist no longer label approved text as draft. The label remains conditional for any genuinely unreviewed scheme and within the NTR draft. The old QR code may flag a version change; it is a conservative review prompt, not evidence that an eligibility rule changed.

## Publication and cache compatibility

- Installed AWS Agent Toolkit Amplify skill v3 was confirmed. Followed its migration guidance and current [AWS migration creation](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/local/migration/create.html), [deploy](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/deploy.html) and [database lint](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/db/lint.html) references.
- Ran `aws amplifygen3 local migration create --description "publish reviewed catalog v6"`. CLI created `20261228164143_publish_reviewed_catalog_v6.sql`. The new SQL is generated using the pinned publication function and canonical payload SHA-256 `af13965afdfee239ce2c2a32df4b871ea28d67ed170094eaf88d9e9530bc89e6`.
- Compared all previous migration SHA-256 hashes before and after editing; all six are unchanged. The new migration retires the former published revision and inserts the new reviewed row atomically. Existing grants and row-level security stay unchanged.
- The standard scheme schema accepts both boolean values, not missing or string flags. The pension draft schema still requires true. The new public cache uses v3 keys; v1 and v2 remain intact. Older clients require true and reject the new release, continuing with their last good catalog or bundled snapshot. CI builds the archived eight-scheme v4 client to check that behaviour online, offline and through a complete service-worker upgrade, in addition to the older five-scheme compatibility checks.
- Corrected the Vite native configuration warning by adding the TS extension and the Workbox unmatched glob warning by removing the obsolete standalone jsQR glob. The scanner remains in the reader chunk; the offline build verifies required chunks and the browser tests exercise decoding offline.

## Verification and rollout checkpoint

The source and new migration are prepared for **preview only**. Production remains at revision 4 until a separate approval. The local dependency cache was incomplete (`ENOTCACHED` from `npm ci --offline`); full checks are run through GitHub Actions. No real family data, new service or plan change is involved. Live preview verification and DB lint must be recorded after deployment. Do not redeploy to production without explicit owner approval.
