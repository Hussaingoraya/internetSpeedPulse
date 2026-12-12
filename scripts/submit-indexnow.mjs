#!/usr/bin/env node

const HOST = 'internetspeedpulse.online';
const KEY = '15f0964f316edfc1080f27c53b53cbd5';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

async function main() {
  const keyRes = await fetch(KEY_LOCATION, { redirect: 'follow' });
  const keyText = (await keyRes.text()).trim();
  if (!keyRes.ok || keyText !== KEY) {
    console.error(
      `IndexNow key verification failed at ${KEY_LOCATION} (HTTP ${keyRes.status}). Deploy the latest commit first.`
    );
    process.exit(1);
  }

  const sitemapRes = await fetch(SITEMAP_URL, { redirect: 'follow' });
  if (!sitemapRes.ok) {
    console.error(`Failed to fetch ${SITEMAP_URL} (HTTP ${sitemapRes.status}).`);
    process.exit(1);
  }
  const xml = await sitemapRes.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  const uniqueUrls = [...new Set(urls)];

  if (uniqueUrls.length === 0) {
    console.error(`No <loc> URLs found in ${SITEMAP_URL}.`);
    process.exit(1);
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: uniqueUrls,
    }),
  });

  const body = await res.text();
  console.log(`IndexNow ${HOST}: submitted ${uniqueUrls.length} URLs -> HTTP ${res.status} ${res.statusText}`);
  if (body) console.log(body);
  if (!res.ok) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
