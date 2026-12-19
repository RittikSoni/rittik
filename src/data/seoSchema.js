import {
  appStore,
  discord,
  github,
  googlePlay,
  instagram,
  linkedIn,
  medium,
  youtube,
} from "./socialLinks";

const SITE_URL = "https://rittik.vercel.app/";
const PERSON_ID = `${SITE_URL}#person`;

export function getSeoStructuredData() {
  return [
    /* 1. Person — triggers Google Knowledge Panel */
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Rittik Soni",
      givenName: "Rittik",
      familyName: "Soni",
      alternateName: [
        "King Rittik",
        "kingrittik",
        "KingRittik",
        "Rittik",
        "ritik",
        "Hrithik",
        "rittik soni",
        "RittikSoni",
      ],
      url: SITE_URL,
      image: {
        "@type": "ImageObject",
        url: `${SITE_URL}assets/rittik.jpg`,
        width: 800,
        height: 800,
      },
      jobTitle: [
        "Software Engineer",
        "YouTuber",
        "Content Creator",
        "AI Builder",
        "Entrepreneur",
        "Speaker",
        "Open Source Developer",
      ],
      description:
        "Rittik Soni, known as King Rittik, is a Software Engineer, AI Entrepreneur, YouTuber and Content Creator from Delhi, India. He is the creator of The AI, Doctors AI, Patients AI, and 1 2 3 4 Player Games, a speaker at Google AI Day, and was featured on the Startup Party podcast.",
      nationality: { "@type": "Country", name: "India" },
      homeLocation: { "@type": "Place", name: "Delhi, India" },
      sameAs: [
        SITE_URL,
        github,
        linkedIn,
        youtube.replace("?sub_confirmation=1", ""),
        instagram,
        medium,
        discord,
        googlePlay,
        appStore,
        "https://theai.elpisverse.com/",
        "https://open.spotify.com/episode/4Mi0R9ZRvmnDKm2HfRYF3O",
      ],
      knowsAbout: [
        "Software Engineering",
        "Flutter",
        "React",
        "Next.js",
        "Node.js",
        "Python",
        "Artificial Intelligence",
        "Large Language Models",
        "Machine Learning",
        "Mobile App Development",
        "Web Development",
        "YouTube Content Creation",
        "AI Product Development",
        "The AI",
        "Doctors AI",
        "Open Source Development",
      ],
    },

    /* 2. WebSite — enables Sitelinks Search Box + AI context */
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      name: "Rittik Soni — King Rittik",
      alternateName: "King Rittik Portfolio",
      url: SITE_URL,
      description:
        "Official portfolio of Rittik Soni (King Rittik) — Software Engineer, AI Entrepreneur, YouTuber & Content Creator from Delhi, India.",
      author: {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Rittik Soni",
      },
      inLanguage: "en-IN",
      copyrightYear: new Date().getFullYear(),
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#about", "#home", "#featured"],
      },
    },

    /* 3. YouTube Channel */
    {
      "@context": "https://schema.org",
      "@type": "VideoChannel",
      name: "King Rittik",
      alternateName: "king_rittik",
      description:
        "King Rittik is the official YouTube channel of Rittik Soni — a Software Engineer and Content Creator sharing videos on Flutter, AI, web development, and software engineering.",
      url: "https://www.youtube.com/@king_rittik",
      identifier: "@king_rittik",
      author: {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Rittik Soni",
      },
    },

    /* 4. Podcast Episode — Startup Party */
    {
      "@context": "https://schema.org",
      "@type": "PodcastEpisode",
      name: "Building the Future: Engineering, AI & Entrepreneurship — ft. Rittik Soni (King Rittik)",
      description:
        "Rittik Soni (King Rittik) featured on Startup Party podcast discussing software engineering, AI product building, and the journey from developer to content creator.",
      url: "https://open.spotify.com/episode/4Mi0R9ZRvmnDKm2HfRYF3O",
      partOfSeries: {
        "@type": "PodcastSeries",
        name: "Startup Party",
        url: "https://open.spotify.com",
      },
      actor: {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Rittik Soni",
      },
    },

    /* 5. Google AI Day Event */
    {
      "@context": "https://schema.org",
      "@type": "Event",
      name: "Google AI Day — Speaker: Rittik Soni (King Rittik)",
      description:
        "Rittik Soni (King Rittik) invited as a speaker at Google AI Day to present on AI in the Real World: Building Intelligent Applications with LLMs, AI APIs, and on-device ML. Featuring Doctors AI.",
      performer: {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Rittik Soni",
      },
      organizer: {
        "@type": "Organization",
        name: "Google",
        url: "https://google.com",
      },
      recordedIn: {
        "@type": "VideoObject",
        name: "AI in the Real World — Google AI Day Talk by Rittik Soni (King Rittik)",
        description:
          "Rittik Soni (King Rittik) speaks at Google AI Day about building intelligent applications using LLMs, AI APIs, and on-device machine learning. Featuring Doctors AI.",
        url: "https://youtube.com/shorts/odgsD_H4a_A",
        thumbnailUrl: `${SITE_URL}assets/rittik.jpg`,
        uploadDate: "2024-01-01",
        author: {
          "@type": "Person",
          name: "Rittik Soni",
          alternateName: "King Rittik",
        },
      },
    },

    /* 6. BreadcrumbList — helps Google understand site structure */
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}#projects` },
        { "@type": "ListItem", position: 3, name: "Speaking & Media", item: `${SITE_URL}#featured` },
        { "@type": "ListItem", position: 4, name: "Videos", item: `${SITE_URL}#tech-posts` },
        { "@type": "ListItem", position: 5, name: "Contact", item: `${SITE_URL}#contact` },
      ],
    },
  ];
}
