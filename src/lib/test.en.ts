// v3.22 — The test in English (1:1 translation of test.ts: questions,
// profiles, WhatsApp messages). Same ids, points, marks and branches:
// the logic is untouched — only what the visitor reads.
import type { Pregunta, Perfil, MensajeWA } from "./test";

export const PREGUNTAS_EN: Record<string, Pregunta> = {
  sector: {
    id: "sector",
    texto: "What is your business about?",
    sub: "So I can give you examples from your world, not generic ones.",
    opciones: [
      { texto: "Shop or local store", puntos: 0, marca: "shop" },
      { texto: "Restaurant, bar or hospitality", puntos: 0, marca: "hospitality" },
      { texto: "Clinic, health or wellness", puntos: 0, marca: "clinic" },
      { texto: "Renovations, construction or technical services", puntos: 0, marca: "renovations" },
      { texto: "Office or services (consultancy, real estate…)", puntos: 0, marca: "services" },
      { texto: "Something else", puntos: 0, marca: "local business" },
    ],
  },

  // ── Branch WITH website ──
  movil: {
    id: "movil",
    texto: "Open your website on your phone right now. How does it look?",
    sub: "Most of your customers look at you from their pocket, not from a computer.",
    opciones: [
      { texto: "Perfect: easy to read and use", puntos: 3 },
      { texto: "It manages, but you have to zoom", puntos: 1, marca: "it looks so-so on mobile" },
      { texto: "Bad: impossible buttons, tiny text", puntos: 0, marca: "it looks awful on mobile" },
      { texto: "Honestly, I'd never checked", puntos: 1, marca: "I'd never looked at my site on mobile" },
    ],
  },
  telefono: {
    id: "telefono",
    texto: "On that same mobile view: can you call yourself with ONE tap?",
    opciones: [
      { texto: "Yes, I tap the number and it calls", puntos: 3 },
      { texto: "No: you have to memorise and type it", puntos: 0, marca: "my phone number isn't tappable" },
      { texto: "The phone number isn't even visible", puntos: 0, marca: "the phone number is hidden" },
    ],
  },
  carga: {
    id: "carga",
    texto: "How long does it take to open? Count in your head: \"one thousand, two thousand…\"",
    opciones: [
      { texto: "It opens almost instantly", puntos: 3 },
      { texto: "Three seconds or more, be patient", puntos: 0, marca: "my website loads slowly" },
      { texto: "No idea — you'd have to measure it", puntos: 2, marca: "I don't know if it loads fast" },
    ],
  },
  actualiza: {
    id: "actualiza",
    texto: "When was the last time you changed something on the website?",
    sub: "A text, a photo, opening hours. Anything.",
    opciones: [
      { texto: "This month", puntos: 3 },
      { texto: "A few months ago", puntos: 2 },
      { texto: "Over a year ago", puntos: 0, marca: "the website hasn't been touched in over a year" },
      { texto: "I'd have to ask someone and the hassle puts me off", puntos: 1, marca: "changing anything on my site is a chore" },
    ],
  },
  contactos: {
    id: "contactos",
    texto: "Be honest: how many people contact you per week THROUGH the website?",
    opciones: [
      { texto: "Several, week after week", puntos: 3 },
      { texto: "The odd one comes in", puntos: 2 },
      { texto: "Almost none, to be honest", puntos: 1, marca: "the website brings me almost no enquiries" },
      { texto: "None. The website is an expense, not a tool", puntos: 0, marca: "the website brings me nobody" },
    ],
  },
  fuera_horario: {
    id: "fuera_horario",
    texto: "It's 11:47pm on a Sunday and someone messages you asking about prices. What happens?",
    opciones: [
      { texto: "They get an instant answer (automatic system)", puntos: 3 },
      { texto: "Nothing, until I open on Monday — if I even remember to reply", puntos: 1, marca: "out-of-hours messages go cold" },
      { texto: "I don't even know if people message me out of hours", puntos: 1, marca: "I don't know if people write at night" },
    ],
  },
  google_te: {
    id: "google_te",
    texto: "Search Google for \"your service + your town\" like a customer would. Do you show up?",
    opciones: [
      { texto: "Yes, among the first", puntos: 3 },
      { texto: "I show up, but buried", puntos: 1, marca: "I'm buried on Google" },
      { texto: "Not even on page three", puntos: 0, marca: "I'm invisible on Google" },
      { texto: "I've never tried", puntos: 1, marca: "I've never searched for myself" },
    ],
  },

  // ── Branch WITHOUT website ──
  ficha: {
    id: "ficha",
    texto: "Let's talk about your Google Business Profile: is it claimed and cared for?",
    sub: "Real opening hours, your own photos, answered reviews.",
    opciones: [
      { texto: "Yes, I look after it carefully", puntos: 3 },
      { texto: "It exists, but it's neglected", puntos: 1, marca: "my Google profile is abandoned" },
      { texto: "I don't even know if I have one", puntos: 0, marca: "I don't control my Google profile" },
    ],
  },
  preguntan_web: {
    id: "preguntan_web",
    texto: "Has a customer ever asked you \"do you have a website?\"",
    opciones: [
      { texto: "Yes, more than once", puntos: 0, marca: "customers ask about my website and I don't have one" },
      { texto: "Once or twice", puntos: 1, marca: "I've been asked for a website a couple of times" },
      { texto: "Not that I remember", puntos: 2 },
    ],
  },
  como_llegan: {
    id: "como_llegan",
    texto: "These days, how do new customers reach you?",
    opciones: [
      { texto: "Word of mouth, almost everything", puntos: 2, marca: "I live off word of mouth" },
      { texto: "Social media", puntos: 2, marca: "I live off Instagram/social media" },
      { texto: "People walking past the shop", puntos: 1, marca: "I live off street footfall" },
      { texto: "They don't come like they used to, honestly", puntos: 0, marca: "customers don't come like they used to" },
    ],
  },

  // ── Common closing ──
  competencia: {
    id: "competencia",
    texto: "Look at your most direct competitor's website. Is it better than yours?",
    opciones: [
      { texto: "Yes, and it pains me to admit it", puntos: 0, marca: "my competition is ahead of me online" },
      { texto: "No, I'm ahead", puntos: 3 },
      { texto: "We're both equally bad, sorry to both of us", puntos: 1, marca: "my whole sector is behind online" },
    ],
  },
  objetivo: {
    id: "objetivo",
    texto: "If the website could get you just ONE thing, what would it be?",
    opciones: [
      { texto: "Customers walking through the door", puntos: 0, marca: "I want more customers in the shop" },
      { texto: "Appointments without picking up the phone", puntos: 0, marca: "I want appointments without calls" },
      { texto: "More calls and WhatsApps asking for quotes", puntos: 0, marca: "I want more quote requests" },
      { texto: "Selling online directly", puntos: 0, marca: "I want to sell online" },
      { texto: "People just expect me to \"be there\", I don't trust this much", puntos: 1, marca: "I'm sceptical about websites" },
    ],
  },
  tiempo: {
    id: "tiempo",
    texto: "How much REAL time can you personally spend on the website each week?",
    opciones: [
      { texto: "Zero: it should work without me", puntos: 0, marca: "I can't dedicate time to it" },
      { texto: "An hour or so for photos or texts", puntos: 2 },
      { texto: "Whatever it takes, I'm in", puntos: 3 },
    ],
  },
  frena: {
    id: "frena",
    texto: "What has held you back so far?",
    opciones: [
      { texto: "Money and fear of being ripped off", puntos: 0, marca: "price holds me back" },
      { texto: "I don't know where to start", puntos: 0, marca: "I don't know where to start" },
      { texto: "I got burned once already", puntos: 0, marca: "I got burned with a website once" },
      { texto: "Lack of time, pure and simple", puntos: 0, marca: "time holds me back" },
    ],
  },
  idiomas: {
    id: "idiomas",
    texto: "Which languages do your customers speak to you in?",
    opciones: [
      { texto: "Spanish, basically", puntos: 2 },
      { texto: "Spanish and Catalan, depending on who", puntos: 3 },
      { texto: "A bit of everything, tourists included", puntos: 3, marca: "I need languages" },
    ],
  },
  resenas: {
    id: "resenas",
    texto: "How are you doing on Google reviews?",
    opciones: [
      { texto: "Well: more than 20 and a good rating", puntos: 3 },
      { texto: "A few, but not many", puntos: 2 },
      { texto: "Hardly any / none", puntos: 1, marca: "I have no reviews" },
      { texto: "I have a bad one I haven't replied to", puntos: 1, marca: "I have unanswered bad reviews" },
    ],
  },
  urgencia: {
    id: "urgencia",
    texto: "When do you want it for?",
    opciones: [
      { texto: "Yesterday: I'm losing customers", puntos: 0, marca: "I need it now" },
      { texto: "This quarter works for me", puntos: 2 },
      { texto: "Just looking around, no rush", puntos: 3, marca: "I'm exploring without hurry" },
    ],
  },
  inversion: {
    id: "inversion",
    texto: "And a last one, uncomfortable but necessary: what investment sounds reasonable to you?",
    sub: "No strings attached: just to know what makes sense to propose and what doesn't.",
    opciones: [
      { texto: "As little as possible, let's see what happens", puntos: 1, marca: "minimal budget" },
      { texto: "Between €600 and €1,500 if it makes sense", puntos: 2, marca: "€600–1,500 range" },
      { texto: "Whatever it costs to do it properly", puntos: 3, marca: "I want it done properly" },
      { texto: "I'd rather a monthly fee than a big payment", puntos: 2, marca: "I prefer a monthly fee" },
    ],
  },
};

export const PERFILES_EN: Record<string, Perfil> = {
  invisible: {
    id: "invisible",
    titulo: "You're",
    em: "invisible.",
    descripcion:
      "Your work exists, but there's barely a trace of it on the internet. That means every customer who looks for you and can't find you ends up calling someone else — and nobody tells you it happened. The good news: starting from scratch is an advantage, because there's nothing to undo and the first leap is the most visible one.",
    consejos: [
      "Claim your Google Business Profile TODAY with real hours, photos and reviews: it's free and it's your first shop window.",
      "Don't buy a \"presence\" website: buy one that brings in calls. The difference is a tappable phone number, speed, and actually asking for something.",
      "Start small but good: one honest landing page with your address, services and WhatsApp outperforms a big abandoned website.",
    ],
    herramienta: { href: "/presupuesto", nombre: "the calculator", por: "to see what it would cost to start, no strings attached" },
  },
  fugas: {
    id: "fugas",
    titulo: "Your website has",
    em: "leaks.",
    descripcion:
      "You have a website — that's half the journey — but by the look of your answers, customers are slipping out through specific holes: people who can't manage to call you, who get tired of waiting for it to load, or who can't find how to ask you anything. These are silent leaks: nobody tells you \"I almost called you\".",
    consejos: [
      "Make your phone number and WhatsApp tappable from mobile. It's the 10-minute fix with the highest return in existence.",
      "Measure your real speed with the X-ray below: if you load in more than 3 seconds, part of your visits are going there.",
      "Update something this week — anything visible. A living website shows; one frozen in 2021 shows too.",
    ],
    herramienta: { href: "/analiza", nombre: "the X-ray", por: "to see the leaks measured with data, one by one" },
  },
  desaprovechada: {
    id: "desaprovechada",
    titulo: "It works… but",
    em: "it falls short.",
    descripcion:
      "Your website is presentable and does its job as a business card. The problem is it sleeps when you sleep: out-of-hours messages go cold, it offers no appointments, and it leaves behind the people who decide at 11:47pm. It doesn't need rebuilding: it needs an engine inside.",
    consejos: [
      "Add online appointments or bookings if your business runs on a schedule: people book when it hurts, not when you open.",
      "A system that answers repeated questions at night (hours, prices, availability) turns intent into agenda.",
      "Reinforce what already works before touching anything else: active reviews and an up-to-date Google profile are free multipliers.",
    ],
    herramienta: { href: "/#motor", nombre: "Aurora", por: "to see live how your website would answer at 11:47pm" },
  },
  solido: {
    id: "solido",
    titulo: "You play in",
    em: "another league.",
    descripcion:
      "Your answers are those of a well-kept business: up-to-date website, clear contact, decent presence. The question for you is no longer \"does it work?\" but \"how much more can it give?\". The next level isn't smoke-and-mirrors marketing: it's GEO (making AIs understand and recommend you) and systems that work while you don't.",
    consejos: [
      "Check your GEO score with the X-ray: it's the ground where almost nobody in your area is working yet.",
      "Structure your data for machines (what you are, where you are, when you open): it's what makes ChatGPT and Google name you with confidence.",
      "Document what works (reviews, real cases) — that's what AIs quote when they recommend you.",
    ],
    herramienta: { href: "/analiza", nombre: "the X-ray", por: "to measure your real score and confirm you're at the top" },
  },
};

export const MENSAJES_EN: MensajeWA[] = [
  { id: "resultado-directo", titulo: "Straight to the point",
    cuerpo: "Hi Gerard, my name is {n}. I just did the webprodev.eu diagnostic with my case ({m}) and got \"{p}\". Let me tell you: " },
  { id: "resultado-curioso", titulo: "The curious one who wants numbers",
    cuerpo: "Hi Gerard, I'm {n}. I did the webprodev.eu diagnostic with my business ({m}) and it says \"{p}\". I'd like to know what that means in real numbers for me." },
  { id: "radiografia-pedir", titulo: "I want to see my report",
    cuerpo: "Hi Gerard, I'm {n}. I did the diagnostic ({p}) and I'd like to discuss what the X-ray measured on my website. Shall we look at it?" },
  { id: "presupuesto-franco", titulo: "Let's talk money, no beating around the bush",
    cuerpo: "Hi Gerard, I'm {n}, my case is {m} and according to the diagnostic I'm \"{p}\". I want to know what it would cost to fix — your public prices give me an idea, but I'd rather a closed figure." },
  { id: "sin-web-arrancar", titulo: "Starting from zero",
    cuerpo: "Hi Gerard, I'm {n} and I don't have a website ({m} sector). The diagnostic made it clear: \"{p}\". I want to start with something small but well made. Where do I begin?" },
  { id: "web-vieja-renovar", titulo: "My website got old",
    cuerpo: "Hi Gerard, I'm {n}, I have a website with some years on it ({m}) and the diagnostic confirms it: \"{p}\". I'm torn between revamping it entirely or building a new one. Can you point me the right way?" },
  { id: "motor-citas", titulo: "I want appointments without calls",
    cuerpo: "Hi Gerard, I'm {n}, from {m}. The diagnostic confirms I'm losing out-of-hours messages. How would automatic appointments work in my case?" },
  { id: "esceptico-sano", titulo: "Sceptical, but listening",
    cuerpo: "Hi Gerard, I'm {n} and I'll be honest: I don't trust this website stuff much (I'm in {m}), but the diagnostic hit where it hurts (\"{p}\"). Convince me with facts, not promises." },
  { id: "competencia-duele", titulo: "My competition is overtaking me",
    cuerpo: "Hi Gerard, I'm {n}, from {m}, and my direct competition is doing better than me online. The diagnostic gives me \"{p}\". How do I overtake them without going mad?" },
  { id: "nosotros-dos", titulo: "To discuss with my partner",
    cuerpo: "Hi Gerard, I'm {n}, writing on behalf of a {m} business. We did the diagnostic together and got \"{p}\", but we want to talk it through before deciding. When suits you for a short call?" },
  { id: "solo-precio", titulo: "I just want the price, no meeting",
    cuerpo: "Hi Gerard, I'm {n}. No detours: {m} business, diagnostic \"{p}\". Can you send me a rough quote here and the terms in writing?" },
  { id: "argelagues", titulo: "An acquaintance told me about you",
    cuerpo: "Hi Gerard, I'm {n} and an acquaintance recommended you. I'm in {m} and the diagnostic says \"{p}\". Do you have a moment this week?" },
];

/* The profile in "plain speech" for the WhatsApp message */
export const PERFIL_PLATA_EN: Record<string, string> = {
  invisible: "i'm invisible on the internet",
  fugas: "my website has leaks",
  desaprovechada: "my website falls short",
  solido: "i'm doing well but i want more",
};
