import {shareImage} from '@/components/LocalizedLayout';
import Link from 'next/link';
import type {Metadata} from 'next';
import {origin} from '@/lib/content';
import {specializedVisuals} from '@/lib/guide-visuals';
import {FaqList,TestSchema} from './LocalizedHome';
import SpeedTest from './SpeedTest';

type SpecializedSpec = {
 title: string;
 description: string;
 heading: string;
 steps: readonly string[];
 tableTitle: string;
 tableHeaders: readonly [string, string, string];
 tableRows: readonly (readonly [string, string, string])[];
 tableNote: string;
 diagnosticsTitle: string;
 diagnostics: readonly string[];
 guide: readonly [string, string];
 secondaryGuide: readonly [string, string];
 faq: readonly (readonly [string, string])[];
};

export const specializedTests: Record<
 'wifi-speed-test' | 'ping-test' | 'upload-speed-test' | '4k-streaming-speed-test',
 SpecializedSpec
> = {
 'wifi-speed-test':{
  title:'Wi-Fi Speed Test',
  description:'Measure Wi-Fi download, upload and latency, then compare rooms and Ethernet baselines to isolate router or coverage bottlenecks.',
  heading:'Find where your Wi-Fi slows down',
  steps:[
   'Test first from the exact room where video calls, streams, or downloads feel slow. Record download Mbps, upload Mbps, idle latency, loaded latency, and the Wi-Fi band (2.4 GHz, 5 GHz, or 6 GHz) if your device displays it.',
   'Move the exact same laptop or phone within 2 meters (6 feet) of the main router and retest on the same measurement server and mode without changing browsers.',
   'Where supported, plug that same laptop into the router via Ethernet with Wi-Fi turned off. A fast wired result paired with a weak in-room result isolates a wireless coverage, wall attenuation, or channel congestion problem rather than an ISP outage.',
   'Make one physical adjustment at a time—elevating the router out of a cabinet, switching to 5 GHz nearby, or repositioning a mesh node halfway toward the weak room—then rerun the room test to verify an actual improvement.',
  ],
  tableTitle:'Typical real-world Wi-Fi throughput ranges by band and distance (illustrative)',
  tableHeaders:['Wi-Fi Band & Generation','Close Range (Same Room)','Through 2+ Interior Walls'],
  tableRows:[
   ['2.4 GHz (Wi-Fi 4/5/6)','40–100 Mbps (crowded in apartments)','15–50 Mbps (best reach, higher jitter)'],
   ['5 GHz (Wi-Fi 5, 80 MHz)','200–450 Mbps','40–180 Mbps (drops quickly through brick/tile)'],
   ['5 GHz (Wi-Fi 6, 80–160 MHz)','400–850 Mbps','80–300 Mbps (better multi-device airtime)'],
   ['6 GHz (Wi-Fi 6E / Wi-Fi 7)','600–1,400+ Mbps','Low reach; usually falls back to 5 GHz'],
  ],
  tableNote:'Illustrative practical planning ranges for typical 2x2 client devices; actual results depend on your broadband plan, router antennas, client radio, and local radio interference.',
  diagnosticsTitle:'How to interpret room-to-room Wi-Fi drops',
  diagnostics:[
   'A large drop between wired Ethernet and Wi-Fi right next to the router usually points to a 2.4 GHz fallback, narrow channel width, outdated wireless adapter drivers, or local radio interference rather than distance.',
   'Strong Wi-Fi signal bars combined with low throughput and high loaded latency often indicate airtime congestion from neighboring routers or an older plug-in Wi-Fi repeater halving bandwidth on a shared channel.',
   'If only one device is slow everywhere while other phones and laptops hit full speed in the same spot, inspect that device’s power-saving wireless settings, active VPN, or older 1x1 Wi-Fi radio before replacing your router.',
  ],
  guide:['/blog/ethernet-vs-wifi/','Compare Ethernet and Wi-Fi'],
  secondaryGuide:['/blog/mesh-wifi-vs-wifi-extender-guide/','Mesh Wi-Fi vs. extenders vs. wired APs'],
  faq:[
   ['Does this measure the Wi-Fi link by itself?','It measures the full path from your browser across your Wi-Fi router and broadband connection to the selected test endpoint. Pairing an in-room Wi-Fi test with an Ethernet baseline lets you isolate the wireless link.'],
   ['Should I test near the router?','Yes—testing right beside the router provides a clean wireless control reading to compare against the problem room and wired Ethernet.'],
   ['Why does my phone show full Wi-Fi bars while speeds stay low?','Signal bars estimate reception strength, not channel congestion or router uplink speed. A crowded apartment 2.4 GHz channel or a repeater sitting in a weak spot can show full bars while delivering slow, jittery throughput.'],
   ['Why is 5 GHz faster than 2.4 GHz in the living room but slower upstairs?','Higher-frequency 5 GHz and 6 GHz signals carry wider channels and less neighbor interference at close range, but walls, floors, mirrors, and brick absorb them faster than 2.4 GHz.'],
   ['Will upgrading my ISP plan fix a Wi-Fi dead zone?','No. Paying for a faster broadband plan cannot push Wi-Fi signals farther through concrete walls. Fix placement, switch to wired backhaul, or position a tri-band mesh node halfway to the weak room first.'],
  ],
 },
 'ping-test':{
  title:'Ping, Jitter & Loaded Latency Test',
  description:'Compare idle HTTP latency, jitter, and latency during download and upload transfers to diagnose lag spikes and bufferbloat.',
  heading:'Compare responsiveness before and during a transfer',
  steps:[
   'Pause unrelated household downloads and run a full test on a fixed server. Record idle latency, jitter, download loaded latency, and upload loaded latency together.',
   'Calculate the latency increase under load (loaded latency minus idle latency). Large spikes during uploads explain why video calls freeze or games lag whenever a phone starts backing up photos.',
   'Repeat the exact same run on wired Ethernet with Wi-Fi disabled. Comparing wired versus wireless loaded latency separates Wi-Fi interference from router WAN bufferbloat.',
   'For online gaming, also turn on your game’s built-in network HUD because your game server sits in a different matchmaking region and uses UDP rather than HTTP.',
  ],
  tableTitle:'Idle latency, jitter & loaded latency interpretation ranges (illustrative)',
  tableHeaders:['Metric','Responsive / Smooth','Noticeable Lag or Bufferbloat'],
  tableRows:[
   ['Idle HTTP latency','Under 30 ms (fiber/cable nearby)','Over 80–100 ms (distant route, VPN, or satellite)'],
   ['Jitter (variation)','Under 10 ms','Over 25–30 ms (choppy audio, uneven games)'],
   ['Loaded latency increase (Δ)','Under +20 ms above idle','Over +100 ms above idle (strong bufferbloat)'],
   ['Loaded upload latency','Close to idle during upload','Spikes > 150 ms during backups or livestreams'],
  ],
  tableNote:'Illustrative diagnostic thresholds for HTTP probes to nearby edge servers. Game servers in farther regions have higher baseline latency due to physical fiber distance.',
  diagnosticsTitle:'Separating idle ping, jitter, and bufferbloat',
  diagnostics:[
   'Idle latency sets your physical floor based on access technology (fiber is lowest, followed by cable and 5G/cellular) plus geographic distance to the server.',
   'Loaded latency exposes router queueing (bufferbloat): when an oversized modem or router buffer fills during an upload, small voice and game packets wait behind bulky transfer packets.',
   'Enabling Smart Queue Management (CAKE or fq_codel) shaped to roughly 85%–95% of your measured wired rate—or capping upload rates inside cloud backup apps—typically resolves loaded-latency spikes without buying a pricier plan.',
  ],
  guide:['/blog/bufferbloat-explained-and-how-to-fix-it/','Bufferbloat explained & how SQM fixes it'],
  secondaryGuide:['/blog/gaming-ping-and-packet-loss-guide/','Gaming ping, jitter & packet loss guide'],
  faq:[
   ['Is this an ICMP ping test?','No. Browser security APIs measure HTTP round-trip response times to the selected measurement server, not raw ICMP ping packets or latency to a specific third-party game server.'],
   ['Can this test detect bufferbloat?','Yes—a sharp jump between idle latency and download/upload loaded latency on a quiet wired connection is a classic indicator of queueing under load (bufferbloat) along the path.'],
   ['What is a good ping and jitter for video calls and gaming?','For nearby servers, idle latency under 30–50 ms with jitter under 10 ms and a loaded latency increase under +20 ms keeps voice calls and matches responsive.'],
   ['Why is my upload loaded latency much worse than download loaded latency?','Most cable and DSL home plans have much smaller upload bandwidth than download bandwidth (for example, 300 Mbps down vs. 15 Mbps up), so a single backup saturates upload queues immediately.'],
   ['Does a VPN lower or raise ping?','On well-peered connections, a VPN adds encryption and detour distance, usually raising ping by 5 to 30+ ms. Only test with a VPN off on personal networks where permitted to measure your true ISP baseline.'],
  ],
 },
 'upload-speed-test':{
  title:'Upload Speed Test',
  description:'Measure upload throughput and upload-loaded latency to plan video calls, livestreaming, cloud backups, and large file sends.',
  heading:'Check the capacity your outgoing tasks share',
  steps:[
   'Pause cloud sync apps (iCloud, Google Drive, OneDrive, Dropbox) and security camera clip uploads, then run a full test to record both upload Mbps and upload loaded latency.',
   'Check your ISP contract’s upload specification separately from download—many residential cable plans advertise 300 to 1,000 Mbps download while supplying only 10 to 40 Mbps upload.',
   'List every outgoing task that runs simultaneously during work hours (for example, two Zoom meetings plus screen sharing and background file sync) and leave at least 30% headroom.',
   'If calls break up when backups run, throttle upload rates inside your backup software to 50%–70% of measured upload speed or schedule backups overnight.',
  ],
  tableTitle:'Practical upload speed planning table by activity (illustrative)',
  tableHeaders:['Outgoing Activity','Typical Upload Budget','Notes & Headroom'],
  tableRows:[
   ['1080p video call (Zoom / Teams / Meet)','3–5 Mbps per active caller','Allow 10–20 Mbps for 2 simultaneous HD callers'],
   ['1080p 60fps livestream (Twitch / YouTube)','6–10 Mbps sustained','Requires low jitter; avoid saturating > 70% of link'],
   ['Cloud backups & remote work uploads','20–100+ Mbps recommended','1 GB takes ~400 sec at 20 Mbps; ~80 sec at 100 Mbps'],
   ['4K video uploads / creator workflows','100–500+ Mbps (symmetric fiber)','10 GB takes ~13 min at 100 Mbps; ~2.7 min at 500 Mbps'],
  ],
  tableNote:'Calculated ideal transfer durations use decimal gigabytes (1 GB = 8,000 megabits). Real transfers take slightly longer due to TCP/TLS protocol overhead and remote server limits.',
  diagnosticsTitle:'Why upload speed bottlenecks feel like slow downloads',
  diagnostics:[
   'Every incoming TCP download constantly sends tiny outgoing acknowledgment (ACK) packets back to the server. When a cloud backup fills 100% of a narrow 10 Mbps upload pipe, outgoing ACKs queue up—causing web pages and streams to stall even while 90% of your download capacity sits unused.',
   'If wired Ethernet upload consistently measures well below your contracted upload tier across two test servers with background traffic paused, save three timed readings and check for coaxial upstream signal issues with your provider.',
   'Households with multiple remote workers or creators often get far more daily benefit from a symmetric 300/300 Mbps fiber plan than from a 1,000/20 Mbps asymmetric cable plan.',
  ],
  guide:['/blog/video-call-internet-speed/','Plan upload capacity for video calls'],
  secondaryGuide:['/blog/download-vs-upload-speed/','Download vs. upload speed explained'],
  faq:[
   ['Why is my upload speed much lower than my download speed?','Coaxial cable and DSL broadband plans are commonly engineered asymmetrically to prioritize consumer downloading and streaming. Symmetric fiber plans typically provide matching upload and download rates.'],
   ['How long will a 1 GB upload take?','Using decimal units (1 GB = 8,000 megabits), a 1 GB file takes roughly 400 seconds (~6.7 minutes) at a steady 20 Mbps, or about 80 seconds at 100 Mbps before protocol overhead.'],
   ['How much upload speed do I need for working from home?','One remote worker on HD video calls usually needs at least 10 Mbps stable upload; two people on simultaneous calls with screen sharing and cloud syncing benefit strongly from 25–50+ Mbps upload.'],
   ['Why did my upload test measure faster than my download test?','On symmetric fiber or during busy evening download hours, background downloads or download-path congestion can make upload read higher than download on an individual run.'],
   ['How do I stop cloud backups from ruining video calls?','Set a manual upload rate limit inside OneDrive, Google Drive, or Dropbox to roughly half your measured upload speed, schedule heavy backups overnight, or enable router SQM.'],
  ],
 },
 '4k-streaming-speed-test':{
  title:'4K HDR Streaming Speed Test',
  description:'Check download speed and latency in your viewing room and plan household bandwidth for simultaneous 4K HDR streams.',
  heading:'Check the connection where you watch',
  steps:[
   'Run this test in the exact room where your TV or streaming box sits, on the same Wi-Fi network and band. Remember that a laptop beside the TV has a different antenna than a wall-mounted television.',
   'Check both download Mbps and loaded latency—consistent sustained delivery matters more for smooth 4K playback than a brief peak burst.',
   'Add up simultaneous peak evening screens (for example, two 4K streams plus browsing and a call) and leave 30% headroom so routine phone updates do not trigger sudden buffering.',
   'If 4K still buffers despite a fast test in the viewing room, try a temporary Ethernet cable to the TV or streaming box during your usual evening viewing hour to rule out Wi-Fi micro-dropouts.',
  ],
  tableTitle:'4K HDR & HD streaming bandwidth reference (illustrative planning ranges)',
  tableHeaders:['Video Quality / Use Case','Typical Per-Stream Rate','Recommended Household Plan'],
  tableRows:[
   ['1080p Full HD streaming','5–8 Mbps per stream','25–50 Mbps for 1–2 screens + browsing'],
   ['Standard 4K UHD (Netflix / Disney+ / Prime)','15–25 Mbps per stream','75–100 Mbps for 2 simultaneous 4K streams'],
   ['High-bitrate 4K HDR / 60fps live sports','25–40 Mbps per stream','150–300 Mbps for multi-screen families'],
   ['4K stream + cloud backup / gaming updates','Add 30%+ headroom','300+ Mbps or router QoS/SQM traffic control'],
  ],
  tableNote:'Netflix officially recommends 5 Mbps for 1080p and 15 Mbps for 4K UHD per stream; live 4K sports and higher-bitrate services (such as Apple TV+ or Sony Pictures Core) often burst higher.',
  diagnosticsTitle:'Why 4K video still buffers on a 200+ Mbps connection',
  diagnostics:[
   'Wall-mounted TVs often sit behind metal brackets or dense walls that degrade 5 GHz Wi-Fi signal, forcing the TV onto congested 2.4 GHz even while nearby phones test fast.',
   'Live 4K broadcasts keep a much smaller playback buffer than on-demand movies, so a two-second Wi-Fi retransmission spike or neighbor channel collision causes an immediate quality drop or freeze.',
   'Most smart TVs include a 100 Mbps wired Ethernet port—more than enough for any commercial 4K HDR stream—and wired Ethernet eliminates wireless interference completely.',
  ],
  guide:['/blog/tv-buffering-fast-internet/','Fix TV buffering despite fast internet'],
  secondaryGuide:['/blog/how-much-internet-speed-do-i-need/','Estimate household broadband needs'],
  faq:[
   ['How much internet speed do I need for 4K streaming?','Plan roughly 15–25 Mbps per standard 4K UHD stream (and 25–40 Mbps for high-bitrate 4K HDR or 60fps live sports), plus extra capacity for other household devices active at the same time.'],
   ['Does HDR or Dolby Atmos require dramatically more speed?','HDR metadata adds modest overhead, while higher frame rates (60fps sports) and higher-bitrate streaming services raise peak bandwidth demands compared with standard 24fps SDR video.'],
   ['Can a fast speed test guarantee zero 4K buffering?','No. A speed test checks throughput to a test server, whereas streaming apps connect to their own regional CDN servers and depend on your TV’s specific Wi-Fi radio and software performance.'],
   ['Is a 100 Mbps Ethernet port on my smart TV too slow for 4K?','No—almost all mainstream 4K HDR streaming services use 15 to 40 Mbps, well inside a 100 Mbps wired Ethernet link, and Ethernet eliminates Wi-Fi jitter and interference.'],
   ['How much monthly data does 4K streaming consume?','Streaming 4K video typically uses roughly 7 GB to 15 GB per hour depending on codec and bitrate—important to track if your broadband plan has a 1 TB or 1.25 TB monthly data cap.'],
  ],
 },
};

export type SpecializedSlug=keyof typeof specializedTests;
export const specializedSlugs=Object.keys(specializedTests) as SpecializedSlug[];

export function specializedMetadata(slug:SpecializedSlug):Metadata {
 const {title,description}=specializedTests[slug];
 const url=origin+`/${slug}/`;
 return {title,description,alternates:{canonical:url,languages:{en:url,'x-default':url}},openGraph:{type:'website',title,description,url,siteName:'InternetSpeed Pulse',images:[shareImage]}};
}

export function SpecializedLinks() {
 return <nav className="specialized-links" aria-label="Specialized speed tests">
  {specializedSlugs.map(slug=><Link href={`/${slug}/`} key={slug}>{specializedTests[slug].title}</Link>)}
 </nav>;
}

export function SpecializedTest({slug}:{slug:SpecializedSlug}) {
 const {title,description,heading,steps,tableTitle,tableHeaders,tableRows,tableNote,diagnosticsTitle,diagnostics,guide,secondaryGuide,faq}=specializedTests[slug];
 const visual=specializedVisuals[slug];
 return <div className="home-shell">
  <TestSchema path={`/${slug}/`} locale="en" title={title} description={description} faq={faq}/>
  <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Speed test</Link><span>/</span><span>{title}</span></nav>
  <section className="intro"><h1>{title}</h1><p>{description}</p></section>
  <SpeedTest/>
  <figure className="editorial-figure landing-figure">
   <img src={visual.src} alt={visual.alt} width={visual.width} height={visual.height} loading="lazy" decoding="async"/>
   <figcaption>{visual.caption}</figcaption>
  </figure>
  <section className="prose landing-copy">
   <h2>{heading}</h2>
   <ol>{steps.map(step=><li key={step}>{step}</li>)}</ol>
  </section>
  <section className="prose landing-copy">
   <h2>{tableTitle}</h2>
   <div style={{overflowX:'auto'}}>
    <table>
     <thead><tr>{tableHeaders.map(h=><th key={h}>{h}</th>)}</tr></thead>
     <tbody>{tableRows.map(row=><tr key={row[0]}><td><strong>{row[0]}</strong></td><td>{row[1]}</td><td>{row[2]}</td></tr>)}</tbody>
    </table>
   </div>
   <p>{tableNote}</p>
  </section>
  <section className="prose landing-copy">
   <h2>{diagnosticsTitle}</h2>
   {diagnostics.map(paragraph=><p key={paragraph}>{paragraph}</p>)}
   <p><Link href={guide[0]}>{guide[1]} ↗</Link> · <Link href={secondaryGuide[0]}>{secondaryGuide[1]} ↗</Link> · <Link href="/methodology/">Measurement methodology ↗</Link></p>
  </section>
  <section className="landing-copy"><h2>Frequently asked questions</h2><FaqList faq={faq}/></section>
 </div>;
}
