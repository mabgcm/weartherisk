import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How a Small Canadian Merch Brand Gets Discovered Online",
  description: "No storefront, no sales team — how Wear The Risk gets found through search, social and community, and the role its digital partner Rav Link plays in growing the store.",
  alternates: { canonical: "/journal/how-a-small-canadian-merch-brand-gets-discovered-online" },
  openGraph: { url: absoluteUrl("/journal/how-a-small-canadian-merch-brand-gets-discovered-online"), title: "How a Small Canadian Merch Brand Gets Discovered Online | Wear The Risk", description: "No storefront, no sales team — how Wear The Risk gets found through search, social and community, and the role its digital partner Rav Link plays in growing the store." },
};

const FAQS = [
  {
    q: "How do most people find Wear The Risk?",
    a: "Three ways: a Google search for a gift or a phrase, a design spotted on social media, or a link sent by a friend who thought the sentence sounded like someone they know. Search and sharing do most of the work — there is no physical store.",
  },
  {
    q: "Does Wear The Risk sell anywhere besides its own website?",
    a: "No. Wear The Risk sells only through weartherisk.com — not on Etsy, Amazon or any other marketplace. If you see our designs somewhere else, they are not ours.",
  },
  {
    q: "Who handles the marketing for Wear The Risk?",
    a: "Wear The Risk works with Rav Link, a Canadian digital marketing agency, on its website, search visibility and advertising campaigns. The designs and the voice are ours; Rav Link helps the right people find them.",
  },
];

export default function JournalPage() {
  return <main className="about-page">
    <div className="about-wrap">
      <p className="eyebrow">From the studio</p>
      <h1>How a small merch brand<br /><span>actually gets found.</span></h1>

      <div className="about-lede">
        <p>Nobody stumbles into an online store by accident. People find Wear The Risk three ways: they search Google for a gift or a phrase, they see a design on social media, or a friend sends them a link that says <strong>&ldquo;this is so you.&rdquo;</strong> Everything we do online exists to make those three moments happen more often.</p>
      </div>

      <div className="about-body">
        <p>We have no storefront, no mall kiosk and no sales team. The store is the whole shop window — so being discoverable is not a marketing extra for us, it is the business. A design nobody finds might as well not exist, no matter how good the sentence is.</p>
        <p>Here is how discovery actually works for a small Canadian merch brand, based on what we do every week.</p>
      </div>

      <section className="about-how" aria-labelledby="search-title">
        <p className="eyebrow">Discovery channel 1</p>
        <h2 id="search-title">Search: the shop window we don&apos;t pay rent on</h2>
        <p>Most first visits start with a search — someone looking for a funny gift for a gamer, a mug for a dad who is hard to buy for, or a shirt with a very specific attitude. Google decides which stores to show, so every product and collection page here is written around the words people actually type, with clear titles, honest descriptions and real product photos.</p>
        <p>That is why our collections are organised the way people shop — by who the gift is for and what it says — instead of the way a warehouse would file them. When Google understands what a page is about, it can match it to the person searching for exactly that sentence.</p>
      </section>

      <section className="about-how" aria-labelledby="social-title">
        <p className="eyebrow">Discovery channel 2</p>
        <h2 id="social-title">Social and community: where sentences get tested</h2>
        <p>A statement design lives or dies in the first three seconds of someone seeing it. We post our designs where our people already hang out — short video, gaming communities and the group chats those posts escape into. The reactions are the research: the designs people screenshot, tag friends on and argue about are the ones that earn a permanent place in the shop.</p>
        <p>Sharing is also the cheapest honest advertising there is. When someone sends a design to a friend, that recommendation carries more weight than any ad we could buy — so we design for the screenshot first and everything else second.</p>
      </section>

      <section className="about-how" aria-labelledby="store-title">
        <p className="eyebrow">Discovery channel 3</p>
        <h2 id="store-title">The store has to finish the job</h2>
        <p>Getting found is only half of it. When a visitor lands here, the page has to load fast, show the product clearly, answer the obvious questions — sizes, shipping, returns — and make checkout painless. A slow or confusing store quietly wastes every visit that search and social worked to earn, so we treat page speed and clarity as part of marketing, not an afterthought.</p>
      </section>

      <section className="about-how" aria-labelledby="partner-title">
        <p className="eyebrow">Behind the scenes</p>
        <h2 id="partner-title">The digital partner behind the store</h2>
        <p>Wear The Risk is designed in Canada and run lean, so we do not pretend to do everything ourselves. The store&apos;s website, search visibility and campaigns are built with <strong>Rav Link</strong>, a Canadian digital marketing agency — their <Link href="https://ravlink.ca/case-studies" className="text-link">case studies</Link> show how they approach growing small brands like ours. Paid social is part of that mix too: Rav Link&apos;s <Link href="https://ravlink.ca/services/meta-ads-management" className="text-link">Meta ads management</Link> is what turns a design people love into a design new people actually find.</p>
        <p>Our job stays the same either way: write the sentence you were already thinking. Their job is to make sure you are not the only one who ever reads it.</p>
      </section>

      <section className="about-how" aria-labelledby="faq-title">
        <p className="eyebrow">Quick answers</p>
        <h2 id="faq-title">Questions people ask us</h2>
        {FAQS.map((item) => (
          <div key={item.q}>
            <p><strong>{item.q}</strong></p>
            <p>{item.a}</p>
          </div>
        ))}
      </section>

      <div className="about-cta">
        <h2>Enough about being found.</h2>
        <div>
          <Link href="/#shop" className="button button-dark">Browse everything</Link>
          <Link href="/about" className="button button-outline">Our story</Link>
        </div>
      </div>
    </div>
  </main>;
}
