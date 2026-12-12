type ArticleDates = {published: string; modified: string};

// Dates reflect editorial changes in the site's Asia/Dubai time zone.
const originalGuide = {published:'2026-11-05',modified:'2026-11-12'};
const dates: Record<string, ArticleDates> = {
 'tv-buffering-fast-internet': {published:'2026-11-20',modified:'2026-12-12'},
 'dns-server-not-responding': {published:'2026-11-19',modified:'2026-12-12'},
 'one-website-wont-load': {published:'2026-11-17',modified:'2026-12-12'},
 'wifi-connected-no-internet': {published:'2026-11-15',modified:'2026-12-12'},
 'internet-slow-at-night': {published:'2026-11-14',modified:'2026-12-12'},
 'internet-keeps-disconnecting': {published:'2026-11-14',modified:'2026-12-12'},
 'bufferbloat-explained-and-how-to-fix-it': {published:'2026-12-12',modified:'2026-12-12'},
 'gaming-ping-and-packet-loss-guide': {published:'2026-12-12',modified:'2026-12-12'},
 'fiber-vs-cable-vs-5g-home-internet': {published:'2026-12-12',modified:'2026-12-12'},
 'mesh-wifi-vs-wifi-extender-guide': {published:'2026-12-12',modified:'2026-12-12'},
 'what-is-a-good-internet-speed': {...originalGuide},
 'how-to-test-internet-speed': {...originalGuide,modified:'2026-11-17'},
 'why-is-my-wifi-so-slow': {...originalGuide,modified:'2026-11-22'},
 'download-vs-upload-speed': {...originalGuide,modified:'2026-11-24'},
 'ping-and-jitter-explained': {...originalGuide},
 'how-much-internet-speed-do-i-need': {...originalGuide},
 'wifi-bands-24-5-6-ghz': {published:'2026-11-12',modified:'2026-11-12'},
 'does-vpn-slow-internet': {published:'2026-11-12',modified:'2026-11-12'},
 'why-speed-tests-differ': {published:'2026-11-12',modified:'2026-11-12'},
 'speed-test-mobile-data': {published:'2026-11-12',modified:'2026-11-12'},
 'video-call-internet-speed': {published:'2026-11-12',modified:'2026-11-12'},
 'router-placement-guide': {published:'2026-11-12',modified:'2026-11-20'},
 'ethernet-vs-wifi': {published:'2026-11-12',modified:'2026-11-18'},
 'speed-test-evidence-for-provider': {published:'2026-11-12',modified:'2026-11-12'},
 'mbps-vs-mbs': {published:'2026-11-12',modified:'2026-11-12'},
};

export function getArticleDates(slug: string) {
 const entry = dates[slug];
 if (!entry) throw new Error(`Missing editorial dates for ${slug}`);
 return entry;
}

export function articleModifiedDate(slug: string) {
 return getArticleDates(slug).modified;
}

export function displayContentDate(date: string) {
 return new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(`${date}T00:00:00Z`));
}
