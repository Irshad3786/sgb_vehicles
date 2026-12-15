import Image from "next/image";
import SiteHeader from "../HomeComponents/site-header";
import VehicleFinder from "../HomeComponents/vehicle-finder";
import VehicleListings from "../HomeComponents/vehicle-listings";
import FlexCarousel from "../components/FlexCarousel";
import { ArrowRight, ShieldCheck, ShoppingCart, Tag, Zap } from "lucide-react";

const featuredVehicles = [
  {
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=85&auto=format&fit=crop",
    title: "Royal Enfield Classic 350",
    description: "Timeless design, ready for your next ride.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop",
    title: "Honda H'ness CB350",
    description: "Comfortable cruising with classic character.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop",
    title: "Yamaha MT-15",
    description: "A nimble street bike for every day.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=85&auto=format&fit=crop&sat=-20",
    title: "TVS Apache RTR 160",
    description: "Sporty performance made for the city.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop&hue=20",
    title: "KTM Duke 200",
    description: "Sharp handling with an unmistakable stance.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop&sat=-35",
    title: "Bajaj Pulsar N160",
    description: "A confident ride with everyday practicality.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="bg-white">
        <div className="mx-auto max-w-[1500px] space-y-12 px-5 py-8 sm:px-8 lg:px-8">
          <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(420px,0.7fr)_minmax(0,1.3fr)] lg:gap-10">
            <VehicleFinder />
            <div className="hidden min-w-0 flex-col gap-4 sm:flex">
              <div className="flex justify-center gap-3">
                <a
                  className="font-[family-name:var(--font-inter)] inline-flex min-h-12 items-center gap-2.5 rounded-full border border-white/85 bg-gradient-to-br from-[#E9DBFC] via-[#E9DBFC] to-[#B388EB] px-6 text-base font-semibold text-[#34214f] shadow-[0_8px_20px_rgba(179,136,235,0.28),inset_0_2px_2px_rgba(255,255,255,0.9),inset_0_-2px_3px_rgba(94,58,138,0.16)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(179,136,235,0.38),inset_0_2px_2px_rgba(255,255,255,0.95)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B388EB]"
                  href="#vehicles-heading"
                >
                  <ShoppingCart
                    aria-hidden="true"
                    className="size-4 text-[#5e3a8a] drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]"
                  />
                  <span className="bg-gradient-to-b from-[#68468f] via-[#34214f] to-[#4a2d70] bg-clip-text text-transparent drop-shadow-[0_1px_0_rgba(255,255,255,0.75)]">
                    Buy
                  </span>
                </a>
                <a
                  className="font-[family-name:var(--font-inter)] inline-flex min-h-12 items-center gap-2.5 rounded-full border border-white/80 bg-gradient-to-br from-[#d6ff72] via-[#b0ff1c] to-[#40ff00] px-6 text-base font-semibold text-[#18210e] shadow-[0_8px_20px_rgba(64,255,0,0.24),inset_0_2px_2px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(64,150,0,0.18)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(64,255,0,0.32),inset_0_2px_2px_rgba(255,255,255,0.85)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40ff00]"
                  href="#account-actions"
                >
                  <Tag
                    aria-hidden="true"
                    className="size-4 text-[#29450b] drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]"
                  />
                  <span className="bg-gradient-to-b from-[#47651a] via-[#18210e] to-[#35530b] bg-clip-text text-transparent drop-shadow-[0_1px_0_rgba(255,255,255,0.75)]">
                    Sell
                  </span>
                </a>
              </div>
              <FlexCarousel
                items={featuredVehicles.map(({ image, title, description }) => ({
                  src: image,
                  title,
                  subtitle: description,
                }))}
                cardHeight={0.65}
                className="h-[360px] w-full rounded-2xl sm:h-[420px] xl:h-[480px]"
              />
            </div>
          </section>
          <VehicleListings inventory="used" />
          <VehicleListings inventory="new-ev" />
          <section
            aria-labelledby="ride-options-heading"
            className="animate-in fade-in-0 slide-in-from-bottom-3 duration-700 relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-[#09080d] p-6 text-white shadow-[0_24px_70px_rgba(15,10,25,0.28)] motion-reduce:animate-none sm:p-8 lg:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full bg-[#B388EB]/20 blur-3xl transition-transform duration-700 motion-safe:hover:scale-125"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-36 left-1/4 size-72 rounded-full bg-[#E9DBFC]/10 blur-3xl"
            />
            <div className="relative">
              <div className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#E9DBFC]">
                <Image
                  src="/logo.svg"
                  alt=""
                  width={39}
                  height={24}
                  className="h-6 w-[39px] object-contain"
                />
                <span>SGB quality picks</span>
              </div>
              <div className="mb-7 max-w-2xl">
                <h2
                  id="ride-options-heading"
                  className="text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  Find a ride you’ll love
                </h2>
                <p className="mt-2 text-sm leading-6 text-white/65 sm:text-base">
                  Explore quality-focused options, thoughtful details, and clear
                  pricing for every kind of ride.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <a
                  href="#vehicles-heading"
                  className="group flex min-h-36 items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.045] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#B388EB]/70 hover:bg-white/[0.08] hover:shadow-[0_18px_40px_rgba(179,136,235,0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9DBFC] motion-reduce:transition-none"
                >
                  <span className="flex items-start gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-white/60 bg-gradient-to-br from-[#E9DBFC] to-[#B388EB] text-[#34214f] shadow-[0_8px_24px_rgba(179,136,235,0.24)] transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105 motion-reduce:transition-none">
                      <ShieldCheck aria-hidden="true" className="size-6" />
                    </span>
                    <span>
                      <span className="block text-lg font-semibold text-white">
                        Buy used
                      </span>
                      <span className="mt-1 block text-sm leading-5 text-white/60">
                        Quality-focused pre-owned bikes with clear details and
                        pricing.
                      </span>
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-5 shrink-0 text-[#E9DBFC] transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
                <a
                  href="#new-ev-heading"
                  className="group flex min-h-36 items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.045] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#B388EB]/70 hover:bg-white/[0.08] hover:shadow-[0_18px_40px_rgba(179,136,235,0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9DBFC] motion-reduce:transition-none"
                >
                  <span className="flex items-start gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-white/60 bg-gradient-to-br from-[#E9DBFC] to-[#B388EB] text-[#34214f] shadow-[0_8px_24px_rgba(179,136,235,0.24)] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 motion-reduce:transition-none">
                      <Zap aria-hidden="true" className="size-6" />
                    </span>
                    <span>
                      <span className="block text-lg font-semibold text-white">
                        Buy new EV
                      </span>
                      <span className="mt-1 block text-sm leading-5 text-white/60">
                        Discover quality electric rides for your everyday
                        journeys.
                      </span>
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-5 shrink-0 text-[#E9DBFC] transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
