#!/usr/bin/env node
/**
 * Vercel "Ignored Build Step" (wired up in vercel.json).
 * Exit 0 = skip this deployment, exit 1 = build it.
 *
 * Why: every deploy wipes Vercel's page cache, so every package page visited afterwards
 * is rendered and written again (ISR writes; Hobby includes 200k a month). The data job
 * still runs and commits every night; Vercel only deploys that data once a week, and
 * the next deploy picks up all the nightly commits in between.
 *
 * Always deployed: code changes, merges, requested packages ("data: add requested packages").
 * Nightly data commits ("data: nightly refresh"): only on DATA_DEPLOY_DAY (UTC weekday, 0 = Sunday).
 */
const msg = process.env.VERCEL_GIT_COMMIT_MESSAGE ?? "";
const day = new Date().getUTCDay();
const deployDay = Number(process.env.DATA_DEPLOY_DAY ?? 0);

if (!msg.startsWith("data: nightly refresh")) {
  console.log(`Building: not a nightly data commit (${msg.split("\n")[0].slice(0, 60)})`);
  process.exit(1);
}
if (day === deployDay) {
  console.log("Building: weekly data deploy.");
  process.exit(1);
}
console.log(`Skipping: nightly data commits deploy weekly (next on UTC day ${deployDay}). Data is saved in Git and goes out with the next deploy.`);
process.exit(0);
