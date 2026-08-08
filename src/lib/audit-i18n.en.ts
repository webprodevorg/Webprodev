// v3.23 — The same 64 X-ray cards in English.
// Measured data untouched ({var}); only the words change.
import type { HallazgosPack } from "./audit-i18n";

export const HALLAZGOS_EN: HallazgosPack = {
  dom_caduca_roja: {
    titulo: "Your domain expires in {dias} days",
    detalle: "According to the public record, the domain stops being yours on {fecha} unless it is renewed.",
    queSignifica: "It's the breakdown that never warns you: if the domain lapses, the website and the email go dark overnight. Renewing takes five minutes — but you have to know.",
  },
  dom_caduca_aviso: {
    titulo: "Your domain expires soon: {fecha}",
    queSignifica: "Time to renew it in the coming months — don't let a lapse catch you. An expired domain takes the website and email down in one blow.",
  },
  dom_joven: {
    titulo: "Very young domain: {meses} months old",
    detalle: "Registered on {fecha}, according to the public record.",
    queSignifica: "Not a fault, just youth: Google builds trust over months. Meanwhile, the Google Business profile and reviews count double.",
  },
  dom_ok: {
    titulo: "Domain with a track record: registered since {fecha}",
    detalle: "Via {registrador} · expires {caducidad}.",
    queSignifica: "A domain with years behind it adds quiet trust — with Google and with anyone reading the address bar.",
  },
  desc_error: {
    titulo: "Your website answers with error {status}",
    detalle: "The given address ends in an HTTP {status}{extra}.",
    queSignifica: "To a customer, your website is closed. Not ugly: closed. That costs you customers every single day.",
  },
  desc_saltos: {
    titulo: "Your address takes {n} hops before it loads",
    queSignifica: "Every hop is tenths of a second given away and confusion for the customer. Your website should answer directly.",
  },
  ttfb_fallo: {
    titulo: "The server takes {ms} ms just to start responding",
    detalle: "Median of {n} measurements from Barcelona ({muestras} ms), mobile. Healthy is under 600 ms.",
    queSignifica: "Before showing anything, your website already keeps people waiting. People who wait, leave — especially on mobile data.",
  },
  ttfb_aviso: {
    titulo: "Your server takes {ms} ms to respond",
    detalle: "Median of {n} measurements from Barcelona ({muestras} ms). Acceptable, but improvable: under 600 ms is recommended.",
    queSignifica: "It scares no one away, but it doesn't help either: every tenth counts when the customer is comparing.",
  },
  ttfb_ok: {
    titulo: "Fast server response ({ms} ms)",
    detalle: "Median of {n} measurements from Barcelona: {muestras} ms.",
    queSignifica: "The server answers before the customer blinks. Good.",
  },
  noindex: {
    titulo: "Your website tells Google NOT to show it",
    detalle: "The robots tag says \"{robots}\" — almost always a leftover from when the site was built.",
    queSignifica: "It's the most serious flaw a website can have: you exist, but you've asked not to appear in search. Urgent fix.",
  },
  sin_title: {
    titulo: "Your page has no title",
    queSignifica: "The title is your sign on Google. Without it, Google improvises — and improvises badly.",
  },
  title_largo: {
    titulo: "The title is {n} characters long (ideal: 15–65)",
    queSignifica: "Google will cut it in half and your message gets crippled.",
  },
  title_corto: {
    titulo: "The title is {n} characters long (ideal: 15–65)",
    queSignifica: "You're wasting space to say what you do and where you are.",
  },
  title_ok: {
    titulo: "Correct title",
    queSignifica: "Your sign on Google is properly placed.",
  },
  sin_desc: {
    titulo: "No description for Google",
    queSignifica: "It's the grey text under your name in search. Without it, Google fills it with anything — sometimes with the worst of the page.",
  },
  desc_len: {
    titulo: "The description is {n} characters long (ideal: 70–170)",
    queSignifica: "It's your shop window on Google: worth using it fully and making it sell.",
  },
  desc_ok: {
    titulo: "Correct description",
    queSignifica: "The text that introduces you on Google is well worked.",
  },
  sin_h1: {
    titulo: "The page has no main headline (neither declared nor a clear candidate)",
    queSignifica: "Neither Google nor the customer walking in knows what the page is about at first sight. Like a shop window with no sign.",
  },
  h1_suave: {
    titulo: "The homepage headline isn't declared as an H1",
    detalle: "There's no H1 tag in the code; the visible headline looks like «{cand}».",
    queSignifica: "There IS a sign for the eyes, but for Google and screen readers it doesn't exist: eyes see it, machines don't. Fixed by marking it properly — a matter of minutes.",
  },
  multi_h1: {
    titulo: "There are {n} H1 headlines and there should be one",
    queSignifica: "With several signs at once, Google doesn't know which one matters and dilutes your message.",
  },
  h1_ok: {
    titulo: "One clear main headline",
    queSignifica: "You can tell what the page is about at a glance. That's the way.",
  },
  lang_ok: {
    titulo: "Declared language ({lang})",
    queSignifica: "Google knows which language you speak and who to show you to.",
  },
  lang_no: {
    titulo: "Page language not declared",
    queSignifica: "Google may show your website to people searching in another language. Small, but easy to fix.",
  },
  sin_viewport: {
    titulo: "The page is not ready for mobile (no viewport)",
    queSignifica: "Most of your customers will see you from a phone and the page will come out tiny. The kind of flaw that closes the door.",
  },
  imgs_alt: {
    titulo: "Only {alt} of {n} images have alt text",
    queSignifica: "Photos of your work won't help you get found if nobody tells Google what they show. And people with screen readers are left out.",
  },
  pocas_palabras: {
    titulo: "Very little text on the homepage (~{n} useful words)",
    queSignifica: "With so little to read, Google has nothing to know when to recommend you. Fewer pretty photos, more saying what you do.",
  },
  robots_ok: {
    titulo: "robots.txt present",
    queSignifica: "Search engines have clear instructions to read you.",
  },
  robots_bloquea: {
    titulo: "Your robots.txt blocks the WHOLE site from search engines",
    queSignifica: "Same serious flaw as noindex: your website forbids Google from reading it. Urgent fix.",
  },
  sin_robots: {
    titulo: "There is no robots.txt",
    queSignifica: "Search engines get in anyway, but with no map of the house. Easy to fix and it looks professional.",
  },
  sitemap_ok: {
    titulo: "sitemap.xml present",
    queSignifica: "Google knows all your pages and won't miss any.",
  },
  sin_sitemap: {
    titulo: "There is no sitemap.xml",
    queSignifica: "Google finds you anyway, but later — and possibly missing pages. Ten minutes to fix.",
  },
  sin_favicon: {
    titulo: "No icon (favicon)",
    detalle: "Neither /favicon.ico nor <link rel=\"icon\"> in the code.",
    queSignifica: "In the browser tab and in Google results you show up without your brand. A detail that reads as carelessness.",
  },
  git_exp: {
    titulo: "Your website's internal code is public (.git exposed)",
    detalle: "{url} answers openly",
    queSignifica: "Anyone can download your website's complete code — passwords included if someone left them inside. It's a real security flaw, not a scare.",
  },
  wpjson: {
    titulo: "WordPress exposes its public API (/wp-json/)",
    queSignifica: "It's WordPress's standard behaviour, not a hack — but it gives away information (users, content) that makes targeted attacks easier. It can be limited.",
  },
  negocio_ok: {
    titulo: "Business structured data ({tipos})",
    queSignifica: "Google and AIs know what you are, where you are and what you do, without eyeballing it. This is what makes an AI able to recommend you.",
  },
  negocio_aviso: {
    titulo: "You have structured data, but not business data ({tipos})",
    queSignifica: "You tell machines things about your site, but not the essentials: what you are, where you are, when you open. That's what an AI needs to recommend you.",
  },
  negocio_cero: {
    titulo: "Zero structured data: machines have to guess you",
    queSignifica: "Neither Google nor ChatGPT know for sure what you are or where you are. Every day more people ask an AI where to buy — and it can't name you with confidence.",
  },
  llms_ok: {
    titulo: "You have llms.txt (the \"read me\" for AIs)",
    queSignifica: "You're ahead of 95% of websites: AI assistants have direct instructions to understand you.",
  },
  sin_llms: {
    titulo: "No llms.txt",
    queSignifica: "AI assistants don't have your \"read me\": it's a new, free standard that tells them who you are and what matters on your site. Few have it yet — easy advantage.",
  },
  faq_ok: {
    titulo: "FAQs marked up for search engines and AIs",
    queSignifica: "Your answers can be quoted directly on Google and in AI answers.",
  },
  hreflang_ok: {
    titulo: "Languages properly tagged (hreflang)",
    queSignifica: "Google knows which version of your site to show each customer. Your languages don't trip over each other.",
  },
  tel_ok: {
    titulo: "Clickable phone",
    queSignifica: "A customer on their phone calls you with one tap. That's how it's done.",
  },
  tel_no: {
    titulo: "The phone number can't be tapped to call",
    detalle: "Checked the homepage and {n} inner pages; it appears in none.",
    queSignifica: "From a mobile, the customer has to memorise your number and type it in. Part of your calls die in that gesture. A five-minute fix that costs nothing.",
  },
  tel_sub: {
    titulo: "A clickable phone exists — just not on the homepage",
    detalle: "It's at: {paginas}. On the homepage it can't be tapped to call.",
    queSignifica: "Better hidden than missing — but the customer landing on your home who wants to call has to go hunting. Every page hop costs calls; the phone should be tappable everywhere.",
  },
  sin_vias: {
    titulo: "No way to write to you: no form, no WhatsApp, no clickable email",
    detalle: "Checked the homepage and {n} inner pages; none opens a door.",
    queSignifica: "The customer who doesn't want to call has no door. Every shy prospect is a customer lost in silence.",
  },
  vias_sub: {
    titulo: "Writing to you means leaving the homepage",
    detalle: "No form, WhatsApp or clickable email on the homepage; there is at: {paginas}.",
    queSignifica: "The door exists, but you have to know the way. A customer landing on the home who won't call should have a way in plain sight right there.",
  },
  chat_si: {
    titulo: "You also serve customers via chat ({motores})",
    queSignifica: "The night-time, hurried or call-shy visitor gets an instant conversation. And if the chat hands you the contact, that's one more channel working on its own.",
  },
  vias_wa: {
    titulo: "Contact channels (WhatsApp included)",
    queSignifica: "There's a door for those who call and for those who write.",
  },
  vias_contacto: {
    titulo: "Contact channels",
    queSignifica: "There's a door for those who call and for those who write.",
  },
  sin_wa: {
    titulo: "No direct WhatsApp",
    queSignifica: "WhatsApp is the natural channel of local business: the customer writes with no commitment, and you reply when you can. A link costs nothing.",
  },
  propone_ok: {
    titulo: "The website proposes something (appointment, quote, reviews…)",
    queSignifica: "It doesn't just inform: it pushes to the next step. This is what turns visits into customers.",
  },
  no_propone: {
    titulo: "The website proposes no next step",
    queSignifica: "It informs, but never asks for anything: no appointment, no quote, no call. A website that proposes nothing is like a shop assistant who looks at you and says nothing.",
  },
  direccion_ok: {
    titulo: "Visible address",
    queSignifica: "The customer knows where you are — and so does Google, which helps you show up on the map.",
  },
  sin_horario: {
    titulo: "No opening hours visible on the homepage",
    queSignifica: "\"Are they open now?\" is one of the most-searched questions for a local business. If it's not in plain sight, the customer asks your competition.",
  },
  sin_legal: {
    titulo: "No visible legal notice/privacy",
    queSignifica: "Besides being a legal obligation if you collect data, it's a trust signal. Its absence raises eyebrows with attentive customers.",
  },
  sin_https: {
    titulo: "Your website doesn't use HTTPS",
    queSignifica: "The browser marks it as \"not secure\" in front of your customers, and Google buries it. Today this isn't optional.",
  },
  cab_fallo: {
    titulo: "Incomplete security headers (missing: {lista})",
    queSignifica: "Your website works, but travels without a seatbelt: free server settings that make common attacks harder. Typical of websites without maintenance; a technician fixes it in an hour.",
  },
  cab_menor: {
    titulo: "Minor security details missing ({lista})",
    queSignifica: "Nothing urgent; they're the final touches of a well-protected website.",
  },
  cab_ok: {
    titulo: "Complete security headers",
    queSignifica: "The server travels with seatbelt and airbag. Exemplary.",
  },
  server_anuncia: {
    titulo: "Your server announces its technology ({tec})",
    queSignifica: "It's like posting your alarm model on the door: it opens nothing by itself, but makes the job easier for anyone looking for cracks.",
  },
  version_anuncia: {
    titulo: "The website announces its version (\"{version}\")",
    queSignifica: "If that version has a known hole, you've just told everyone. The real fix is keeping software up to date — and not advertising it.",
  },
  cert_caducado: {
    titulo: "The security certificate has EXPIRED!",
    detalle: "It expired on {caduca} ({emisor})",
    queSignifica: "Browsers are showing a giant security alarm to your customers RIGHT NOW. Practically nobody gets in: it's a closed door with a danger sign.",
  },
  cert_pronto: {
    titulo: "The certificate expires in {dias} days ({caduca})",
    queSignifica: "If it's not renewed, in three weeks your website will show a security alarm to everyone who visits. It sounds like an alarm because it is one.",
  },
  cert_ok: {
    titulo: "Certificate in order until {caduca}",
    queSignifica: "The browser padlock works and there's nothing to worry about.",
  },
  sin_mx: {
    titulo: "The domain declares no mail server (MX)",
    queSignifica: "Where do form emails land? If you use Gmail/Hotmail for business, make sure website messages don't get lost along the way.",
  },
  sin_spf: {
    titulo: "No SPF record",
    queSignifica: "Anyone can send emails impersonating your domain, and your own emails land in spam more easily. A 10-minute DNS fix.",
  },
  sin_dmarc: {
    titulo: "No DMARC",
    queSignifica: "Without DMARC, if someone spoofs your email to scam one of your customers, nothing stops them. And your quotes land in spam more often. The most forgotten email check in small business.",
  },
  correo_ok: {
    titulo: "Well-shielded email (MX + SPF + DMARC)",
    queSignifica: "Your emails arrive and nobody can impersonate you. Congratulations — this is rare to see.",
  },
  psi_fallo: {
    titulo: "Google measures your speed at {perf}/100 (mobile){extraDesk}",
    queSignifica: "For Google, your website is genuinely slow: the main content takes {lcp} to appear. On mobile data, many people won't wait that long.",
  },
  psi_aviso: {
    titulo: "Google measures your speed at {perf}/100 (mobile){extraDesk}",
    queSignifica: "Not a disaster, but you're leaving points (and impatient customers) on the table. Fast websites sell more: it's one of the most-measured facts on the internet.",
  },
  psi_ok: {
    titulo: "Exemplary speed: {perf}/100 according to Google{extraDesk}",
    queSignifica: "Your website loads the way it should. It's a commercial asset, not a technical detail.",
  },
  psi_seo: {
    titulo: "Google scores your technical SEO at {seo}/100",
    queSignifica: "According to Google's own tool, there's technical homework undone. Exactly what the X-ray details above.",
  },
  psi_cuota: {
    titulo: "Today we couldn't measure with Google's official gauge",
    detalle: "PageSpeed's free daily quota is exhausted right now. The rest of the report uses our own measurements.",
    queSignifica: "Not your fault: it's the limitation of Google's free service. Try again in a few hours and you'll get its official score too.",
  },
  kb_pesada: {
    titulo: "The homepage weighs {kb} KB of code alone",
    queSignifica: "A lot of code for one page: it usually comes from builders that load everything even if only two sentences are shown. You feel it on mobile.",
  },
  tel_js: {
    titulo: "The clickable phone number only appears once the browser runs the JavaScript",
    detalle: "It wasn't in the base code reading; opening the page in a real remote browser (the same view your customer gets), it is there.",
    queSignifica: "The customer will see it — but only once their phone finishes running all the code. On slow phones or bad coverage, that's waiting — and those who wait call someone else. Channels should arrive ready in the HTML.",
  },
  vias_js: {
    titulo: "Writing to you requires waiting for the JavaScript to load",
    detalle: "No form, no WhatsApp, no email in the base code; they do appear in the rendered version (remote browser, the same view as your customer).",
    queSignifica: "The door exists, but it's slow to open: every second of JS execution is people leaving before they see it. Whatever invites contact should arrive up front, not after hydration.",
  },
  js_vacio: {
    titulo: "Confirmed with a real browser too: no contact channel shows up",
    detalle: "The page was opened rendered in a remote browser (just as a customer sees it) and still no clickable phone, form, WhatsApp or email appeared.",
    queSignifica: "It's not a reading error: the door is in neither the base code nor what the JS paints afterwards. It has to be built.",
  },
  entrega_ok: {
    titulo: "The server delivers the site compressed ({via})",
    queSignifica: "The website travels folded as it should: same content, far fewer megabytes to download. Good.",
  },
  sin_compresion: {
    titulo: "The site travels uncompressed ({kb} KB raw)",
    detalle: "We asked for the compressed version (br/gzip, like any phone does) and the server answered raw.",
    queSignifica: "The same site could be several times smaller on the wire. It's a server setting — not design — that's usually free and noticeable on mobile data.",
  },
  cache_cero: {
    titulo: "No cache policy declared",
    detalle: "The server sends no Cache-Control header on the homepage.",
    queSignifica: "Nothing tells the phone what it can reuse from the previous visit: every visit downloads everything as if it were the first. A server fix — one well-placed line.",
  },
  variantes_fallo: {
    titulo: "Your website opens on {n} different addresses",
    detalle: "They answer without redirecting to a single official one: {lista}.",
    queSignifica: "To Google you're several sites splitting the credit — and to the customer, reflections of the same business. A well-built site answers at ONE address and the others point to it.",
  },
  rescate_variante: {
    titulo: "Your website doesn't open when typed as {origen}",
    detalle: "Measured just now: {origen} doesn't answer — the browser waits and ends in an error. The website exists and loads fine from {destino}; this entire scan was done from that address.",
    queSignifica: "Anyone typing the short form — or following an old link saved that way — will think your site is closed and leave without a word. It's fixed at the server and the domain: every variant (with and without www, over http and https) must always land on your official address.",
  },
  sociales_lista: {
    titulo: "Your social icons lead to your own profiles ({redes})",
    detalle: "Seen on the homepage: {lista}.",
    queSignifica: "Anyone tapping the icon lands on YOUR account, not the network's front page. That's half the battle; the other half is keeping the account alive.",
  },
  externa_rota: {
    titulo: "{n} links on your website point to sites that no longer answer",
    detalle: "Measured from the homepage (HTTP «not found», or no answer confirmed with a retry): {lista}.{nota}",
    queSignifica: "You placed that link and today it hits a wall sitting on someone else's website: whoever taps it doubts the whole thing. Reviewing your outbound links once a year is cheap maintenance.",
  },
  externos_ok: {
    titulo: "The links to other websites all answer ({n})",
    queSignifica: "Every exit from your website leads to a live page. Sounds basic; it isn't that common.",
  },
  osint_zona_abierta: {
    titulo: "A zone not meant for the public is OPEN: {primero}",
    detalle: "It shows up in public certificate logs and, when called, answers with a live website (measured): {lista}.",
    queSignifica: "Forgotten test zones and panels often carry unpolished errors, fake data that wasn't that fake, or old copies of the business. Close them with a password or switch them off: five minutes.",
  },
  osint_subdominios: {
    titulo: "{n} of your subdomains visible in public records",
    detalle: "Seen in Certificate Transparency (open certificate log): {lista}. None looks like an exposed test zone.",
    queSignifica: "Anyone can see this without telling you: it's your website's public map. Healthy as long as everything in it is deliberate — which is why we now review it with you.",
  },
  osint_wayback: {
    titulo: "Public history: the internet keeps photos of your website",
    detalle: "The public archive (Wayback Machine) keeps photos of your website: first seen {primeraTxt} · latest found {ultimaTxt}.",
    queSignifica: "Anyone — a customer, a competitor — can see what your website looked like over the years. A long, living history adds silent trust; and it helps you recover lost copy or pages.",
  },
  sin_aaaa: {
    titulo: "Your website has no IPv6 address",
    detalle: "DNS only answers with IPv4 addresses.",
    queSignifica: "Today almost nobody is locked out because of this — browsers translate — but a good share of mobile traffic already travels over IPv6, and your host almost surely enables it with one click.",
  },
  sin_caa: {
    titulo: "No CAA record: any authority could issue certificates for your domain",
    detalle: "DNS doesn't declare which issuers may sign your padlock.",
    queSignifica: "Around a hundred authorities in the world can create a valid padlock with your name if someone fools them. One DNS line limits it to the 2-3 you actually use. One of the cheapest security tweaks there is.",
  },
  dkim_ok: {
    titulo: "Emails signed with DKIM (selector {sel})",
    queSignifica: "Your emails travel with an authentic signature: they land better in serious inboxes and are much harder to forge.",
  },
  dkim_no: {
    titulo: "Emails without a visible DKIM signature",
    detalle: "Tested the {n} most common selectors (google, default, k1…). If your provider uses its own, you may have it anyway without me seeing it — declared.",
    queSignifica: "Without DKIM, your email travels without an authentic signature: it scores worse against spam and is easier to impersonate. With Gmail/Outlook you enable it from their panel with a TXT record.",
  },
  variantes_ok: {
    titulo: "One single official address",
    detalle: "With and without www, over http and https: everything lands at {final}.",
    queSignifica: "All the strength concentrates in one address. Correct.",
  },
  og_sin_foto: {
    titulo: "Sharing your site on WhatsApp shows no photo",
    detalle: "There's no og:image tag: WhatsApp, Telegram and social networks don't know which image to show and leave it blank.",
    queSignifica: "When a customer passes your site to someone else, the message arrives as a grey rectangle with no photo or introduction. It's your digital business card — travelling blank today.",
  },
  og_parcial: {
    titulo: "Your share card limps: it has a photo but lacks text",
    detalle: "Missing {falta}: WhatsApp and the networks fill in as best they can.",
    queSignifica: "The card exists but says little. A headline and a line placed by hand turn every forward into a free mini ad.",
  },
  og_ok: {
    titulo: "Complete share card (photo, headline and tagline)",
    queSignifica: "When someone passes your site on WhatsApp, it arrives with photo and introduction. Every forward is a free mini ad.",
  },
  social_generico: {
    titulo: "The {red} icon doesn't lead to any profile of yours",
    detalle: "The link points to {red}'s front page, not to a specific account.",
    queSignifica: "The customer tapping that icon wants to find you — and lands on {red}'s doorstep with no way forward. A template classic: the link was left as decoration.",
  },
  interna_404: {
    titulo: "{n} links on your own site lead to pages that don't exist",
    detalle: "Following them, the server answers 'doesn't exist' (404/410): {lista}.",
    queSignifica: "The customer tapping that button hits a wall — and Google walks through daily. On a cared-for website, no button leads into the void.",
  },
  enlaces_ok: {
    titulo: "All {n} inner links checked respond",
    detalle: "{extra}",
    queSignifica: "No button leads into the void. Sounds basic; it's not that common.",
  },
  crux_lento: {
    titulo: "Real users suffer your site: {lista}",
    detalle: "Chrome field data (CrUX), 75th percentile of {alcance}, last 28 days. Not simulation: real visits.",
    queSignifica: "No debate here: real people, on their phones, wait longer than healthy. The INP — the time until the site reacts when tapped — can only be measured this way, with real users.",
  },
  crux_justo: {
    titulo: "Real users: {lista} (room to improve)",
    detalle: "Chrome field data (CrUX), 75th percentile of {alcance}, last 28 days.",
    queSignifica: "Not dramatic, but real visits are waiting longer than they should. With a handmade site these numbers usually go green.",
  },
  crux_ok: {
    titulo: "Real users are having a good time: {lista}",
    detalle: "Chrome field data (CrUX), 75th percentile of {alcance}, last 28 days. Real visits, not lab.",
    queSignifica: "Chrome has been measuring your people for 28 days and the numbers are green. This can't be bought: it's built.",
  },

};
