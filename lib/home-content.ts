/**
 * Homepage content shared by the page UI and JSON-LD.
 * Keep FAQ answers identical to visible copy (SEO_AEO_SOP FAQPage rule).
 */

export const HOME_SERVICES = [
  {
    id: "website-design",
    name: "Custom website design",
    path: "/services/contractor-web-design",
    description:
      "Custom layouts and visual systems built around your trade, brand, and completed projects—not a swapped logo on a stock theme.",
  },
  {
    id: "website-development",
    name: "Website development services",
    path: "/services/website-development",
    description:
      "Responsive builds that stay fast, readable, and maintainable across phones, tablets, and desktops after launch.",
  },
  {
    id: "website-redesign",
    name: "Website redesign services",
    path: "/services/website-redesign",
    description:
      "Modernize outdated contractor sites with clearer services, stronger proof, and careful URL planning when it matters.",
  },
  {
    id: "hosting-maintenance",
    name: "Website hosting and maintenance",
    path: "/services/hosting-maintenance",
    description:
      "Managed hosting, approved updates, and technical support so your site stays dependable while you run the business.",
  },
] as const;

export const HOME_FAQS = [
  {
    question: "Who is EndlesslyGreene for?",
    answer:
      "We work with contractors and home-service businesses—especially roofing, HVAC, and remodeling companies—that want a premium website without generic agency packaging. If you already earn work through reputation and need your online presence to match, you are the audience.",
  },
  {
    question: "Do you only design new websites?",
    answer:
      "No. Many clients need website redesign services for an existing site that looks dated or confuses visitors. Others need a full custom build, development handoff, or ongoing hosting and maintenance after launch.",
  },
  {
    question: "Can I keep my domain and existing content?",
    answer:
      "Yes. Redesign and migration planning can preserve valuable URLs, domains, and content worth keeping. We recommend based on the site you have—not a one-size slogan.",
  },
  {
    question: "What happens after my website launches?",
    answer:
      "A finished site still needs a stable home and accountable care. Hosting and maintenance cover production hosting, routine technical upkeep, and a clear point of contact—without pretending maintenance is unlimited redesign work.",
  },
] as const;
