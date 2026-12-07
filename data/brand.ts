import type { Brand } from "@/lib/types";

// Marque renommée pour la vente de tenues africaines, d'après le catalogue de référence
// `Catalogue-SORANAM-PRESTIGE.pdf`. Les coordonnées sont des PLACEHOLDERS à renseigner.
export const brand: Brand = {
  name: "SORANAM PRESTIGE",
  logoText: "SP",
  slogan: "L'élégance jusque dans le détail",
  description:
    "SORANAM PRESTIGE est une marque de tenues africaines : boubous, chemises, costumes et ensembles pour homme, taillés avec élégance. Des motifs africains raffinés, des coupes soignées et une attention au détail pour une garde-robe authentique.",
  // Numéro WhatsApp (format international, sans + ni espaces).
  // Les discussions sur les prix se font sur WhatsApp après la commande.
  // (Numéro repris du numéro de téléphone ; vérifier qu'il est bien joignable sur WhatsApp.)
  whatsappNumber: "221785373277",
  contact: {
    phone: "+221 78 537 32 77",
    email: "contact@soranamprestige.com",
    address: "Adresse à renseigner",
    whatsapp: "221785373277",
  },
  social: {
    // Renseigner les profils officiels, ex. "https://instagram.com/soranamprestige".
  },
};
