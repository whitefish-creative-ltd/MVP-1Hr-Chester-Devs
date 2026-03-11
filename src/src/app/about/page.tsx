import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — SeaGlass UK",
  description:
    "About SeaGlass UK — a free guide to finding sea glass on UK beaches.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-cyan-50 to-background pt-12 pb-8">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About SeaGlass UK
          </h1>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            What is this?
          </h2>
          <p className="text-gray-600 mb-3">
            SeaGlass UK is a free guide to finding sea glass on beaches across
            the United Kingdom. We cover beaches in England, Scotland, Wales, and
            Northern Ireland — with information about what colours of glass
            you&apos;ll find, how rare they are, and whether the beach is
            accessible for your visit.
          </p>
          <p className="text-gray-600">
            Whether you&apos;re planning a family day out and want to add a bit
            of treasure hunting, or you&apos;re a dedicated collector looking for
            that elusive red shard, this site helps you pick the right beach.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            What is sea glass?
          </h2>
          <p className="text-gray-600 mb-3">
            Sea glass is broken glass that has been naturally tumbled by the
            ocean over decades. Waves, sand, salt water, and pebbles gradually
            smooth the sharp edges and create a distinctive frosted surface. What
            starts as rubbish ends up as something beautiful.
          </p>
          <p className="text-gray-600">
            Most sea glass on UK beaches comes from Victorian and
            early-20th-century glass — beer bottles, medicine bottles, jam jars,
            and even old poison bottles. The colour of the glass tells you what
            it originally was. The UK is one of the best places in the world for
            sea glass, thanks to its long industrial history, centuries of
            maritime activity, and powerful coastline.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            How is the data compiled?
          </h2>
          <p className="text-gray-600">
            Beach and sea glass data is compiled from historical records,
            collector community knowledge, and research into the industrial
            heritage of each location. Accessibility information is gathered to
            help you plan your visit, especially if you&apos;re travelling with
            family or have mobility requirements.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            Sea glass hunting etiquette
          </h2>
          <ul className="space-y-2 text-gray-600">
            <li>
              <strong>Take only sea glass</strong> — leave shells, pebbles, and
              other natural materials where they are.
            </li>
            <li>
              <strong>Leave no trace</strong> — take your rubbish with you and
              consider picking up litter you find.
            </li>
            <li>
              <strong>Respect other collectors</strong> — if someone is searching
              an area, give them space.
            </li>
            <li>
              <strong>Be safe</strong> — check tide times, watch for waves on
              exposed beaches, and wear appropriate footwear.
            </li>
            <li>
              <strong>Share your finds</strong> — the sea glass community is
              friendly. Sharing what you find and where helps everyone.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
