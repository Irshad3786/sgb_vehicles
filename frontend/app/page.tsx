import SiteHeader from "../HomeComponents/site-header";
import VehicleFinder from "../HomeComponents/vehicle-finder";
import VehicleListings from "../HomeComponents/vehicle-listings";
import FlexCarousel from "../components/FlexCarousel";
import { ShoppingCart, Tag } from "lucide-react";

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
                  className="font-[family-name:var(--font-inter)] inline-flex min-h-12 items-center gap-2.5 rounded-full border border-white/80 bg-gradient-to-br from-[#d6ff72] via-[#b0ff1c] to-[#40ff00] px-6 text-base font-semibold text-[#18210e] shadow-[0_8px_20px_rgba(64,255,0,0.24),inset_0_2px_2px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(64,150,0,0.18)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(64,255,0,0.32),inset_0_2px_2px_rgba(255,255,255,0.85)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40ff00]"
                  href="#vehicles-heading"
                >
                  <ShoppingCart
                    aria-hidden="true"
                    className="size-4 text-[#29450b] drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)]"
                  />
                  <span className="bg-gradient-to-b from-[#47651a] via-[#18210e] to-[#35530b] bg-clip-text  text-transparent drop-shadow-[0_1px_0_rgba(255,255,255,0.75)] ">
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
          <VehicleListings />
        </div>
      </main>
    </>
  );
}
