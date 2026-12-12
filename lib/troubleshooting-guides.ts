import type {NewGuide} from './new-guides';

export const troubleshootingGuides: NewGuide[] = [
 {
  slug:'tv-buffering-fast-internet',title:'TV buffering despite fast internet? Compare the playback path',
  searchTitle:'TV Buffering Despite Fast Internet?',category:'TROUBLESHOOTING',art:'wifi',
  description:'Check the streaming device, service and Wi-Fi path when videos pause even though a speed test looks healthy.',
  tool:{href:'/4k-streaming-speed-test/',label:'Check bandwidth in the viewing room'},
  related:['router-placement-guide','ethernet-vs-wifi','how-much-internet-speed-do-i-need','mesh-wifi-vs-wifi-extender-guide'],
  sections:[
   ['Why a fast speed test and a buffering TV happen at the same time',`A speed test running on a laptop or phone measures throughput between that specific device and a nearby test server. Your smart television or streaming stick uses a completely different wireless radio, a different antenna orientation behind a wall-mounted screen, and a different route across the internet to your streaming provider’s content delivery network (CDN).

Because of those differences, seeing 250 Mbps on a phone does not guarantee that a television in the living room receives steady 20 Mbps to Netflix, YouTube, or a live sports broadcast. Diagnosing buffering requires testing the playback path step by step instead of guessing or upgrading your broadband tier right away.`],
   ['Check the app, the title, and the affected device',`Record whether playback stalls with a spinning indicator, drops sharply from 4K to blurry video, or displays a numeric network error. Try a different title inside the same streaming app first, because live sports broadcasts and newly released 4K HDR titles can experience CDN congestion even while older catalog titles stream smoothly.

Next, test a second streaming app on the same television. If only one service buffers while other 4K apps play cleanly, check that streaming platform’s status page and avoid altering your home router. If every app stalls exclusively on the television while a laptop in the same room plays smoothly, check the television’s system updates, clear the affected app’s cache if supported, and perform a full cold restart by unplugging the TV for thirty seconds.`],
   ['Measure where the television actually connects',`Wall-mounted televisions frequently sit directly against drywall, brick, metal mounting brackets, or an AV cabinet that attenuates 5 GHz Wi-Fi signals. Many built-in smart TV wireless cards also use older 1x1 Wi-Fi 5 radios that struggle through two interior walls even when a flagship smartphone sitting beside the sofa reports strong bars.

Run a browser speed test next to the television on the same SSID and Wi-Fi band, and also open the streaming app’s built-in network check (for example, the Check Your Network option inside Netflix or Stats for Nerds inside YouTube). Note the measured download rate, idle latency, and whether the TV is connecting to the main router, a wireless mesh satellite, or a range extender.`],
   ['Watch out for 100 Mbps TV Ethernet ports and weak adapters',`Trying a temporary Ethernet cable safely routed across the floor is one of the fastest ways to separate Wi-Fi instability from a broadband or CDN issue. Note an important hardware detail: most smart televisions ship with a 100 Mbps Fast Ethernet port rather than a 1 Gbps port. That is not a defect for streaming—even high-bitrate 4K HDR streams typically consume 15 to 35 Mbps, well below 100 Mbps—and wired Ethernet eliminates wireless interference, channel contention, and sudden signal drops.

If playback becomes rock-solid on a temporary Ethernet cable during your normal evening viewing window, you have strong evidence that wireless instability rather than ISP speed is causing the buffering. If you cannot leave a permanent cable in place, consider repositioning a mesh node with clear line of sight or using a dedicated streaming box with a stronger Wi-Fi 6 radio.`],
   ['Check resolution settings, codecs, and competing household traffic',`Confirm that your streaming subscription tier, HDMI cable, and device firmware match the video format you selected. Live 4K sports streams and high-frame-rate 60 fps HDR feeds demand more sustained throughput and tighter packet delivery than standard 24 fps movies because the playback buffer is much shorter on live events.

During an evening buffering episode, check whether another device on the network just began a cloud photo backup, game console update, or large file upload. A saturated upload link can stall the TCP acknowledgment packets that your television needs in order to keep downloading video segments. Pause competing transfers once and retest the same title on the same TV so you change only one variable at a time.`],
   ['Check DNS resolution and router QoS settings',`Occasionally a streaming app fails to switch cleanly to a nearby CDN edge server when a custom DNS resolver or VPN routes name lookups to a distant region. If your router or television runs a VPN or non-standard DNS service, test briefly on standard provider DNS where your network rules permit, then restart the TV app so it refreshes its CDN edge assignment.

If buffering happens specifically when someone else uploads files or joins a video call, inspect whether your router supports Smart Queue Management (SQM) or per-device QoS prioritization. Preventing upload bufferbloat keeps streaming acknowledgment traffic responsive even on modest 50 to 100 Mbps plans.`],
   ['Illustrative example',`In an illustrative household scenario, a living-room smart TV buffers every ten minutes during 4K evening movies while a wired laptop in the office records 280 Mbps download and 14 ms idle latency. Running a nearby test shows the TV sits on a congested 2.4 GHz channel through a brick fireplace wall, achieving 11 Mbps with high loaded latency. Connecting a temporary Ethernet cable stabilizes playback across two full evenings. That pattern points toward improving the TV’s network path—via wired Ethernet, a better-placed mesh node, or an external Wi-Fi 6 streaming box—rather than paying monthly for a 1 Gbps broadband upgrade.`],
   ['What to report if Ethernet still buffers',`A browser speed test measures traffic to a measurement server, not directly to your streaming platform’s video servers. If both wired Ethernet and a second device continue buffering during evening hours with other traffic paused, record the streaming app, exact title, time and time zone, measured wired throughput, and whether other streaming services work normally. Share that focused log with your streaming provider or ISP support team while redacting account credentials and personal billing details.`],
  ],
 },

 {
  slug:'dns-server-not-responding',title:'DNS server not responding? Test name lookup first',
  searchTitle:'DNS Server Not Responding? What to Check',category:'TROUBLESHOOTING',art:'test',
  description:'Compare name lookups, devices and browser settings to investigate DNS errors without changing your entire network at once.',
  tool:{href:'/help/',label:'Get help with a test that cannot connect'},
  related:['one-website-wont-load','wifi-connected-no-internet','speed-test-evidence-for-provider','internet-keeps-disconnecting'],
  sections:[
   ['What "DNS server not responding" actually means',`Before your browser can download a single byte from a website, it asks a Domain Name System (DNS) resolver to translate a human-readable hostname like example.com into a numeric IPv4 or IPv6 IP address. When your operating system or browser displays "DNS server not responding," "DNS_PROBE_FINISHED_NXDOMAIN," or "DNS_PROBE_FINISHED_BAD_CONFIG," it means that translation step either timed out, failed to reach the configured resolver, or returned an error.

Because websites cannot open until DNS succeeds, a DNS outage often feels identical to a total internet disconnection—even when your physical broadband line is completely healthy and existing downloads or IP-based connections continue working.`],
   ['Check the exact browser message and scope',`Write down the exact error code and try two unrelated public websites you rarely visit (to avoid cached pages). Distinguish three very different failure messages before touching router settings:

1. Timeout or Server Not Responding: your device sent a DNS query to the configured resolver and received no answer before the deadline.
2. NXDOMAIN (Non-Existent Domain): the DNS server answered and explicitly reported that the typed hostname does not exist. Check for typos in the domain name first.
3. HTTP 404 or 502 error: DNS already succeeded and your browser reached a web server. That is a website or server problem, not a DNS failure.`],
   ['Test name lookups directly from the command line',`On Windows, open Command Prompt and run nslookup example.com, then repeat with the affected public hostname (use only the bare domain name such as example.com without https:// or page paths). On macOS or Linux, run dig example.com or nslookup example.com in Terminal.

Look closely at the first two lines of output: they show the exact IP address of the default DNS resolver your device is querying (often your home router’s local address such as 192.168.1.1, or your ISP’s resolver IP) followed by either an IP answer, an NXDOMAIN reply, or a "DNS request timed out" error. If example.com resolves cleanly while only one website fails, the issue belongs to that domain’s authoritative DNS or a local blocklist. If every public domain times out, test a second device on the same network.`],
   ['Separate browser Secure DNS (DoH) from OS DNS',`Modern browsers including Chrome, Edge, and Firefox frequently enable DNS-over-HTTPS (DoH) independently of your operating system’s network adapter settings. Similarly, a corporate VPN, antivirus web shield, or parental-control filter can intercept port 53 DNS traffic or inject its own private resolver.

That means a browser can fail with a DNS error while nslookup in Command Prompt succeeds—or vice versa. Open your browser’s Privacy & Security settings and inspect the "Use secure DNS" option. Test a second browser on the same device without disabling required employer, school, or family safety controls so you can see whether the failure is isolated to one browser’s DoH provider.`],
   ['Run one controlled alternate resolver comparison',`On a personal network where direct external DNS queries are permitted, run nslookup example.com 1.1.1.1 (Cloudflare) or nslookup example.com 8.8.8.8 (Google Public DNS) in Command Prompt. This sends a single diagnostic lookup directly to a public resolver without changing any permanent network configuration.

If direct lookups to 1.1.1.1 succeed twice while queries to your default ISP or router resolver time out, you have concrete evidence that either your router’s DNS forwarder has stalled or your ISP’s resolver is experiencing an outage. Before editing any adapter or router DNS settings, write down the original values, and test whether any local printer names or intranet hostnames still resolve afterward. Restarting a home router once often clears a frozen DNS forwarder without needing permanent manual overrides.`],
   ['Flush stale local caches only after confirming the scope',`Operating systems and routers cache DNS records according to each domain’s Time-To-Live (TTL) value. If a website recently migrated servers or your laptop cached a negative lookup during a brief dropout, clearing the local resolver cache can help. On Windows, run ipconfig /flushdns in Command Prompt; on macOS, flush mDNSResponder using Apple’s current system command. Keep in mind that flushing cache will not fix an unreachable upstream resolver or an active ISP outage.`],
   ['Illustrative example',`In an illustrative home troubleshooting case, two laptops and a smartphone on the same Wi-Fi network fail to open any website with "DNS server not responding," while an already-running cloud sync continues transferring data. Running nslookup example.com times out against the router’s default ISP DNS server, whereas nslookup example.com 1.1.1.1 responds in 14 ms twice in a row. Recording those two outputs and timestamps confirms a resolver failure rather than a line outage, allowing the owner to check the ISP outage page or switch the home router to a reliable public resolver.`],
   ['Will changing DNS make my internet speed faster?',`DNS only handles the initial address lookup before a connection starts—typically taking 5 to 40 milliseconds—and it is cached for subsequent requests to the same domain. Switching away from a slow or failing resolver can eliminate multi-second pauses before pages start loading, and choosing a resolver that supports accurate regional CDN routing helps avoid distant servers, but DNS does not increase the megabits-per-second throughput of your broadband line. Once pages resolve cleanly, run a controlled speed test if transfers still feel sluggish.`],
  ],
 },

 {
  slug:'one-website-wont-load',title:'One website won’t load? How to find the cause',
  searchTitle:'Why One Website Won’t Load',category:'TROUBLESHOOTING',art:'test',
  description:'Compare browsers, devices and networks to diagnose a single website that fails while the rest of the internet works.',
  tool:{href:'/help/',label:'Troubleshoot InternetSpeed Pulse if the test page fails'},
  related:['dns-server-not-responding','wifi-connected-no-internet','does-vpn-slow-internet','speed-test-evidence-for-provider'],
  sections:[
   ['Confirm the failure is truly isolated to one site',`When one important website refuses to open while everything else works normally, resist the urge to reset your router or reinstall network drivers. Start by opening two unrelated public sites to confirm general connectivity, then carefully verify the spelling of the target address and test the site’s root homepage separately from a deep bookmarked link.

Write down the exact browser error code. Different codes point to completely different layers: ERR_CONNECTION_TIMED_OUT suggests a firewall, routing drop, or unresponsive origin server; ERR_SSL_PROTOCOL_ERROR or a certificate warning points to HTTPS misconfiguration, a wrong device clock, or network interception; HTTP 403 or 429 indicates an access block or rate limit from the site’s security firewall (CDN/WAF); and HTTP 500, 502, or 503 almost always means a problem on the website’s own servers.`],
   ['Rule out extensions, cached cookies, and browser state',`Browser extensions—especially ad blockers, script blockers, privacy shields, and coupon add-ons—frequently break login buttons, payment forms, or entire single-page web apps. Open the exact same URL inside a fresh Private or Incognito window (where most extensions are disabled and stored cookies are excluded), or try a second installed browser on the same device.

If the website loads normally in the private window or alternate browser, your internet connection is completely fine. Clear cached data and cookies specifically for that single domain (avoid wiping your entire browser history unnecessarily), then disable extensions one at a time until you identify which add-on conflicts with the page. Remember that clearing cookies will sign you out of that site.`],
   ['Compare a second device and a separate network (cellular vs. Wi-Fi)',`If the page fails in every browser on your computer, test the exact URL on a second device connected to the same home Wi-Fi network. Next, turn off Wi-Fi on a smartphone and open the same URL over mobile cellular data (if your data plan permits).

This two-step test splits the cause cleanly into three outcomes:
1. Fails on home Wi-Fi AND fails on cellular data: the website itself is likely experiencing an outage, maintenance, or a regional CDN fault. Check the service’s official status page or social updates.
2. Works on cellular data, fails on ALL home Wi-Fi devices: your home public IP address may be rate-limited by the site’s firewall, your ISP’s DNS or routing path to that host has a fault, or a router/ISP parental filter is blocking the domain.
3. Fails ONLY on one computer while another device on the same Wi-Fi succeeds: inspect local security software, a browser VPN extension, a local hosts file entry, or an outdated system clock on that computer.`],
   ['Check VPNs, IPv6 mismatches, and firewall rate limits',`Many banking portals, streaming platforms, retail checkouts, and government websites actively block shared VPN exit IP addresses with HTTP 403 Forbidden or endless CAPTCHA loops. If you use a VPN on your device or router, compare once with the VPN paused where your personal network policy allows, then re-enable it afterward.

On rare occasions, a site publishes a broken IPv6 AAAA record while its IPv4 server works fine, causing IPv6-enabled home connections to time out while IPv4-only cellular networks connect instantly. Running nslookup example.com and checking whether both IPv4 and IPv6 addresses respond helps document that pattern for technical support.`],
   ['Check device date/time and security warnings safely',`If your browser shows a full-screen red or warning page about an invalid SSL/TLS certificate (such as NET::ERR_CERT_DATE_INVALID), never blindly click through on a login or payment page. First check that your computer’s date, time, and time zone are set automatically—an inaccurate system clock invalidates every valid HTTPS certificate on the web. If your clock is accurate, the website’s certificate may have expired or a guest Wi-Fi captive portal may be intercepting the request.`],
   ['Illustrative example',`In an illustrative troubleshooting case, an online checkout page fails with HTTP 403 Forbidden on a desktop browser over home Wi-Fi, while news and video sites load normally. Opening the same URL in a private window still fails, and a second laptop on the home Wi-Fi also receives 403, yet a smartphone on cellular data loads the checkout immediately. Checking active settings reveals a router-level VPN tunnel routing through a flagged data-center IP. Excluding the retail domain or pausing the VPN on that personal network restores access immediately.`],
   ['Can a speed test tell whether a specific website is down?',`No. An internet speed test only verifies throughput and latency to its own measurement servers. You can record 500 Mbps download and 10 ms ping on a speed test while a specific website is down, blocking your IP, or unreachable over one routing hop. When reporting a broken website to its support team, include the exact URL, timestamp with time zone, browser error code, and whether it worked over cellular data—and always strip session cookies, login tokens, and payment info before sending screenshots.`],
  ],
 },

 {
  slug:'wifi-connected-no-internet',title:'Wi-Fi connected but no internet? What to check',
  searchTitle:'Wi-Fi Connected but No Internet?',category:'TROUBLESHOOTING',art:'wifi',
  description:'Check whether a connected Wi-Fi device is behind a sign-in page, has an address problem, or has lost access beyond the router.',
  tool:{href:'/help/',label:'Get help if your speed test cannot start'},
  related:['one-website-wont-load','internet-keeps-disconnecting','why-is-my-wifi-so-slow','dns-server-not-responding'],
  sections:[
   ['Why Wi-Fi can show full bars while nothing loads',`Seeing "Connected, no internet" on Windows, macOS, Android, or iOS confuses many users because the Wi-Fi signal icon looks full. Those bars only measure the local radio link between your device and the wireless router inside your building—they do not confirm that your router has an active uplink to your internet service provider (ISP), that your device received a valid IP address, or that DNS lookups are working.

Treating local Wi-Fi association separately from upstream internet access lets you pinpoint the exact break in under five minutes instead of repeatedly turning Wi-Fi off and on.`],
   ['Verify whether traffic is actually blocked or just the OS probe',`Operating systems display "No internet" when a background connectivity check (such as Microsoft NCSI or Apple Captive Portal Assistant) fails to reach a small check URL. Occasionally that check fails behind a strict firewall or VPN even while normal websites work fine.

Open two unrelated public websites in a browser first. If pages load normally despite the taskbar warning, your internet is working and only the OS probe is blocked. If every website and app fails, continue to the checks below.`],
   ['Check for a guest Wi-Fi sign-in (captive portal) page',`Hotels, airports, cafés, trains, and hospital guest networks intentionally connect your device to Wi-Fi while blocking internet access until you accept terms or enter a room code. Verify the exact official Wi-Fi network name with the venue first so you do not join a lookalike hotspot.

If the login screen does not pop up automatically, open a browser and visit a plain HTTP test page or the venue’s login page, and check that any VPN or custom private DNS is temporarily paused (VPNs and encrypted DNS commonly prevent captive portals from intercepting your request). Disconnect immediately if a guest portal demands ignoring an HTTPS certificate warning on a sensitive site.`],
   ['Compare a second device and inspect modem/ONT lights',`Test two websites on a second device joined to the same Wi-Fi network—and on a smartphone, temporarily turn off mobile cellular data so the phone does not silently fall back to 4G/5G and hide the Wi-Fi outage.

If BOTH devices fail on Wi-Fi, test a wired Ethernet device if available and look at the physical status lights on your modem or fiber ONT (Optical Network Terminal):
- A flashing red/amber WAN, LOS (Loss of Signal), or Internet light indicates a broken upstream signal between your home and your ISP. Check your provider’s outage map over cellular data before factory-resetting equipment.
- A solid online modem light paired with a separate router showing a disconnected WAN port points to a loose Ethernet patch cable between the modem and router, or a stalled DHCP lease on the router.`],
   ['Inspect IP address, Default Gateway, and DNS on the affected device',`If only ONE device shows "Connected, no internet" while other devices on the same Wi-Fi browse normally, the problem is inside that device’s network configuration. On Windows, open Command Prompt and run ipconfig /all; on macOS, inspect System Settings → Network → Wi-Fi → Details.

Look for three concrete clues:
1. 169.254.x.x IPv4 address (APIPA) with a blank Default Gateway: your device failed to get a DHCP IP lease from the router. Reconnect to the Wi-Fi network, verify the adapter is set to "Obtain an IP address automatically," or run ipconfig /release followed by ipconfig /renew.
2. Valid private IP (such as 192.168.1.45) and Default Gateway, but ping to the gateway fails: the Wi-Fi driver, local firewall, or wireless association is hung. Forget and rejoin the network or update the Wi-Fi adapter driver from the official vendor.
3. Gateway replies to ping, but nslookup example.com times out: your device can reach the router, so investigate DNS settings or a stuck VPN kill-switch.`],
   ['Restart in the right order—without factory resetting',`If all devices lost upstream access and your ISP reports no area outage, perform a clean sequential power cycle rather than pressing the pinhole reset button (which erases your Wi-Fi name and ISP credentials). Unplug the modem/ONT and separate router for 60 seconds. Plug the modem/ONT back in first and wait 2 to 3 minutes until its online/WAN indicator turns steady. Only then plug the router back in and wait another 2 minutes before testing.`],
   ['Illustrative example',`In an illustrative home scenario, a laptop displays "Connected, no internet" while a tablet on the same Wi-Fi loads news pages smoothly. Running ipconfig on the laptop shows an IPv4 address of 169.254.88.14 and no Default Gateway, whereas the working tablet shows 192.168.1.24. Checking adapter settings reveals a leftover static IP from an office test lab. Switching the laptop back to automatic DHCP immediately restores a 192.168.1.x lease and full internet access.`],
   ['When should you run a speed test afterward?',`Wait until ordinary pages load reliably before running a throughput test. If internet access cuts out and returns repeatedly throughout the day, log the exact timestamps, affected devices, and modem light colors—those outage logs are far more useful to your ISP than a single fast speed test captured after service recovers.`],
  ],
 },

 {
  slug:'internet-slow-at-night',title:'Why is my internet slow at night?',
  searchTitle:'Why Is My Internet Slow at Night?',category:'TROUBLESHOOTING',art:'test',
  description:'Compare daytime and evening speeds to narrow down household traffic, Wi-Fi problems and wider connection slowdowns.',
  tool:{href:'/',label:'Run a controlled speed test'},
  related:['how-to-test-internet-speed','speed-test-evidence-for-provider','why-is-my-wifi-so-slow','bufferbloat-explained-and-how-to-fix-it'],
  sections:[
   ['Why evening slowdowns happen between 7 PM and 11 PM',`Residential internet demand peaks every evening when households return home to stream 4K video, download console updates, join video calls, and back up phones. A connection that feels effortless at 10 AM can suddenly feel sluggish or stutter at 8:30 PM.

Evening slowdowns usually stem from one of four distinct causes: competing traffic inside your own home, neighboring apartment Wi-Fi congestion on shared radio channels, shared-node congestion on cable or 5G fixed-wireless networks, or busy peering routes between your ISP and a specific video/gaming provider. Controlled daytime-versus-evening testing lets you separate your own home network from your ISP before calling support.`],
   ['Step 1: Collect matching daytime and evening wired baselines',`To generate evidence you can trust, test with the exact same laptop, the exact same Ethernet cable plugged straight into your router (with Wi-Fi switched off on that laptop), the exact same test server, and the same Single or Multi mode during two clear time windows:
- Off-peak baseline: mid-morning or early afternoon (for example, 10 AM to 2 PM).
- Peak window: the exact evening hour when streaming or browsing slows down (for example, 8 PM to 10 PM).

Record download Mbps, upload Mbps, idle latency, loaded latency, date, and time zone across at least two separate days. One slow evening reading can reflect temporary maintenance; a repeatable 60% drop at 8:30 PM on three consecutive nights demonstrates a pattern.`],
   ['Step 2: Rule out hidden evening traffic inside your own home',`Before blaming neighborhood congestion, check what runs automatically on your own devices in the evening. Smartphones commonly trigger cloud photo backups the moment they plug into bedside chargers on Wi-Fi, game consoles download 40 GB patches automatically, and smart security cameras continuously stream upload clips.

Look at your router’s active client traffic monitor during an evening slowdown, or pause known cloud syncs and streaming devices once and immediately retest. If upload latency drops from 180 ms back down to 20 ms as soon as one phone backup pauses, you have an upload queue (bufferbloat) bottleneck inside your home rather than an ISP node outage.`],
   ['Step 3: Separate neighbor Wi-Fi congestion from ISP congestion',`In apartments, condos, and dense townhouses, dozens of neighboring routers turn active at the same evening hours on overlapping 2.4 GHz and 5 GHz channels. Because Wi-Fi is a shared medium where nearby radios take turns transmitting, airtime contention spikes at night even when your wired broadband line is running at full speed.

Compare your wired Ethernet evening test against a Wi-Fi test in your usual room at the same hour. If Ethernet delivers 300 Mbps at 9 PM while Wi-Fi drops to 25 Mbps with jitter spikes, switching stationary devices to Ethernet, moving devices onto cleaner 5 GHz/6 GHz channels, or optimizing router placement will fix the slowdown without changing ISPs.`],
   ['Step 4: Distinguish ISP-wide congestion from one congested destination',`If your wired Ethernet test slows dramatically at night with all other home traffic paused, run a separate test to a second measurement server (for example, comparing Cloudflare Edge against our first-party endpoint or another independent speed test). Also note whether only one service (such as a specific streaming app or overseas game server) slows down while general downloads remain fast.

If EVERY wired test destination drops sharply at peak hours—especially on coaxial DOCSIS cable or 5G home internet—neighborhood node oversubscription is a strong candidate. Check your ISP’s broadband facts label or contract for typical peak-hour speeds rather than only headline "up to" speeds.`],
   ['Illustrative example',`In an illustrative multi-day log, a cable household on a 300/20 Mbps plan measures 285 Mbps down, 19 Mbps up, and 15 ms idle latency on wired Ethernet at 11 AM. At 9 PM on three separate weeknights with all household devices paused, the exact same wired laptop measures 62 to 78 Mbps down and 54 ms idle latency across two independent test servers. That clean, repeatable off-peak versus peak log gives ISP technical support concrete dates, times, and wired measurements to investigate neighborhood node saturation.`],
   ['Will upgrading to a faster plan fix evening slowdowns?',`Upgrading helps if your household’s own simultaneous streams, downloads, and uploads are filling your current plan tier at night. However, if a quiet single wired laptop already drops far below your current plan rate every evening due to local cable/5G tower congestion, paying more for a higher speed tier on the same congested node often fails to solve the peak-hour bottleneck. Share your timed wired log with your provider first, or compare whether fiber broadband is available at your address.`],
  ],
 },

 {
  slug:'internet-keeps-disconnecting',title:'Internet keeps disconnecting? Find where the drop starts',
  searchTitle:'Internet Keeps Disconnecting? What to Check',category:'TROUBLESHOOTING',art:'wifi',
  description:'Compare devices, Wi-Fi and Ethernet during an outage and keep a short record of recurring drops.',
  tool:{href:'/help/',label:'Get help with interrupted speed tests'},
  related:['ethernet-vs-wifi','router-placement-guide','speed-test-evidence-for-provider','wifi-connected-no-internet'],
  sections:[
   ['Why intermittent dropouts are harder to fix than slow speeds',`An internet connection that drops for 30 seconds every hour breaks video meetings, disconnects online matches, and cancels large file uploads—yet by the time you run a speed test two minutes later, throughput may look completely normal. That is why fixing recurring disconnects depends on catching WHERE the break happens during an actual drop rather than looking at a single healthy speed score afterward.

Every disconnect falls into one of three zones: a single client device, your local Wi-Fi/router network, or the physical modem/line between your home and your ISP.`],
   ['Step 1: Compare a second device and a wired connection during a drop',`The instant a dropout starts, try opening two unrelated websites on a second device on the same network (turn off cellular data on a phone so it does not quietly mask the failure). If only one laptop or phone loses access while other Wi-Fi devices stay online, focus on that device’s wireless driver, power-saving Wi-Fi sleep settings, or VPN client.

Whenever practical, keep one computer connected by Ethernet (with its Wi-Fi turned off) during your troubleshooting window. If Wi-Fi drops across phones and laptops while the wired Ethernet computer never loses a single packet, your ISP line is fine—the fault lies in your Wi-Fi access point, mesh backhaul, or wireless interference.`],
   ['Step 2: Ping your local router gateway vs. an external address',`Before the next disconnect happens, find your router’s local IP address (Default Gateway). On Windows, run ipconfig in Command Prompt (commonly 192.168.1.1 or 192.168.0.1); on macOS, check System Settings → Network.

During healthy service, verify your router responds to ping 192.168.1.1 (note that some routers block ICMP ping by policy, so confirm it replies when healthy first). During the next dropout, run two quick pings:
- Ping your router’s gateway IP (192.168.1.1): if this times out, your device lost its local connection to the router (bad Ethernet cable, crashing router, or Wi-Fi drop).
- Ping a stable external IP (such as 1.1.1.1): if your router answers cleanly in 1 to 3 ms while external pings time out, your local network is intact and the drop is occurring between the router, modem/ONT, and ISP.`],
   ['Step 3: Inspect physical cables, heat, and modem signal errors',`Physical hardware issues cause a surprising percentage of random home disconnects. Check these four concrete points:
1. Coaxial and fiber connectors: on cable internet, finger-tighten coaxial cables and remove unused old TV splitters between the wall outlet and the modem (each splitter weakens signal-to-noise ratio). On fiber, never bend the thin patch cord sharply.
2. Overheating routers and modems: equipment stuffed inside closed media cabinets or stacked directly on top of a warm modem frequently overheats and reboots silently under load. Give both devices open airflow.
3. Aging power adapters and loose wall sockets: a slightly failing power brick causes brief brownout reboots that look like line drops.
4. Modem event logs: many cable modems expose downstream power, signal-to-noise ratio (SNR), and T3/T4 timeout logs on their local status page (often 192.168.100.1). Repeated T3/T4 timeouts or uncorrectable codewords are classic signs of outdoor line damage or water ingress that only an ISP technician can repair.`],
   ['Step 4: Watch out for router firmware bugs and DFS Wi-Fi radar kicks',`If your Wi-Fi disappears briefly for 60 seconds while wired Ethernet stays connected, check whether your router is running outdated firmware or operating on a 5 GHz DFS (Dynamic Frequency Selection) channel near an airport or weather radar. When a router detects radar on a DFS channel, regulatory rules force it to vacate that channel immediately, disconnecting wireless clients while it switches frequencies. Testing a standard non-DFS 5 GHz channel (such as 36–48 or 149–161 where regionally permitted) can eliminate sudden wireless kicks.`],
   ['Illustrative example',`In an illustrative troubleshooting log, a remote worker’s Zoom calls freeze for 45 seconds every afternoon. Keeping a desktop plugged into Ethernet shows that Ethernet ALSO drops at the exact same timestamp, while pings to the router at 192.168.1.1 remain steady at 1 ms and the cable modem’s upstream light flashes. Checking the modem log reveals repeated T3 timeouts whenever afternoon temperatures peak. Sharing the 5-event timestamp log with the ISP prompts a line technician visit that replaces a corroded outdoor coaxial drop.`],
   ['Build a crisp outage timeline before calling ISP support',`Avoid factory-resetting your router repeatedly before gathering data. Keep a 4-column note covering: (1) exact date, time, and time zone of each drop, (2) duration, (3) whether wired Ethernet failed alongside Wi-Fi, and (4) exact modem/ONT indicator light behavior. Mark any interrupted speed test as incomplete. That concise evidence helps support technicians correlate your drops with their line-monitoring telemetry immediately.`],
  ],
 },

 {
  slug:'bufferbloat-explained-and-how-to-fix-it',
  title:'Bufferbloat explained: why loaded latency ruins calls and games',
  searchTitle:'Bufferbloat Explained: Fix Loaded Latency',
  category:'LATENCY & QOS',
  art:'wave',
  description:'Understand how oversized router queues spike latency during downloads and uploads, how to measure loaded latency, and how SQM fixes it.',
  tool:{href:'/ping-test/',label:'Run an idle vs. loaded latency test'},
  related:['ping-and-jitter-explained','video-call-internet-speed','gaming-ping-and-packet-loss-guide','download-vs-upload-speed'],
  sections:[
   ['What bufferbloat is (and why fast plans still suffer from it)',`Bufferbloat is excessive, unnecessary queueing delay caused when routers, modems, or ISP equipment store too many packets in oversized memory buffers whenever your internet link becomes busy. On an idle connection, your ping may sit at a crisp 14 ms—making everything appear fast—yet the moment one household device starts a cloud backup, uploads a video, or downloads a large game update, latency jumps from 14 ms to 250 ms or even 800 ms.

During that latency spike, Zoom and Teams voices break up, online games rubber-band, and simple web pages feel frozen even though your download counter shows hundreds of megabits per second. Buying a higher download speed tier rarely eliminates bufferbloat on asymmetric plans because a single cloud backup still saturates the narrower upload pipe and fills the exact same oversized buffer.`],
   ['How to read idle vs. loaded latency on a speed test',`Traditional speed tests only reported idle ping before transfers began, completely hiding bufferbloat. InternetSpeed Pulse measures three separate HTTP latency metrics during each run:
- Idle latency: your baseline responsiveness when no test payload is transferring.
- Download loaded latency: median response time while the download link is actively saturated.
- Upload loaded latency: median response time while the upload link is actively saturated.

Compare the increase (delta) between idle and loaded latency rather than looking at idle ping alone. As practical planning ranges (illustrative diagnostic thresholds, not an official standard):
- Increase under +20 ms: minimal queueing; real-time calls and games should remain steady under load.
- Increase of +20 to +60 ms: moderate queueing; noticeable primarily in competitive gaming or simultaneous busy uploads.
- Increase of +100 ms or more: severe bufferbloat; voice calls, live meetings, and interactive gaming will frequently stutter whenever heavy transfers run.`],
   ['Step 1: Verify bufferbloat on wired Ethernet first',`Before changing router settings, confirm that the loaded-latency spike is coming from your internet queue rather than weak Wi-Fi. Plug a laptop directly into your router via Ethernet, turn off Wi-Fi on that laptop, pause competing household transfers, and run two full tests on the same server.

If wired Ethernet shows a calm +10 ms increase under load while Wi-Fi in another room spikes by +150 ms, your primary bottleneck is wireless airtime contention or weak signal rather than WAN bufferbloat. If wired Ethernet ALSO jumps by +100 ms or more during download or upload, your modem or router queue is bloating under saturation.`],
   ['Step 2: Fix upload bufferbloat with Smart Queue Management (SQM)',`The cleanest permanent engineering fix for home bufferbloat is Smart Queue Management (SQM)—specifically modern active queue management algorithms such as CAKE (Common Applications Kept Enhanced) or fq_codel (Flow Queue Controlled Delay, standardized in IETF RFC 8290).

SQM works by setting a gentle traffic-shaping ceiling slightly below your true wired line rate—typically 85% to 95% of your consistent wired download and upload speeds. By taking control of the bottleneck inside your own router instead of letting an unmanaged ISP modem buffer fill up, SQM interleaves small real-time packets (voice, gaming, DNS, TCP ACKs) ahead of bulky background transfers so latency stays flat even during a full-speed backup.`],
   ['How to enable SQM or practical workarounds on standard routers',`Check your router’s administration menu for settings labeled SQM, Cake, fq_codel, Adaptive QoS, or Bandwidth Management (supported natively on OpenWrt, UniFi, Firewalla, ASUSWRT-Merlin, Eero "Optimize for Conferencing and Gaming," and IQrouter models):
1. Measure your consistent wired download and upload speeds with all other traffic paused.
2. Enter roughly 90% of those measured rates into your router’s SQM shaping fields (for example, 90 Mbps down and 18 Mbps up on a measured 100/20 Mbps line).
3. Retest idle and loaded latency—adjust downward by 5% increments if loaded latency still rises noticeably.

If your ISP-supplied router does not support SQM, you can still reduce everyday pain dramatically by capping upload rates inside heavy apps (such as Google Drive, OneDrive, iCloud, Dropbox, or Steam) to 50%–70% of your upload speed, and scheduling large backups outside work hours.`],
   ['Illustrative example',`In an illustrative remote-work scenario, a household on a 200 Mbps download / 15 Mbps upload cable plan measures 16 ms idle latency, 42 ms download loaded latency, and 385 ms upload loaded latency over Ethernet. Every time a laptop syncs video files to cloud storage, video meetings freeze. Enabling CAKE SQM on the router shaped to 180 Mbps down / 13.5 Mbps up lowers upload loaded latency to 24 ms—sacrificing just 1.5 Mbps of peak upload speed while keeping calls smooth even while uploads run continuously.`],
   ['Does SQM slow down gigabit fiber connections?',`Basic home router CPUs can struggle to software-shape traffic above 300 to 500 Mbps because SQM disables hardware NAT offloading on many consumer chips. If you have a symmetric 500 Mbps or 1 Gbps fiber connection, check your loaded latency first: many fiber links already stay low under normal use, or only need upload shaping. Never sacrifice 60% of a gigabit link blindly—measure loaded latency before and after every change.`],
  ],
 },

 {
  slug:'gaming-ping-and-packet-loss-guide',
  title:'Online gaming ping, jitter, and packet loss: practical diagnostic guide',
  searchTitle:'Gaming Ping, Jitter & Packet Loss Guide',
  category:'GAMING & LATENCY',
  art:'wave',
  description:'Separate high ping from jitter and packet loss, understand why game servers differ from speed tests, and stabilize your home path.',
  tool:{href:'/ping-test/',label:'Measure idle latency, jitter & loaded ping'},
  related:['bufferbloat-explained-and-how-to-fix-it','ping-and-jitter-explained','ethernet-vs-wifi','router-placement-guide'],
  sections:[
   ['Why 500 Mbps download cannot fix lag in online games',`Most multiplayer games consume surprisingly little bandwidth during active matches—often less than 1 to 3 Mbps total. High download speed helps you install a 90 GB patch quickly, yet once a match starts, responsiveness depends on three entirely different network properties:
- Ping (round-trip latency): how many milliseconds it takes a control input to reach the game server and return.
- Jitter: how widely that ping fluctuates from one moment to the next.
- Packet loss: the percentage of small game state packets dropped before reaching their destination, causing teleporting ("rubber-banding"), missed hit registration, or sudden disconnects.

A steady 45 ms ping with 2 ms jitter and 0% packet loss feels far smoother than a 22 ms ping that spikes randomly to 140 ms every five seconds.`],
   ['Why your browser speed test ping differs from in-game ping',`A browser speed test measures HTTP request latency to its nearby edge measurement endpoint (such as Cloudflare’s closest routing node). Your multiplayer game sends UDP packets to a dedicated game server located in a specific matchmaking region (for example, US-East, Frankfurt, Singapore, or Bahrain).

Physical distance over fiber sets a hard speed-of-light floor: roughly 10 ms per 1,000 kilometers of round-trip fiber path, plus router hops. If your browser test shows 12 ms while your game shows 95 ms, check which matchmaking region you selected inside the game before assuming your home internet is broken. Always turn on the game’s built-in network telemetry HUD alongside browser diagnostics.`],
   ['Step 1: Switch from Wi-Fi to wired Ethernet (or MoCA)',`Wireless networks operate as half-duplex shared radio channels: a router cannot transmit and receive on the same channel simultaneously, and neighboring Wi-Fi traffic, microwave ovens, Bluetooth interference, or concrete walls trigger rapid wireless retransmissions. Those split-second retransmissions appear directly in games as jitter spikes and micro-packet loss.

Running a direct Cat5e or Cat6 Ethernet cable from your router to your PC or console is the single highest-impact gaming upgrade available. If running Ethernet across floors is impossible, MoCA 2.5 adapters over existing coaxial TV cabling generally deliver far lower and more consistent latency than powerline adapters or multi-hop wireless repeaters.`],
   ['Step 2: Eliminate upload saturation and background updates',`Even on wired Ethernet, a single household phone uploading photos or a streaming PC pushing a 6 Mbps Twitch broadcast on a narrow 10 Mbps upload line can send gaming ping soaring through bufferbloat. Run a full latency test on InternetSpeed Pulse and compare idle latency against upload loaded latency.

If loaded latency jumps sharply, pause competing cloud syncs, set download bandwidth caps inside Steam/PlayStation/Xbox settings so patches do not consume 100% of your pipe, and enable Smart Queue Management (SQM) if your router supports it.`],
   ['Step 3: Check NAT type, UPnP, and DNS routing without breaking security',`Strict NAT on consoles or PCs does not normally raise ping directly, but it prevents peer-to-peer party voice chats and restricts which matchmaking lobbies you can join—sometimes forcing you onto farther game regions with higher latency.

Check your console’s network test screen:
- Open / Type 1 or Moderate / Type 2 NAT is standard behind a single home router.
- Strict / Type 3 NAT often points to Double NAT (two routers chained together—for instance, an ISP modem/router combo feeding a second Wi-Fi router without Bridge Mode) or Carrier-Grade NAT (CGNAT) from your ISP.
Avoid putting your PC or console in the router’s DMZ as a shortcut; fixing Double NAT properly or enabling standard UPnP on a patched router is safer and cleaner.`],
   ['Step 4: Isolate ISP peering issues from home hardware',`If you experience packet loss or high ping on wired Ethernet with all other home traffic paused, test two different multiplayer titles hosted in the same region. If only one game lags while every other game and browser latency test stays steady, the issue is likely peering congestion between your ISP and that specific publisher’s server farm.

If EVERY game and browser latency test drops packets over wired Ethernet, capture a multi-run log of idle/loaded latency plus modem error counts so your ISP can check for line noise or failing upstream equipment.`],
   ['Illustrative example',`In an illustrative diagnostic case, a console gamer sees ping oscillate between 35 ms and 190 ms with 3% packet loss over upstairs 5 GHz Wi-Fi. Moving to a temporary wired test drops in-game ping to a flat 32–36 ms with 0% packet loss, while a browser loaded-latency test confirms upload latency stays under 28 ms when household backups are capped. Installing a permanent Ethernet run or MoCA 2.5 link resolves the lag permanently without upgrading the broadband speed tier.`],
   ['Do "gaming VPNs" or "ping boosters" actually lower ping?',`No software can beat the speed of light. A routing VPN can only lower ping in the specific scenario where your ISP currently takes a severely roundabout peering path to a distant game server and the VPN provider has a much more direct private route. On well-peered local connections, adding a VPN tunnel usually adds 5 to 20 ms of encryption and detour overhead. Always benchmark three matches with and without the VPN before paying for a subscription.`],
  ],
 },

 {
  slug:'fiber-vs-cable-vs-5g-home-internet',
  title:'Fiber vs. cable vs. 5G home internet: real speed, upload, and latency compared',
  searchTitle:'Fiber vs Cable vs 5G Home Internet',
  category:'BUYING SMARTER',
  art:'home',
  description:'Compare how FTTH fiber, DOCSIS coaxial cable, and 5G fixed wireless differ on upload speed, peak-hour consistency, and latency.',
  tool:{href:'/tools/',label:'Estimate your household speed budget'},
  related:['how-much-internet-speed-do-i-need','download-vs-upload-speed','internet-slow-at-night','bufferbloat-explained-and-how-to-fix-it'],
  sections:[
   ['Why connection technology matters more than the headline Mbps number',`Two broadband plans advertised at "300 Mbps" can deliver completely different daily experiences depending on whether the signal arrives over fiber optics, coaxial cable, or 5G cellular towers. Headline marketing banners emphasize peak download speed under ideal conditions, while everyday reliability depends just as heavily on upload capacity, latency under load, and how badly performance dips at 8 PM.

Understanding the engineering tradeoffs of Fiber (FTTH), Cable (DOCSIS), and 5G Fixed Wireless Access (FWA) helps you compare local offers based on how your household actually uses the internet.`],
   ['Fiber-to-the-Home (FTTH): symmetrical speed and lowest latency',`True fiber internet runs glass optical fibers all the way into your building’s Optical Network Terminal (ONT). Because light pulses travel cleanly over glass with minimal electrical interference and wide optical spectrum, fiber typically delivers:
- Symmetrical speeds: upload speed matches download speed (for example, 300/300 Mbps or 1,000/1,000 Mbps).
- Lowest baseline latency: commonly 2 to 12 ms to nearby edge nodes, with minimal jitter.
- Strong peak-hour consistency: optical split ratios and modern PON standards hold up well during busy evenings.

Fiber is generally the top technical choice for households with multiple remote workers, frequent video calls, cloud backups, creators uploading large videos, or competitive gamers. Watch out for marketing labels like "fiber-powered" hybrid networks that still use coaxial cable for the final stretch into your home.`],
   ['Coaxial Cable (DOCSIS 3.1 / 4.0): high download, narrower upload',`Cable internet delivers broadband over shared neighborhood coaxial television infrastructure. Modern DOCSIS 3.1 cable easily delivers 300 Mbps to 1,200 Mbps download speeds across huge coverage footprints, making it widely available where fiber has not been laid yet.

Its classic weaknesses are asymmetric upload speeds (commonly 10 to 40 Mbps upload even on 500+ Mbps download plans, though mid-split and DOCSIS 4.0 upgrades are gradually raising uploads in select cities) and shared neighborhood node contention during evening peak hours. Typical idle latency sits around 12 to 28 ms—completely fine for streaming and casual gaming—provided upload bufferbloat is managed during busy household uploads.`],
   ['5G Home Internet (Fixed Wireless): fast setup, variable tower conditions',`5G Fixed Wireless Access uses a plug-in cellular gateway placed near a window to pull broadband from a nearby mobile tower—no street trenching or technician wiring required. In areas with strong mid-band (C-band) or mmWave 5G coverage, speeds can reach 100 to 400+ Mbps at competitive flat monthly pricing.

However, because cellular spectrum is shared dynamically with every mobile phone connected to that tower (and home internet traffic is often deprioritized behind mobile phone subscribers during busy hours), 5G home internet experiences wider swings in download speed, upload speed (often 10 to 50 Mbps), and latency/jitter (typically 25 to 60 ms idle, higher under load). Signal quality also depends heavily on window orientation, foil-backed insulation, weather, and tower distance.`],
   ['Side-by-side planning comparison',`Use these illustrative typical ranges (actual performance varies by provider, infrastructure generation, and address) when reading local Broadband Facts labels:\n\n| Feature | Fiber (FTTH) | Cable (DOCSIS) | 5G Home Internet |\n| --- | --- | --- | --- |\n| Typical download | 300–2,000 Mbps | 100–1,200 Mbps | 50–400 Mbps |\n| Typical upload | Symmetrical (300–2,000 Mbps) | 10–40 Mbps (higher on mid-split) | 10–50 Mbps |\n| Typical idle latency | 2–12 ms | 12–28 ms | 25–60 ms |\n| Evening consistency | High | Moderate to high | Variable by tower load |\n| Data caps | Usually unlimited | Often 1–1.25 TB or unlimited | Usually unlimited (may deprioritize) |`],
   ['Illustrative household decision example',`Consider an illustrative household of three people working remotely with daily video calls, cloud backups, and evening 4K streaming comparing a 300/300 Mbps fiber plan against a 500/20 Mbps cable plan at the same price. Even though the cable plan advertises 200 Mbps higher download, the fiber plan provides 15× more upload capacity—preventing video call stalls during large backups—along with lower latency. Conversely, for a single renter in a building without fiber who primarily streams video and wants zero installation fees, a 5G home internet trial tested over seven evenings can be a practical value.`],
   ['How to test any new service during the trial window',`Whenever you switch providers, take advantage of the initial return or trial window. Run wired Ethernet tests (and in-room Wi-Fi tests) during both off-peak mornings and peak evenings (8 PM to 10 PM) across at least three days, checking download, upload, idle latency, and loaded latency. Keep your exported CSV log so you can judge real performance rather than marketing promises.`],
  ],
 },

 {
  slug:'mesh-wifi-vs-wifi-extender-guide',
  title:'Mesh Wi-Fi vs. Wi-Fi extender vs. wired access point: which fixes dead zones?',
  searchTitle:'Mesh Wi-Fi vs Extender vs Wired AP',
  category:'WI-FI',
  art:'wifi',
  description:'Compare how range extenders, dual-band and tri-band mesh systems, and wired access points affect throughput, roaming, and latency.',
  tool:{href:'/wifi-speed-test/',label:'Compare Wi-Fi speed room by room'},
  related:['router-placement-guide','why-is-my-wifi-so-slow','wifi-bands-24-5-6-ghz','ethernet-vs-wifi'],
  sections:[
   ['Why a single router cannot cover every floor plan',`Wi-Fi radio waves lose energy rapidly when passing through concrete, brick, stucco wire mesh, tile bathrooms, mirrors, and floor joists. Even an expensive flagship router cannot legally transmit beyond regional power limits, and your smartphone or laptop also has a tiny low-power transmitter that must talk back to the router.

When a room shows weak signal or drops video calls, homeowners usually choose between three upgrades: a plug-in Wi-Fi range extender, a multi-node mesh Wi-Fi kit, or a wired access point (AP). Picking the wrong one can actually cut throughput in half or add frustrating roaming dropouts.`],
   ['Plug-in Wi-Fi range extenders: why cheap repeaters often disappoint',`A basic single-radio Wi-Fi extender receives packets from your main router on one wireless channel and then rebroadcasts those exact same packets on the same radio band to your device. Because Wi-Fi is half-duplex, repeating over the same radio immediately cuts maximum available wireless throughput roughly in half and increases latency.

Extenders also frequently broadcast a separate network name (such as HomeWiFi_EXT), forcing phones and laptops to cling stubbornly to the distant weak router until the connection drops completely before switching. A simple extender only makes sense for low-demand devices (like a garage door opener or smart thermostat) when budget is tight and speed does not matter.`],
   ['Mesh Wi-Fi (dual-band vs. tri-band wireless backhaul)',`A mesh Wi-Fi system replaces your main router with a coordinated set of nodes sharing a single unified network name and modern roaming standards (802.11k/v/r) that guide phones and laptops smoothly toward the strongest nearby node as you walk through the house.

Pay close attention to backhaul architecture before buying a mesh kit:
- Dual-band wireless mesh: shares the 5 GHz band between your devices and the inter-node backhaul link. Convenient and cleaner than a plug-in repeater, though throughput drops across wireless hops on busy multi-device networks.
- Tri-band wireless mesh (Wi-Fi 6/6E/7): dedicates a separate high-speed radio band (such as a second 5 GHz or 6 GHz channel) for node-to-node backhaul, preserving significantly higher throughput and lower jitter in distant rooms.`],
   ['Wired access points and Ethernet backhaul: the gold standard',`If your home already has Ethernet wall jacks—or you can link a second mesh node to the main router via an Ethernet cable or MoCA 2.5 coaxial bridge—wired backhaul eliminates the wireless hop completely. Every access point or mesh node receives full gigabit wired capacity straight from the main router, delivers full Wi-Fi speed locally in each room, and keeps latency steady for gaming and video meetings.

Even an affordable dual-band mesh kit performs dramatically better with wired Ethernet backhaul than an expensive tri-band kit placed poorly over wireless backhaul.`],
   ['Placement rules that prevent "amplifying a dead zone"',`The #1 mistake people make with both extenders and wireless mesh nodes is plugging the second node directly inside the dead-zone bedroom. If the satellite node itself only receives a weak 15 Mbps signal from the main router, it can only rebroadcast a weak, jittery 15 Mbps signal to your devices—even though your phone right next to the node now shows full bars.

Instead, place any wireless mesh node roughly halfway between the main router and the problem room, elevated on a shelf with clear sightlines where a speed test still measures strong throughput. Test room-by-room before and after moving the node so you verify an actual throughput and latency gain.`],
   ['Illustrative room-by-room comparison',`Consider an illustrative two-story home on a 300 Mbps plan where the main router sits downstairs and an upstairs office gets 22 Mbps with choppy calls. Plugging a basic dual-band repeater inside the upstairs office raises Wi-Fi bars to full, yet speeds remain stuck around 18 to 25 Mbps with higher jitter because the repeater itself sits in the weak zone. Moving a tri-band mesh node into the upstairs hallway above the stairwell raises office speeds to ~145 Mbps; linking that exact same upstairs node via Ethernet backhaul delivers ~270 Mbps with flat latency.`],
   ['How to choose quickly for your home',`- Small apartment (< 1,200 sq ft) with central router location: optimize router height, open placement, and 5 GHz band first before buying extra hardware.
- Multi-story home without Ethernet wiring: choose a tri-band Wi-Fi 6/6E mesh kit and place satellite nodes halfway toward weak rooms.
- Home with Ethernet ports or coaxial MoCA lines: connect mesh nodes or ceiling/wall access points over wired backhaul for maximum speed and rock-solid gaming/call latency.`],
  ],
 },
];
