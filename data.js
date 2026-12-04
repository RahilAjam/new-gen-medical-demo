/*
 * NEW GEN MEDICAL SERVICE — site content
 * ------------------------------------------------------------------
 * Edit this file only when setting up a new centre.
 *
 * Facts in this file (name, address, hours, phone, rating) are taken
 * from the Google Maps listing for the centre on 2 Dec 2026.
 *
 * Anything in [square brackets] is a placeholder and is displayed as
 * written, so it is obvious on the page what still needs real details.
 */

window.SITE_DATA = {
  meta: {
    language: "en",
    title: "New Gen Medical Service | Dr Lal PathLabs, Bhatar, Bardhaman",
    description:
      "Blood sample collection at the Dr Lal PathLabs patient service centre in Bhatar, Bardhaman. Open 7 AM to 7 PM, Sunday till noon. Call or message to ask about home collection.",
    themeColor: "#f7f4ec"
  },

  business: {
    // Trading name of the firm that runs the centre
    name: "New Gen Medical Service",

    // How the Dr Lal PathLabs link is described. Keep this wording.
    descriptor: "Dr Lal PathLabs · Patient Service Centre",

    tagline:
      "Blood tests collected in Bhatar, a short walk from home.",

    // From the Google listing. This is Dr Lal's line, not the centre's mobile.
    phone: "+91 80 3783 7648",
    phoneLabel: "Centre line",

    // TODO: replace with the centre's own mobile. Used by every
    // WhatsApp button once a real number is added here.
    mobile: "[Add centre mobile]",

    // TODO: PLACEHOLDER. Replace with the centre's WhatsApp number,
    // country code first, no spaces. e.g. "919876543210"
    whatsapp: "919000000000",
    whatsappMessage:
      "Hi New Gen Medical Service, I found you online. I would like to ask about a blood test.",

    address:
      "Ground Floor, opposite Bhatar Black Hospital, Bhatar, Sotkhali, Bardhaman, West Bengal 713125",
    street: "Ground Floor, opposite Bhatar Black Hospital, Bhatar, Sotkhali",
    locality: "Bhatar, Bardhaman",
    district: "Purba Bardhaman",
    state: "West Bengal",
    pin: "713125",
    plusCode: "7MM9CW2M+QW",

    timezone: "Asia/Kolkata",

    // Verified on the listing
    rating: "5.0",
    reviewCount: "9",
    ratingSource: "Google",
    reviewsLink:
      "https://search.google.com/local/reviews?placeid=ChIJYzzCcACz-TkRRcPSjx4Mh6k",
    listingLink:
      "https://www.google.com/maps/place/Dr+Lal+PathLabs+-+Patient+Service+Centre/@23.401933,87.934874,17z/data=!4m6!3m5!1s0x39f9b30070c23c63:0xa9870c1e8fd2c345!8m2!3d23.401933!4d87.934874",

    mapLink:
      "https://www.google.com/maps/dir/?api=1&destination=23.401933,87.934874&destination_place_id=ChIJYzzCcACz-TkRRcPSjx4Mh6k",
    mapEmbed:
      "https://maps.google.com/maps?q=23.401933,87.934874&z=17&output=embed",
    coordinates: "23.401933, 87.934874",

    drLalLink:
      "https://labs.lalpathlabs.com/dr-lal-pathlabs-patient-service-centre-diagnostic-centre-bhatar-bardhaman-569409/Home",

    areas: ["Bhatar", "Sotkhali", "Bardhaman"],

    // Shown in the footer. Confirm this wording with the client.
    licenceNote:
      "New Gen Medical Service is an independently run patient service centre for Dr Lal PathLabs. Samples are tested and reports issued by Dr Lal PathLabs.",

    credit: "Website by Aether Web Studios",
  },

  hero: {
    eyebrow: "Bhatar · Bardhaman",
    headline: "Blood tests, collected close to home.",
    lead:
      "New Gen Medical Service runs the Dr Lal PathLabs collection centre in Bhatar. Walk in between 7 and 7, or message us to ask about a home visit.",
    primaryCta: "WhatsApp the centre",
    secondaryCta: "Call the centre"
  },

  steps: {
    eyebrow: "How it works",
    title: "Three steps, one short visit",
    lead: "No appointment needed. Here's the whole visit.",
    items: [
      {
        title: "Tell us what's needed",
        text:
          "Bring the test your doctor advised, or just ask what's available. We'll tell you if you need to come fasting."
      },
      {
        title: "Give the sample",
        text:
          "Walk in at the counter while we're open. If coming down is difficult, ask us about a home visit."
      },
      {
        title: "Collect the report",
        text:
          "Dr Lal PathLabs tests the sample. Call the centre to check when your report is ready."
      }
    ]
  },

  services: {
    eyebrow: "What we do",
    title: "Collection, reports and the rest",
    lead:
      "The centre handles the part that needs a person. The testing happens at Dr Lal PathLabs.",
    items: [
      {
        icon: "tube",
        title: "Blood sample collection",
        text:
          "Routine blood tests collected at the counter, from 7 in the morning.",
        message:
          "Hi New Gen Medical Service, I would like to get a blood test done at the centre. Please tell me the timings."
      },
      {
        icon: "home",
        title: "Home sample collection",
        text:
          "Ask about a home visit if travelling to the centre is difficult for you.",
        message:
          "Hi New Gen Medical Service, is home sample collection possible in my area? Please tell me the timings and charges."
      },
      {
        icon: "package",
        title: "Health packages",
        text:
          "Dr Lal's SwasthFit packages are available here. Call for the current list.",
        message:
          "Hi New Gen Medical Service, please share the current Dr Lal health package list and rates."
      },
      {
        icon: "report",
        title: "Report help",
        text:
          "Not sure whether your report is ready? Call the centre and we'll check for you.",
        message:
          "Hi New Gen Medical Service, I wanted to check whether my report is ready."
      }
    ]
  },

  reasons: {
    eyebrow: "Why here",
    title: "Small centre. Straight answers.",
    items: [
      {
        title: "In Bhatar, not in town",
        text:
          "Ground floor, opposite Bhatar Black Hospital. A local sample point, so no trip into town."
      },
      {
        title: "Open at 7, every day",
        text:
          "Monday to Saturday, 7 AM to 7 PM. Sunday till noon. Early enough for a fasting sample."
      },
      {
        title: "The same Dr Lal reports",
        text:
          "Samples go to Dr Lal PathLabs, so your report is the same one any Dr Lal centre would issue."
      }
    ]
  },

  reviews: {
    eyebrow: "In their words",
    title: "What people say",
    lead:
      "Real Google reviews will appear here. The placeholders below show where they go.",
    // Nothing invented: these render as clearly marked placeholders.
    items: [
      { text: "[Add real review]", name: "[Add reviewer name]", meta: "[Add date]" },
      { text: "[Add real review]", name: "[Add reviewer name]", meta: "[Add date]" },
      { text: "[Add real review]", name: "[Add reviewer name]", meta: "[Add date]" }
    ]
  },

  faq: {
    eyebrow: "Before you come",
    title: "Questions people ask",
    items: [
      {
        q: "Do I need to fast before the test?",
        a: "It depends on the test. Call the centre before you come and we'll tell you whether fasting applies to yours."
      },
      {
        q: "Can someone collect the sample at my home?",
        a: "Ask us. Home collection depends on your location and the test. Call or message and we'll check."
      },
      {
        q: "Where do the samples go?",
        a: "Samples are tested by Dr Lal PathLabs. This centre is the collection point, so you don't have to travel to a lab."
      },
      {
        q: "What should I bring?",
        a: "The test name or your doctor's prescription. If you've tested here before, mention it at the counter."
      },
      {
        q: "Do you have health packages?",
        a: "Yes, Dr Lal's SwasthFit packages are available at this centre. Call for the current list and rates."
      }
    ]
  },

  visit: {
    eyebrow: "Find us",
    title: "Come to the counter",
    lead:
      "Ground floor, opposite Bhatar Black Hospital, Bhatar.",
    areasNote: "Not sure if we cover your area? Ask on WhatsApp.",
    mapTitle: "Map showing the centre in Bhatar, Bardhaman"
  },

  labels: {
    openNow: "Open now",
    closedNow: "Closed now",
    opensAt: "Opens",
    closesAt: "Closes",
    hours: "Timings",
    today: "Today",
    call: "Call",
    whatsapp: "WhatsApp",
    directions: "Get directions",
    askWhatsApp: "Ask on WhatsApp",
    readReviews: "Read all reviews",
    ratingOf: "out of 5",
    reviewsWord: "reviews",
    menu: "Menu",
    close: "Close",
    navServices: "Services",
    navVisit: "Visit",
    navFaq: "Questions",
    skip: "Skip to content",
    placeholder: "Placeholder",
    slipLab: "Dr Lal PathLabs",
    slipPsc: "Patient service centre",
    centre: "Centre",
    where: "Where",
    onGoogle: "On Google",
    footerExplore: "On this page",
    footerContact: "Contact",
    footerAbout: "About this centre",
    hoursTitle: "Opening hours",
    mon: "Monday",
    tue: "Tuesday",
    wed: "Wednesday",
    thu: "Thursday",
    fri: "Friday",
    sat: "Saturday",
    sun: "Sunday"
  },

  hours: [
    { day: "Monday", slots: [{ start: "07:00", end: "19:00" }] },
    { day: "Tuesday", slots: [{ start: "07:00", end: "19:00" }] },
    { day: "Wednesday", slots: [{ start: "07:00", end: "19:00" }] },
    { day: "Thursday", slots: [{ start: "07:00", end: "19:00" }] },
    { day: "Friday", slots: [{ start: "07:00", end: "19:00" }] },
    { day: "Saturday", slots: [{ start: "07:00", end: "19:00" }] },
    { day: "Sunday", slots: [{ start: "07:00", end: "12:00" }] }
  ]
};
