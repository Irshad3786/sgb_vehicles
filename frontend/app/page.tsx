import Image from "next/image";
import SiteHeader from "../HomeComponents/site-header";
import VehicleFinder from "../HomeComponents/vehicle-finder";
import VehicleListings from "../HomeComponents/vehicle-listings";
import BrandStrip from "../HomeComponents/brand-strip";
import SiteFooter from "../HomeComponents/site-footer";
import { ArrowRight, Heart, ShieldCheck, ShoppingCart, Tag, Zap } from "lucide-react";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="bg-white">
        <div className="mx-auto max-w-[1500px] space-y-12 px-5 py-8 sm:px-8 lg:px-8">
          <section
            className="relative grid grid-cols-1 items-center gap-8 rounded-[2rem] bg-cover bg-center p-5 lg:grid-cols-[minmax(420px,0.7fr)_minmax(0,1.3fr)] lg:gap-10 sm:p-8"
            style={{ backgroundImage: "url('/home.jpg')" }}
          >
            <VehicleFinder />
            <div className="hidden min-w-0 flex-col gap-4 sm:flex">
              <div className="absolute right-9 -top-9 z-10 flex w-fit max-w-full items-center justify-center gap-3 rounded-[2rem] border border-white/55 bg-white/10 px-6 py-3 shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),0_8px_24px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:right-11 sm:-top-8 sm:px-8">
                <a
                  className="font-[family-name:var(--font-inter)] inline-flex min-h-12 items-center gap-2.5 rounded-full border border-white/95 bg-gradient-to-br from-[#E9DBFC]/85 via-[#E9DBFC]/80 to-[#B388EB]/85 px-6 text-base font-semibold text-[#34214f] shadow-[0_8px_20px_rgba(179,136,235,0.28),inset_0_2px_2px_rgba(255,255,255,0.9),inset_0_-2px_3px_rgba(94,58,138,0.16)] ring-1 ring-inset ring-white/55 backdrop-blur-md saturate-150 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(179,136,235,0.38),inset_0_2px_2px_rgba(255,255,255,0.95)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B388EB]"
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
                  className="font-[family-name:var(--font-inter)] inline-flex min-h-12 items-center gap-2.5 rounded-full border border-white/95 bg-gradient-to-br from-[#d6ff72]/85 via-[#b0ff1c]/80 to-[#40ff00]/85 px-6 text-base font-semibold text-[#18210e] shadow-[0_8px_20px_rgba(64,255,0,0.24),inset_0_2px_2px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(64,150,0,0.18)] ring-1 ring-inset ring-white/55 backdrop-blur-md saturate-150 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(64,255,0,0.32),inset_0_2px_2px_rgba(255,255,255,0.85)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40ff00]"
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
              <div className="flex min-h-[360px] flex-col justify-end rounded-2xl px-6 pb-16 sm:min-h-[420px] xl:min-h-[480px]">
                <h2 className="max-w-xl text-4xl font-bold leading-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:text-5xl xl:text-6xl">
                  Find the bike that fits your journey
                </h2>
                <p className="mt-4 max-w-lg text-base leading-7 text-white/85 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                  Explore trusted used motorcycles and the latest electric bikes,
                  all in one place.
                </p>
              </div>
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
                  className="flex items-center gap-2 text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  Find a ride you’ll love
                  <Heart
                    aria-hidden="true"
                    className="size-6 shrink-0 fill-[#ff4d6d] text-[#ff4d6d] drop-shadow-[0_2px_8px_rgba(255,77,109,0.35)] sm:size-7"
                  />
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
          <BrandStrip />
          <section
            aria-labelledby="ownership-benefits-heading"
            className="rounded-[2rem] border border-[#eee6f6] bg-gradient-to-br from-[#faf7ff] via-white to-[#f6f1fb] px-5 py-8 sm:px-8 sm:py-10 lg:px-10"
          >
            <div>
              <div className="mb-7 max-w-2xl">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#68468f]">
                  The SGB difference
                </p>
                <h2
                  id="ownership-benefits-heading"
                  className="text-2xl font-bold tracking-tight text-[#18181b] sm:text-3xl"
                >
                  More confidence in every ride
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#18181b]/60 sm:text-base">
                  From choosing your bike to making it yours, we make the
                  important steps easier.
                </p>
              </div>
              <div className="grid gap-8 md:grid-cols-3">
                {[
                  {
                    image: "/easy-finance.svg",
                    alt: "Illustration representing easy vehicle finance",
                  },
                  {
                    image: "/easy-ownership-transfer.svg",
                    alt: "Illustration representing easy ownership transfer",
                  },
                  {
                    image: "/good-condition-bikes (1).svg",
                    alt: "Illustration representing motorcycles in good condition",
                  },
                ].map(benefit => (
                  <article
                    key={benefit.image}
                    className="overflow-hidden rounded-3xl  "
                  >
                    <div className="flex h-48 w-full items-center justify-center rounded-2xl  sm:h-56">
                      <Image
                        src={benefit.image}
                        alt={benefit.alt}
                        width={300}
                        height={100}
                        className="h-full w-full scale-105 object-contain mix-blend-multiply"
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
