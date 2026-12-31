import Image from "next/image";

const brands = [
  { name: "Royal Enfield", logo: "/Royal-Enfield-Logo-1.png" },
  { name: "Honda", logo: "/Honda_Motorcycle_and_Scooter_India-Logo.wine.png" },
  { name: "Yamaha", logo: "/Yamaha_Motor_Company-Logo.wine.png" },
  { name: "TVS", logo: "/TVS_Motor_Company-Logo.wine.png" },
  { name: "Bajaj", logo: "/Bajaj_logo_PNG1.png" },
  { name: "KTM", logo: "/KTM-Logo.png" },
  { name: "Kawasaki", logo: "/Kawasaki_Heavy_Industries-Logo.wine.png" },
  { name: "Triumph", logo: "/Triumph-Logo.png" },
  { name: "Suzuki", logo: "/Suzuki_Motorcycle_India_Limited-Logo.wine.png" },
  { name: "Vespa", logo: "/Vespa-Logo.wine.png" },
  { name: "Aprilia", logo: "/Aprilia-Logo-700x394.png" },
  { name: "Harley-Davidson", logo: "/Harley-Davidson-Motorcycles-Logo.png" },
  { name: "Jawa", logo: "/pngaaa.com-818801.png" },
  { name: "Hero", logo: "/PngItem_124765.png" },
];

export default function BrandStrip() {
  return (
    <section
      aria-label="Popular motorcycle brands"
      className="overflow-hidden bg-transparent py-6 sm:py-8"
    >
      <header className="mb-5">
        <h2 className="font-[family-name:var(--font-inter)] text-2xl font-bold tracking-[-0.04em] text-[#18181b] sm:text-3xl">
          The brands behind every great ride
        </h2>
        <p className="mt-1.5 max-w-xl text-sm leading-6 text-[#18181b]/60 sm:text-base">
          Explore trusted names and find the motorcycle that feels like yours.
        </p>
      </header>
      <div className="group/brands overflow-hidden">
        <div className="flex w-max animate-[brand-scroll_32s_linear_infinite] will-change-transform group-hover/brands:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center">
          {[0, 1, 2].map(copy => (
            <div
              key={copy}
              aria-hidden={copy !== 0}
              className="flex items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
            >
              {brands.map(brand => (
                <a
                  key={`${copy}-${brand.name}`}
                  href="#vehicles-heading"
                  aria-label={copy === 0 ? `View ${brand.name} motorcycles` : undefined}
                  tabIndex={copy === 0 ? undefined : -1}
                  className="group flex h-24 w-36 shrink-0 items-center justify-center px-2 outline-none sm:h-28 sm:w-48"
                >
                  <Image
                    src={brand.logo}
                    alt={copy === 0 ? brand.name : ""}
                    width={220}
                    height={110}
                    className="h-16 w-full object-contain grayscale opacity-60 transition-[filter,opacity,transform] duration-300 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100 group-focus-visible:grayscale-0 group-focus-visible:opacity-100 sm:h-20"
                  />
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
