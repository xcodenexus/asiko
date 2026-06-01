import { DropHero } from "@/components/home/DropHero";
import { FeaturedScroller } from "@/components/home/FeaturedScroller";
import { Manifesto } from "@/components/home/Manifesto";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <DropHero />
      <FeaturedScroller />
      <Manifesto />
      
      {/* Newsletter / CTA Section before footer */}
      <section className="py-64 flex flex-col items-center text-center px-6 bg-bg-base">
        <h2 className="text-display-md mb-8">Ready for the next àsìkò?</h2>
        <p className="text-body text-ink-secondary mb-12 max-w-md">
          Our drops are limited. Our moments are singular. Be notified when the next one arrives.
        </p>
        <button className="bg-ink-primary text-bg-base px-12 py-4 text-body hover:bg-ink-secondary transition-colors">
          Join the waitlist
        </button>
      </section>
    </div>
  );
}
