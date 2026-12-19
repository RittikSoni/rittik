import About from "@/components/About";
import Contact from "@/components/Contact";
import HomeMain from "@/components/HomeMain";
import Navbar from "@/components/Navbar";
import FeaturedAppearances from "@/components/FeaturedAppearances";
import OpenSourceContributions from "@/components/openSourceSection/OpenSourceSection";
import Projects from "@/components/Projects";
import ResearchPublications from "@/components/r&d/ResearchAndPublications";
import Skills from "@/components/Skills";
import Videos from "@/components/videos/videos";
import { getSeoStructuredData } from "@/data/seoSchema";
import Head from "next/head";
import { motion, useSpring, useScroll } from "framer-motion";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const structuredData = getSeoStructuredData();

  return (
    <>
      <Head>
        {/* ── Primary ─────────────────────────────────────────── */}
        <title>Rittik | Software Engineer, YouTuber, Speaker, AI Builder & Content Creator</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Rittik Soni (King Rittik) is a Software Engineer, AI Entrepreneur, YouTuber, Speaker and Content Creator. Creator of The AI and Doctors AI. Speaker at Google AI Day. Featured on Startup Party podcast. Building at the intersection of AI, mobile & web."
        />
        <meta
          name="keywords"
          content="Rittik Soni, Rittik, ritik, hrithik, King Rittik, kingrittik, software engineer, Flutter developer, AI engineer, The AI, Doctors AI, Elpisverse, Google AI Day speaker, Startup Party podcast, mobile app developer, React developer, Node.js, python, machine learning, YouTube, content creator, India, king rittik, kr"
        />
        <meta name="author" content="Rittik Soni" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="color-scheme" content="dark light" />
        <link rel="shortcut icon" href="/assets/rittik_logo.png" />

        {/* ── Open Graph ──────────────────────────────────────── */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Rittik Soni — King Rittik" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:locale:alternate" content="en_US" />
        <meta property="og:url" content="https://rittik.vercel.app/" />
        <meta property="og:title" content="Rittik Soni (King Rittik) | Software Engineer, YouTuber & Content Creator" />
        <meta
          property="og:description"
          content="Software Engineer, AI Entrepreneur, YouTuber & Content Creator. Creator of The AI & Doctors AI. Speaker at Google AI Day. Featured on Startup Party podcast."
        />
        <meta property="og:image" content="https://rittik.vercel.app/assets/rittik.jpg" />
        <meta property="og:image:secure_url" content="https://rittik.vercel.app/assets/rittik.jpg" />
        <meta property="og:image:width" content="800" />
        <meta property="og:image:height" content="800" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:alt" content="Rittik Soni (King Rittik) — Software Engineer, YouTuber & Content Creator" />

        {/* ── Twitter / X Card ────────────────────────────────── */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@kingrittik" />
        <meta name="twitter:creator" content="@kingrittik" />
        <meta name="twitter:title" content="Rittik Soni (King Rittik) | Software Engineer, YouTuber & Content Creator" />
        <meta
          name="twitter:description"
          content="Software Engineer, AI Entrepreneur, YouTuber & Content Creator. Creator of The AI & Doctors AI. Speaker at Google AI Day. Featured on Startup Party podcast."
        />
        <meta name="twitter:image" content="https://rittik.vercel.app/assets/rittik.jpg" />
        <meta name="twitter:image:alt" content="Rittik Soni (King Rittik) — Software Engineer & Content Creator" />
        <meta name="twitter:label1" content="Role" />
        <meta name="twitter:data1" content="Software Engineer & YouTuber" />
        <meta name="twitter:label2" content="Open Source" />
        <meta name="twitter:data2" content="github.com/RittikSoni" />

        {/* ── AI Crawler Hints ─────────────────────────────────── */}
        <meta name="google-extended" content="index, follow" />

        {/* ── JSON-LD Structured Data ──────────────────────────── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </Head>

      <Navbar />
      <motion.div
        id="scroll-indicator"
        className="z-100 rounded-full fixed h-1 top-0 left-0 right-0"
        style={{
          scaleX,
          originX: 0,
          background: "var(--accent-cyan)",
        }}
      />
      <HomeMain />
      <About />
      <Skills />
      <Projects />
      <Videos />
      <FeaturedAppearances />
      <OpenSourceContributions />
      <ResearchPublications />
      <Contact />
    </>
  );
}
