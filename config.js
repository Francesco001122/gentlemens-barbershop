// ============================================================
//  PERSONALIZZAZIONE PER OGNI CLIENTE: modifica SOLO questo file.
//  Non serve toccare HTML, CSS o script.js.
// ============================================================
window.BARBER_CONFIG = {
  // --- Dati attività ---
  businessName: "Gentlemen's",
  tagline: "Barbershop",
  city: "",                                  // es. Roma
  address: "",                               // indirizzo completo; lascia vuoto finché non hai i dati reali
  founded: "",                               // anno di apertura reale
  vatNumber: "",                             // inserisci solo la P.IVA reale; lascia vuoto per nasconderla

  // --- Contatti (WhatsApp: prefisso + numero, senza +, spazi o trattini) ---
  whatsapp: "",                               // numero reale con prefisso internazionale, solo cifre
  phone: "",
  email: "",
  instagram: "",                          // URL completo, "" per nasconderlo
  facebook: "",
  mapsEmbedUrl: "",                       // Google Maps > Condividi > Incorpora mappa > copia solo l'URL src

  // --- Orari (una riga per voce) ---
  hours: ["Mar – Sab · 09:00 – 19:00", "Lunedì e domenica · Chiuso"],

  // --- Aspetto ---
  accentColor: "#c9232b",                 // colore principale del brand
  heroImage: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=2000&q=90",
  aboutImage: "assets/foto-2-barbiere.webp",

  // --- Testi principali ---
  seoDescription: "Tagli uomo, cura della barba e grooming. Scopri i servizi e prenota il tuo appuntamento.",
  heroText: "Tagli precisi, barba curata e attenzione a ogni dettaglio. Prenditi una pausa: al tuo look pensiamo noi.",
  aboutText: [
    "Ogni persona ha il proprio stile. Il nostro lavoro è ascoltare, consigliare e curare ogni dettaglio per aiutarti a esprimere il meglio di te.",
    "Dai tagli classici alle sfumature più moderne, ti aspetta un ambiente in cui professionalità e passione si incontrano."
  ],

  // --- Servizi (aggiungi o togli liberamente) ---
  services: [
    { name: "Taglio uomo", price: "€ 20", duration: "30–40 min", description: "Classico, sfumato o contemporaneo: troviamo il taglio adatto a te.", image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85" },
    { name: "Barba & grooming", price: "€ 15", duration: "20–30 min", description: "Regolazione, definizione e trattamento per una barba curata.", image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=85" },
    { name: "Taglio + barba", price: "€ 30", duration: "50–60 min", description: "Un servizio completo per rinnovare il tuo look dalla testa alla barba.", image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85" }
  ],

  // --- Gallery (URL immagini; lascia [] per nascondere la sezione) ---
  gallery: [
    "https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=1000&q=85",
    "assets/foto-2-barbiere.webp",
    "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=85"
  ],

  // --- Recensioni (inserisci solo recensioni REALI del cliente; [] per nascondere) ---
  reviews: []
  // esempio: { name: "Marco R.", text: "Ottimo taglio e ambiente curato.", stars: 5 }
};
