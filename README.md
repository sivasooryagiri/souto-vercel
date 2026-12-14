# Soluto

The build generates the existing pages and assets in `dist/`. Netlify or Vercel serves those files and runs the consultation and Work With Us forms as Node.js functions. The site uses no Python process, database, or SMTP server.

## Deploy on Netlify

Link this repository and deploy the `main` branch from the repository root.
The checked-in `netlify.toml` selects Node.js 22, runs `npm run build`, publishes
`dist`, and routes both forms through Netlify Functions.

In Netlify, add the three variables listed below with Functions scope and redeploy.
Use a Resend-verified sender address. Test both forms on the live URL and check
that both the submissions inbox and the submitter receive their emails.

## Deploy on Vercel

1. Use Node.js 22 and run `npm ci` followed by `npm run build`.
2. Import the project root into Vercel or run `npx vercel` from this directory with an authorized account. The checked-in configuration selects the **Other** framework preset, `npm run build`, and the `dist` output directory. Vercel discovers the two functions in `api/`.
3. Verify the sender's domain in [Resend](https://resend.com/domains), then add the values below in the Vercel project's environment settings for the environments where you want to enable email. Redeploy after changing environment variables.
4. On the deployed URL, submit each form using an email address you control. Check that the office inbox receives the submission and that the address you entered receives the confirmation. Once verified, use the production deployment and connect `soluto.in` in Vercel if you are moving the live domain.

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | Resend sending API key |
| `EMAIL_FROM` | Sender on a verified domain, such as `Soluto <inbox@example.com>` |
| `EMAIL_RCV` | Inbox for submissions, such as `inbox@example.com` |

The production pages use `https://soluto.in` for canonical URLs, social sharing metadata and the sitemap. Both forms send two emails per submission. Identical submissions use the same Resend idempotency key so that a retry within Resend's idempotency window can reuse the original batch.

Vercel's Hobby plan is limited to personal, non-commercial use. Use a plan that permits commercial use for the live Soluto services website. [Vercel Hobby plan](https://vercel.com/docs/plans/hobby)
