/* ==========================================================================
   CLINIC DATA — the ONE file to edit
   --------------------------------------------------------------------------
   Every name, phone number, timing, service, vaccine, review and FAQ on the
   website comes from this file. Change a value, save, refresh the page.

   Rules of thumb:
   • Keep the quotes "..." around text and the commas at the end of lines.
   • Items in square brackets [ ... ] are lists. Add/remove whole { ... } blocks.
   • Values shown in [SQUARE BRACKETS] are placeholders. Replace them
     before going live.
   • After editing, also update <title> / <meta> tags at the top of
     index.html (search engines and WhatsApp/Facebook previews read those).
   ========================================================================== */

window.CLINIC_DATA = {
  /* ---------------------------------------------------------------- Clinic */
  clinic: {
    name: "Harisree Peadiatric Clinic", // ← check spelling: usually "Paediatric" or "Pediatric"
    tagline: "Child Health & Vaccination Care",
    heroEyebrow: "Child specialist in Alathur, Kerala",
    heroTitle: "Gentle, expert care for your child, from the first cry to the teenage years",
    heroText:
      "Calm, unhurried consultations, clear advice for parents and IAP-aligned vaccinations, close to home in Malamalamukku.",
    // Big image at the top of the page (portrait ~800×1000 px).
    // Leave heroImage as "" to show the doctor's photo there instead.
    heroImage: "./assets/img/hero-baby.jpg",
    heroImageAlt: "A smiling baby sitting on an examination table in a bright, child-friendly clinic room",
  },

  /* ---------------------------------------------------------------- Doctor */
  doctor: {
    name: "Dr. Ajayakumar R",
    qualifications: "DCH (Pediatrics)",
    degrees: "MBBS, DCH (Pediatrics)", // full degree line shown under the name at the top
    role: "Consultant Pediatrician",
    // To use a real photo: put the file in assets/img/ and set e.g.
    // photo: "./assets/img/doctor.jpg"   (portrait ~800×1000 px works best)
    photo: "./assets/img/doctor.jpg",
    photoAlt: "Portrait of Dr. Ajayakumar R, consultant pediatrician, in a light blue shirt",
    registration: "Reg. No. 23546", // medical council registration number
    experience: "10+ years",
    languages: ["Malayalam", "English"],
    philosophy: [
      "Every child is different, and so is every parent's worry. I take the time to examine carefully, listen fully and explain clearly, so you leave knowing what is happening and what to do next.",
      "My approach is simple: treat what is needed, avoid unnecessary medicines and tests, and help families build healthy habits that last well beyond the clinic visit.",
    ],
    credentials: [
      "DCH (Diploma in Child Health): Government T.D. Medical College, Alappuzha",
      "MBBS: Government Medical College, Thrissur",
      "Member: Indian Medical Association (IMA)",
      "Member: Kerala Government Medical Officers' Association (KGMOA)",
    ],
    affiliations: [
      "Consultant Pediatrician, Taluk Headquarters Hospital, Alathur",
    ],
  },

  /* --------------------------------------------------------------- Contact */
  contact: {
    // Duplicate numbers are shown only once. Use 10-digit Indian mobile numbers.
    phones: ["9847641324", "9847641324"],
    whatsapp: "9847641324", // number that receives appointment requests
    countryCode: "91",
    email: "ajaymanila@gmail.com", // ← please confirm this address
    address: {
      line1: "Malamalamukku",
      line2: "Alathur P O",
      district: "Palakkad", // ← confirm
      state: "Kerala",
      pin: "", // e.g. "678541"
    },
    // Text Google Maps searches for. Once the clinic is on Google Maps, replace
    // mapsUrl with its "Share → Copy link" URL for an exact pin.
    mapsQuery: "Malamalamukku, Alathur, Kerala",
    mapsUrl: "",
  },

  /* ----------------------------------------------------------------- Hours */
  // 24-hour "HH:MM". Use closed: true for days without regular OPD.
  hours: [
    { day: "Monday", open: "16:30", close: "19:30" },
    { day: "Tuesday", open: "16:30", close: "19:30" },
    { day: "Wednesday", open: "16:30", close: "19:30" },
    { day: "Thursday", open: "16:30", close: "19:30" },
    { day: "Friday", open: "16:30", close: "19:30" },
    { day: "Saturday", open: "16:30", close: "19:30" },
    { day: "Sunday", closed: true, note: "By appointment only", bookable: true },
  ],
  timeZone: "Asia/Kolkata",

  /* ---------------------------------------------------- Appointment form */
  appointments: {
    slotMinutes: 30, // length of each "preferred slot" option
    maxDaysAhead: 60,
    // Optional: create a free form at https://formspree.io and paste its
    // endpoint here (e.g. "https://formspree.io/f/abcdwxyz"). When set, the form
    // also shows a "Send request" button that submits straight to your inbox.
    formspreeEndpoint: "",
    reasons: [
      "Sick visit (fever, cough, cold, etc.)",
      "Vaccination",
      "Routine check-up / growth review",
      "Newborn / infant visit",
      "Development or behaviour concern",
      "Nutrition / adolescent health",
      "Other",
    ],
  },

  /* ------------------------------------------------------------ Emergency */
  emergency: {
    message:
      "For a medical emergency, do not wait for clinic hours. Go to the nearest hospital emergency department right away.",
    numbers: [
      { label: "Emergency", number: "112" },
      { label: "Ambulance", number: "108" },
    ],
  },

  /* ----------------------------------------------------- Trust highlights */
  // icon names: award, users, shield, clock, heart, baby, syringe, stethoscope
  trust: [
    { icon: "award", title: "10+ Years", text: "Caring for local families" },
    { icon: "users", title: "Newborn to 18 Years", text: "One doctor as your child grows" },
    { icon: "shield", title: "IAP-Aligned Vaccines", text: "Up-to-date schedule & records" },
    { icon: "clock", title: "Same-Day Sick Visits", text: "Seen during clinic hours" },
  ],

  /* -------------------------------------------------------------- Services */
  // icon names: baby, growth, syringe, thermometer, brain, apple, heart, stethoscope
  services: [
    {
      icon: "baby",
      title: "Newborn & Infant Care",
      text: "First check-ups after birth, feeding and weight guidance, jaundice review and support for new parents.",
      points: ["Breastfeeding support", "Jaundice & weight checks", "Sleep & colic advice"],
    },
    {
      icon: "growth",
      title: "Well-Child Checkups & Growth Tracking",
      text: "Regular head-to-toe reviews with height, weight and head-circumference plotted on growth charts.",
      points: ["WHO / IAP growth charts", "Milestone review", "Preventive advice"],
    },
    {
      icon: "syringe",
      title: "Immunization & Vaccination",
      text: "Complete childhood vaccinations following the IAP and National Immunization schedules, with reminders.",
      points: ["Routine & optional vaccines", "Catch-up schedules", "Vaccination records"],
    },
    {
      icon: "thermometer",
      title: "Acute Illness & Sick Visits",
      text: "Prompt care for fever, cough, cold, ear pain, tummy upsets, rashes and other common childhood illnesses.",
      points: ["Same-day consultations", "Sensible use of antibiotics", "Clear home-care plans"],
    },
    {
      icon: "brain",
      title: "Developmental & Behavioral Screening",
      text: "Screening for speech, motor, learning and behaviour concerns, with timely referral when needed.",
      points: ["Speech & motor milestones", "Attention & behaviour", "School readiness"],
    },
    {
      icon: "apple",
      title: "Nutrition & Adolescent Health",
      text: "Diet plans for picky eaters, anaemia and weight concerns, plus confidential guidance for teenagers.",
      points: ["Picky eating & anaemia", "Healthy weight", "Puberty & teen wellbeing"],
    },
  ],

  /* ---------------------------------------------------- Vaccination guide */
  // Summary based on the IAP (ACVIP) & National Immunization Schedules.
  // Brand/combination choices vary, so keep the disclaimer.
  vaccinations: [
    { age: "Birth", vaccines: ["BCG", "OPV-0", "Hepatitis B-1"] },
    {
      age: "6 Weeks",
      vaccines: ["DTwP / DTaP-1", "IPV-1", "Hib-1", "Hepatitis B-2", "Rotavirus-1", "PCV-1"],
    },
    {
      age: "10 Weeks",
      vaccines: ["DTwP / DTaP-2", "IPV-2", "Hib-2", "Hepatitis B-3", "Rotavirus-2", "PCV-2"],
    },
    {
      age: "14 Weeks",
      vaccines: ["DTwP / DTaP-3", "IPV-3", "Hib-3", "Hepatitis B-4", "Rotavirus-3*", "PCV-3"],
      note: "*Third rotavirus dose depends on the brand used.",
    },
    {
      age: "6 – 9 Months",
      vaccines: ["Influenza (2 doses, 4 weeks apart)", "Typhoid conjugate (TCV)", "MMR-1 (at 9 months)"],
      note: "Influenza vaccine is then repeated every year until 5 years of age.",
    },
    {
      age: "12 – 15 Months",
      vaccines: ["Hepatitis A-1", "PCV booster", "MMR-2", "Varicella-1"],
    },
    {
      age: "16 – 18 Months",
      vaccines: ["DTwP / DTaP booster-1", "IPV booster-1", "Hib booster-1", "Hepatitis A-2*", "Varicella-2"],
      note: "*Second Hepatitis A dose applies to the inactivated vaccine.",
    },
    {
      age: "4 – 6 Years",
      vaccines: ["DTwP / DTaP booster-2", "IPV booster-2", "MMR-3"],
    },
    {
      age: "10 – 12 Years",
      vaccines: ["Tdap / Td", "HPV (2 doses, 9–14 years)"],
      note: "HPV vaccine is recommended for girls; discuss with the doctor.",
    },
  ],
  vaccinationDisclaimer:
    "This is a simplified summary for parents. Exact vaccines, brands and dates depend on your child's health, previous doses and current guidelines. Please confirm every dose with the doctor.",

  /* ---------------------------------------------------------- Testimonials */
  // ⚠ PLACEHOLDER REVIEWS. Replace them with real reviews shared by parents
  // (with their permission), or set showTestimonials to false.
  // Do not publish invented reviews on the live site.
  showTestimonials: true,
  testimonials: [
    {
      quote:
        "Our son used to cry at every doctor visit, but Dr. Ajayakumar was so patient with him. He explained everything clearly and never rushed us.",
      name: "Lakshmi P.",
      relation: "Mother of a 3-year-old",
    },
    {
      quote:
        "We have done our daughter's full vaccination schedule here since birth. The advice about fever after vaccines made it so much less stressful.",
      name: "Rahul & Divya K.",
      relation: "Parents of a 2-year-old",
    },
    {
      quote:
        "We came in one evening with a high fever. We were seen quickly, got calm reassurance and simple instructions, and she was better in two days.",
      name: "Fathima S.",
      relation: "Mother of a 6-year-old",
    },
  ],

  /* ------------------------------------------------------------------ FAQs */
  faqs: [
    {
      q: "What should I bring to my child's first visit?",
      a: "Please bring your child's vaccination card or MCP (Mother & Child Protection) card, any previous prescriptions, hospital discharge summaries and test reports, and a list of medicines your child takes. A spare diaper, a feeding bottle or snack, and a favourite toy help keep little ones comfortable.",
    },
    {
      q: "My child has fever after a vaccination. What should I do?",
      a: "Mild fever, fussiness and soreness at the injection site are common for 1–2 days after some vaccines. Keep your child comfortable, continue breastfeeding or fluids, and give fever medicine only in the dose the doctor advised for your child's weight. Contact the clinic if the fever lasts more than 48 hours or is very high, or if your baby is under 3 months old. Go to the nearest hospital straight away if you notice a seizure (fits), difficulty breathing, unusual drowsiness or crying that will not stop for over 3 hours.",
    },
    {
      q: "How do I book an appointment?",
      a: "Call or WhatsApp the clinic, or use the appointment form on this page. The form sends your request on WhatsApp or by email, and we will reply to confirm a time. Walk-ins are welcome during clinic hours, and patients with appointments are given priority.",
    },
    {
      q: "Can my child be seen on the same day when sick?",
      a: "Yes. Sick children are seen on the same day during clinic hours (Monday to Saturday, 4:30 pm – 7:30 pm). Please call ahead if you can so we can prepare. For emergencies, go to the nearest hospital emergency department.",
    },
    {
      q: "Which vaccination schedule do you follow? Are optional vaccines available?",
      a: "We follow the Indian Academy of Pediatrics (IAP) recommendations alongside the National Immunization Schedule. Optional vaccines such as influenza, typhoid conjugate, hepatitis A, varicella and HPV are discussed with you so you can make an informed choice for your child.",
    },
  ],
};
