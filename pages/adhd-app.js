import Head from "next/head";
import {
  RomiAwards,
  RomiClose,
  RomiDifference,
  RomiFaqs,
  RomiHeader,
  RomiHelps,
  RomiHero,
  RomiInAction,
  RomiLogos,
  RomiMission,
  RomiPage,
  RomiPricing,
  RomiStats,
  RomiStruggles,
  RomiTestimonials,
} from "../src/romi";
import {
  CLOSE,
  DIFFERENCE,
  FAQS,
  HELPS,
  HERO,
  IN_ACTION,
  MISSION,
  PRICING,
  SEO,
  STATS,
  STRUGGLES,
  TESTIMONIALS,
} from "../src/romi/content/adhd-app";

/*
 * /adhd-app, for people searching "adhd app".
 *
 * Same sections, order, design and links as the homepage (pages/index.js), with
 * its own wording. All of the wording lives in src/romi/content/adhd-app.js.
 *
 * Ahrefs flagged the first version (Aug to Sep 2026) as an orphan: nothing on
 * the site linked to it. It is now linked from the guide pages (HubPage) and
 * from related posts. Keep at least a few of those links if you edit them.
 */

// Mirrors the on-page FAQ, so search and AI tools can read answers that sit
// behind "Show more questions".
const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SEO.canonical}#faq`,
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function AdhdAppPage() {
  return (
    <RomiPage title={SEO.title} description={SEO.description} canonical={SEO.canonical}>
      <Head>
        <script
          key="adhd-app-faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
        />
      </Head>
      <RomiHeader />
      <RomiHero {...HERO} />
      <RomiLogos curve badge="Supported by" />
      <RomiStruggles {...STRUGGLES} />
      <RomiHelps copy={HELPS} />
      <RomiInAction {...IN_ACTION} />
      <RomiStats {...STATS} />
      <RomiTestimonials {...TESTIMONIALS} />
      <RomiDifference {...DIFFERENCE} />
      <RomiMission {...MISSION} />
      <section className="bg-[var(--romi-beige)] pb-10 pt-12 md:pb-12 md:pt-14">
        <RomiAwards />
      </section>
      <RomiPricing {...PRICING} />
      <RomiFaqs items={FAQS} />
      <RomiClose {...CLOSE} />
    </RomiPage>
  );
}
