// Bilingual FR / EN switch. French text lives in index.html; English is below.
const EN = {
  "nav.services": "Services",
  "nav.approach": "Approach",
  "nav.projects": "Projects",
  "nav.about": "About",
  "nav.cta": "Let's talk",
  "hero.eyebrow": "AI integration · Enterprise systems",
  "hero.title": "Bring AI into your existing systems, safely.",
  "hero.lead": "I help companies put AI to work on their own data and applications: assistants over your internal documents, AI features inside your Java applications, and modernization of your legacy systems.",
  "hero.cta1": "Request a pilot",
  "hero.cta2": "See projects",
  "facts.1t": "Ex-AWS",
  "facts.1d": "3 years on international modernization programs",
  "facts.2t": "4+ years",
  "facts.2d": "of enterprise Java experience (Spring Boot, microservices)",
  "facts.3t": "Applied AI",
  "facts.3d": "Spring AI, RAG, embeddings, agents, Amazon Bedrock",
  "services.eyebrow": "Services",
  "services.title": "What I can do for you",
  "s1.title": "AI assistants over your documents",
  "s1.text": "An assistant that answers your teams' or customers' questions from your own documents (procedures, contracts, FAQs), with sources cited.",
  "s2.title": "AI inside your existing applications",
  "s2.text": "AI features added to your Java applications: summarization, classification, data extraction, smart search, without rebuilding everything.",
  "s3.title": "AI-assisted legacy modernization",
  "s3.text": "Analysis and migration of older systems (COBOL, AS/400, DB2) to modern Java and cloud architectures, using AI to understand and document the code.",
  "approach.eyebrow": "Approach",
  "approach.title": "Start small, deliver fast",
  "a1.title": "Discovery call",
  "a1.text": "A free call to understand your needs, your data and your constraints.",
  "a2.title": "4–6 week pilot",
  "a2.text": "A first concrete use case, with scope and price agreed upfront.",
  "a3.title": "Go to production",
  "a3.text": "Secure integration into your environment, with tests and documentation.",
  "a4.title": "Follow-up",
  "a4.text": "Measuring results, adjusting, and new use cases when needed.",
  "offer.title": "Launch offer",
  "offer.text": "Discounted pilot for my first 3 clients, in exchange for feedback.",
  "offer.cta": "Claim it",
  "projects.eyebrow": "Projects",
  "projects.title": "What I'm building",
  "p1.text": "AI coding assistant platform (in progress): users connect an LLM and generate code from natural-language prompts, with agents orchestrating multi-step tasks.",
  "p2.title": "AI assistant & semantic search",
  "p2.text": "Conversational API with memory, local LLMs and semantic product search with embeddings: the foundation of a RAG pipeline.",
  "p3.text": "Full-stack task management app on AWS, with an event-driven architecture, secure authentication and integration tests.",
  "p.link": "View on GitHub →",
  "about.eyebrow": "About",
  "about.p1": "Java software engineer with 4+ years of professional experience, including 3 years at Amazon Web Services, where I worked on modernizing critical systems for international clients: Johannesburg Stock Exchange, Bancolombia Leasing and Meiji.",
  "about.p2": "Today I focus on integrating AI into enterprise systems, combining my experience with Java architectures and the cloud with the latest AI tools.",
  "about.m1": "MSc in Information Systems Architecture — ENSA Fès",
  "about.m2": "Arabic · French · English",
  "about.m3": "Based in Casablanca · Projects in Morocco and remote",
  "contact.title": "Have an AI project in mind?",
  "contact.lead": "Let's talk about what you need. First conversation is free, no commitment.",
  "contact.email": "Send me an email",
  "footer.country": "Morocco",
};

const META = {
  fr: { title: "Rahou AI — Intégration de l'IA pour les systèmes d'entreprise", toggle: "EN", toggleLabel: "Switch to English" },
  en: { title: "Rahou AI — AI integration for enterprise systems", toggle: "FR", toggleLabel: "Passer en français" },
};

const nodes = document.querySelectorAll("[data-i18n]");
const FR = {};
nodes.forEach((el) => { FR[el.dataset.i18n] = el.textContent; });

function setLang(lang) {
  const dict = lang === "en" ? EN : FR;
  nodes.forEach((el) => {
    const text = dict[el.dataset.i18n];
    if (text) el.textContent = text;
  });
  document.documentElement.lang = lang;
  document.title = META[lang].title;
  const btn = document.getElementById("langToggle");
  btn.textContent = META[lang].toggle;
  btn.setAttribute("aria-label", META[lang].toggleLabel);
  try { localStorage.setItem("lang", lang); } catch (e) { /* storage unavailable */ }
}

let saved = null;
try { saved = localStorage.getItem("lang"); } catch (e) { /* storage unavailable */ }
// Default: French for French/Arabic browsers (Morocco), English for everyone else.
const browser = (navigator.language || "fr").toLowerCase();
const detected = browser.startsWith("fr") || browser.startsWith("ar") ? "fr" : "en";
let current = saved === "fr" || saved === "en" ? saved : detected;
if (current !== "fr") setLang(current);

document.getElementById("langToggle").addEventListener("click", () => {
  current = current === "fr" ? "en" : "fr";
  setLang(current);
});

document.getElementById("year").textContent = new Date().getFullYear();
