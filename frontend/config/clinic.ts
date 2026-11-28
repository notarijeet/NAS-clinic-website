export const CLINIC_CONFIG = {
  brand: {
    name: "NAS Homoeopathy & Aesthetic Clinic",
    shortName: "NAS",
    subtitle: "Homoeopathy & Aesthetic Clinic",
    tagline: "Holistic Healing Meets Modern Aesthetics.",
  },
  doctor: {
    name: "Dr. Alfia",
    credentials: "BHMS, PGDCC, C.Derm.",
    role: "Consultant Homoeopath & Clinical Aesthetician",
  },
  contact: {
    phoneDisplay: "+91 9361973647",
    phoneHref: "tel:+919361973647",
    whatsappNumber: "919361973647",
    email: "nasclinic.cbe@gmail.com",
    emailHref: "mailto:nasclinic.cbe@gmail.com",
    instagramHandle: "@nas_clinic",
    instagramUrl: "https://instagram.com/nas_clinic",
  },
  location: {
    locality: "R.S. Puram",
    city: "Coimbatore",
    state: "Tamil Nadu",
    country: "India",
    shortAddress: "R.S. Puram, Coimbatore",
    fullAddress: "R.S. Puram, Coimbatore, Tamil Nadu, India",
    consultationModes: "In-Clinic & Online Consultations",
  },
  hours: {
    // Placeholder until final clinic timings are confirmed by client
    note: "Timings to be confirmed by clinic",
  },
  getWhatsAppUrl: (message?: string) => {
    const base = `https://wa.me/${CLINIC_CONFIG.contact.whatsappNumber}`;
    if (!message) return base;
    return `${base}?text=${encodeURIComponent(message)}`;
  },
} as const;
