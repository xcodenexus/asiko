import Image from "next/image";

export function Manifesto() {
  return (
    <section className="py-32 bg-bg-sunken border-y border-line">
      <div className="max-w-screen-2xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        {/* Left: Image */}
        <div className="relative aspect-[3/4] w-full bg-bg-base overflow-hidden rounded-sm">
          <Image
            src="https://images.pexels.com/photos/31833328/pexels-photo-31833328.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="ÀSÌKÒ Manifesto — Heritage in Motion"
            fill
            className="object-cover"
          />
        </div>

        {/* Right: Text */}
        <div className="max-w-xl">
          <h2 className="text-caption-caps text-ink-tertiary mb-12">The Thesis</h2>
          <div className="space-y-8 text-body-lg text-ink-primary leading-relaxed">
            <p>
              ÀSÌKÒ is Yoruba for time. Not the time you keep, but the time that arrives. The right moment for the right thing.
            </p>
            <p>
              We don't restock. When a drop ends, it ends. What you carry from us is yours alone, marked by when you found it.
            </p>
            <p className="pt-8 border-t border-line">
              Made in Lagos. <br />
              Made when it's time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
