# Annual portfolio review

- [ ] Confirm the affiliation, research areas, experience, awards, talks, and teaching details in `src/data/profile.ts`, `src/data/cv.ts`, and `src/data/research.ts`.
- [ ] Compare the six paper records with the publisher, ORCID, and Google Scholar. Add newly published work through the [publication workflow](ADD_PUBLICATION_WORKFLOW.md).
- [ ] Verify each paper's author order, title, venue, DOI, PDF permissions, preprint, and archive links. Add only confirmed dataset sources, permissions, and reproducibility details. Update the paper page's `updated` date when its content changes.
- [ ] Review code and data for licenses and release restrictions before uploading to Zenodo. Add the deposited record's DOI as `codeArchiveUrl`. Add an approved manuscript's public arXiv or TechRxiv link as `preprintUrl` once it is posted.
- [ ] Refresh the PDF CV when academic details change. The web CV and BibTeX already read the publication collection.
- [ ] Run `npm test`, then `npm run check:links`. Check the GitHub Actions log for links marked REVIEW, since automated requests can be blocked.
- [ ] Inspect the OpenAlex citation refresh logs in the Pages workflow. Add the optional `OPENALEX_API_KEY` Actions secret if anonymous lookups are rate limited.
- [ ] Review accessibility and performance on a phone and with the keyboard. Check contrast in both themes. Run PageSpeed Insights after deployment.

## Plausible analytics

To activate analytics, add `abdulmutalib.com` to the Plausible dashboard and copy the unique `https://plausible.io/js/pa-….js` URL from its snippet. Save that URL as the GitHub Actions repository variable `PUBLIC_PLAUSIBLE_SCRIPT` and redeploy. Open the dashboard to verify that a test visit is counted. The variable is optional.
