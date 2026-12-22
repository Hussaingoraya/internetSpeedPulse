export type GuideVisual = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

const CHARTS = {
  bufferbloat: '/images/guides/bufferbloat-sqm-latency.png',
  fiberCable5g: '/images/guides/fiber-vs-cable-vs-5g.png',
  meshExtenderAp: '/images/guides/mesh-vs-extender-vs-ap.png',
  wifiBands: '/images/guides/wifi-bands-24-5-6-ghz.png',
  mbpsMbs: '/images/guides/mbps-vs-mbs-download-time.png',
  gamingPing: '/images/guides/gaming-ping-jitter-packet-loss.png',
} as const;

const W = 1600;
const H = 900;

export const guideVisuals: Record<string, GuideVisual> = {
  'bufferbloat-explained-and-how-to-fix-it': {
    src: CHARTS.bufferbloat,
    alt: 'Comparison chart showing idle baseline latency at 16 ms, unmanaged router upload bufferbloat spiking to 385 ms, and SQM managed queue latency staying at 24 ms.',
    caption: 'Illustrative idle vs. upload loaded latency on a 200/15 Mbps line before and after enabling CAKE or fq_codel Smart Queue Management.',
    width: W,
    height: H,
  },
  'fiber-vs-cable-vs-5g-home-internet': {
    src: CHARTS.fiberCable5g,
    alt: '2026 broadband comparison table comparing Fiber FTTH, Cable DOCSIS 3.1, and 5G Home Internet across download speed, upload speed, idle latency, stability, and data caps.',
    caption: 'Side-by-side planning ranges for FTTH fiber, DOCSIS 3.1 coaxial cable, and 5G fixed wireless home internet.',
    width: W,
    height: H,
  },
  'mesh-wifi-vs-wifi-extender-guide': {
    src: CHARTS.meshExtenderAp,
    alt: 'Chart comparing upstairs office Wi-Fi speeds on a 300 Mbps plan: 25 to 60 Mbps with a plug-in repeater, 145 to 190 Mbps with tri-band mesh, and 270 to 295 Mbps with a wired backhaul AP.',
    caption: 'Illustrative throughput recovery across a two-story home comparing a plug-in repeater, halfway tri-band mesh node, and wired Ethernet/MoCA backhaul.',
    width: W,
    height: H,
  },
  'wifi-bands-24-5-6-ghz': {
    src: CHARTS.wifiBands,
    alt: 'Wi-Fi band reference chart comparing 2.4 GHz, 5 GHz, and 6 GHz Wi-Fi 6E and Wi-Fi 7 across real-world throughput, wall penetration, and apartment congestion.',
    caption: 'Tradeoff between range and capacity across 2.4 GHz, 5 GHz, and 6 GHz wireless bands.',
    width: W,
    height: H,
  },
  'mbps-vs-mbs': {
    src: CHARTS.mbpsMbs,
    alt: 'Bandwidth unit cheat sheet showing 1 Byte equals 8 Bits, MB/s equals Mbps divided by 8, and ideal download times for 10 GB and 100 GB files from 50 Mbps to 1,000 Mbps.',
    caption: 'Converting ISP speed plans in megabits per second (Mbps) into browser download rates in megabytes per second (MB/s) and transfer durations.',
    width: W,
    height: H,
  },
  'gaming-ping-and-packet-loss-guide': {
    src: CHARTS.gamingPing,
    alt: 'Gaming diagnostics chart contrasting Ping under 40 ms, Jitter under 10 ms, and Packet Loss at 0.0 percent with symptoms and practical network fixes.',
    caption: 'Separating round-trip ping, ping variation (jitter), and dropped packets when diagnosing online multiplayer lag.',
    width: W,
    height: H,
  },
  'what-is-a-good-internet-speed': {
    src: CHARTS.mbpsMbs,
    alt: 'Chart mapping 50 Mbps, 100 Mbps, 300 Mbps, and 1 Gbps plans to MB/s download rates and 10 GB and 100 GB file download times.',
    caption: 'How common household broadband tiers translate into real-world MB/s throughput and download waiting times.',
    width: W,
    height: H,
  },
  'how-to-test-internet-speed': {
    src: CHARTS.bufferbloat,
    alt: 'Chart contrasting quiet idle latency at 16 ms against 385 ms upload loaded latency and 24 ms SQM-managed latency.',
    caption: 'Why measuring idle latency alongside download and upload loaded latency reveals bottlenecks a single headline speed hides.',
    width: W,
    height: H,
  },
  'why-is-my-wifi-so-slow': {
    src: CHARTS.wifiBands,
    alt: 'Reference comparison of 2.4 GHz, 5 GHz, and 6 GHz Wi-Fi bands showing speed ranges, wall penetration, and congestion levels.',
    caption: 'Comparing Wi-Fi bands helps isolate whether slow room speeds stem from 2.4 GHz congestion or 5 GHz/6 GHz wall attenuation.',
    width: W,
    height: H,
  },
  'download-vs-upload-speed': {
    src: CHARTS.fiberCable5g,
    alt: 'Comparison of symmetrical fiber upload speeds versus asymmetric cable and 5G home internet upload speeds.',
    caption: 'Symmetrical fiber versus asymmetric coaxial cable and 5G plans explains why home upload capacity is often a fraction of download speed.',
    width: W,
    height: H,
  },
  'ping-and-jitter-explained': {
    src: CHARTS.gamingPing,
    alt: 'Three-column chart explaining ping delay under 40 ms, jitter variation under 10 ms, and 0.0 percent packet loss.',
    caption: 'Understanding ping, jitter, and packet loss clarifies why a high-Mbps connection can still feel choppy on live calls or games.',
    width: W,
    height: H,
  },
  'how-much-internet-speed-do-i-need': {
    src: CHARTS.fiberCable5g,
    alt: 'Broadband comparison chart covering typical download, upload, latency, and peak-hour consistency for fiber, cable, and 5G home internet.',
    caption: 'Match household streaming, remote work, and backup demands to both download and upload capacity before choosing a broadband tier.',
    width: W,
    height: H,
  },
  'does-vpn-slow-internet': {
    src: CHARTS.bufferbloat,
    alt: 'Chart showing how idle latency differs from loaded latency under heavy network transfer load.',
    caption: 'Evaluating VPN overhead fairly requires pairing download/upload throughput with idle and loaded latency across the same fixed destination.',
    width: W,
    height: H,
  },
  'why-speed-tests-differ': {
    src: CHARTS.mbpsMbs,
    alt: 'Unit conversion chart showing decimal megabits per second (Mbps) compared with megabytes per second (MB/s) and transfer durations.',
    caption: 'Checking measurement units (Mbps vs. MB/s), destination servers, and test duration prevents misreading conflicting speed test numbers.',
    width: W,
    height: H,
  },
  'speed-test-mobile-data': {
    src: CHARTS.fiberCable5g,
    alt: 'Chart comparing 5G wireless speed variability and latency ranges against fixed fiber and coaxial cable connections.',
    caption: 'Cellular and 5G wireless links vary more by tower load and signal conditions than fixed wired connections.',
    width: W,
    height: H,
  },
  'video-call-internet-speed': {
    src: CHARTS.bufferbloat,
    alt: 'Latency chart illustrating how an unmanaged upload queue spikes latency to 385 ms and freezes video calls while SQM keeps latency at 24 ms.',
    caption: 'Uncapped background uploads can stall video meetings through upload bufferbloat even when your download tier looks fast.',
    width: W,
    height: H,
  },
  'router-placement-guide': {
    src: CHARTS.meshExtenderAp,
    alt: 'Throughput comparison showing why a halfway-placed tri-band mesh node or wired backhaul access point outperforms a repeater placed in a dead zone.',
    caption: 'Strategic central router placement, halfway mesh positioning, or wired backhaul delivers far more usable speed than amplifying a weak corner.',
    width: W,
    height: H,
  },
  'ethernet-vs-wifi': {
    src: CHARTS.meshExtenderAp,
    alt: 'Comparison chart showing wired backhaul delivering 270 to 295 Mbps on a 300 Mbps plan compared with multi-hop wireless repeaters.',
    caption: 'Wired Ethernet eliminates wireless radio hops, airtime contention, and wall loss for stationary desks, TVs, and access points.',
    width: W,
    height: H,
  },
  'speed-test-evidence-for-provider': {
    src: CHARTS.bufferbloat,
    alt: 'Diagnostic latency chart separating quiet baseline readings from congested loaded latency readings.',
    caption: 'Recording idle latency, loaded latency, download, and upload together gives ISP technicians actionable evidence.',
    width: W,
    height: H,
  },
  'tv-buffering-fast-internet': {
    src: CHARTS.wifiBands,
    alt: 'Wi-Fi band guide contrasting 2.4 GHz congestion against 5 GHz and 6 GHz speed and wall penetration limits.',
    caption: 'Wall-mounted smart TVs frequently fall back onto crowded 2.4 GHz Wi-Fi behind walls or metal brackets even when phones test fast nearby.',
    width: W,
    height: H,
  },
  'dns-server-not-responding': {
    src: CHARTS.gamingPing,
    alt: 'Network responsiveness overview covering latency delay, jitter variation, and packet loss diagnostics.',
    caption: 'Isolating initial DNS lookup delays and timeouts from overall line latency and packet loss speeds up troubleshooting.',
    width: W,
    height: H,
  },
  'one-website-wont-load': {
    src: CHARTS.gamingPing,
    alt: 'Diagnostics chart distinguishing latency, jitter, and dropped packet failure modes.',
    caption: 'Separating isolated single-site routing or firewall blocks from general connection latency and packet loss.',
    width: W,
    height: H,
  },
  'wifi-connected-no-internet': {
    src: CHARTS.wifiBands,
    alt: 'Wi-Fi band comparison illustrating local wireless radio links across 2.4 GHz, 5 GHz, and 6 GHz.',
    caption: 'Strong local Wi-Fi radio bars confirm your device reaches the router, but upstream DHCP, DNS, or ISP access must be verified separately.',
    width: W,
    height: H,
  },
  'internet-slow-at-night': {
    src: CHARTS.fiberCable5g,
    alt: 'Broadband comparison highlighting peak-hour evening stability across fiber, shared coaxial cable, and 5G cellular towers.',
    caption: 'Comparing daytime and evening wired baselines clarifies whether night slowdowns come from home Wi-Fi or shared ISP node congestion.',
    width: W,
    height: H,
  },
  'internet-keeps-disconnecting': {
    src: CHARTS.meshExtenderAp,
    alt: 'Comparison chart illustrating how single-radio extenders cause sticky roaming drops while wired backhaul and mesh stabilize coverage.',
    caption: 'Testing wired Ethernet alongside Wi-Fi during a dropout separates wireless roaming kicks from upstream modem or line faults.',
    width: W,
    height: H,
  },
};

export const specializedVisuals: Record<
  'wifi-speed-test' | 'ping-test' | 'upload-speed-test' | '4k-streaming-speed-test',
  GuideVisual
> = {
  'wifi-speed-test': guideVisuals['wifi-bands-24-5-6-ghz'],
  'ping-test': guideVisuals['bufferbloat-explained-and-how-to-fix-it'],
  'upload-speed-test': guideVisuals['fiber-vs-cable-vs-5g-home-internet'],
  '4k-streaming-speed-test': guideVisuals['mbps-vs-mbs'],
};

export const featuredVisualCards = [
  {
    href: '/blog/bufferbloat-explained-and-how-to-fix-it/',
    tag: 'LATENCY & SQM',
    title: 'Bufferbloat: Idle vs. Loaded Latency',
    visual: guideVisuals['bufferbloat-explained-and-how-to-fix-it'],
  },
  {
    href: '/blog/fiber-vs-cable-vs-5g-home-internet/',
    tag: 'BROADBAND GUIDE',
    title: 'Fiber vs. Cable vs. 5G Home Internet',
    visual: guideVisuals['fiber-vs-cable-vs-5g-home-internet'],
  },
  {
    href: '/blog/mesh-wifi-vs-wifi-extender-guide/',
    tag: 'HOME WI-FI',
    title: 'Repeater vs. Tri-Band Mesh vs. Wired AP',
    visual: guideVisuals['mesh-wifi-vs-wifi-extender-guide'],
  },
  {
    href: '/blog/mbps-vs-mbs/',
    tag: 'UNIT CHEAT SHEET',
    title: 'Mbps vs. MB/s Download Time Table',
    visual: guideVisuals['mbps-vs-mbs'],
  },
];

export function getGuideVisual(slug: string): GuideVisual {
  return guideVisuals[slug] ?? guideVisuals['bufferbloat-explained-and-how-to-fix-it'];
}
