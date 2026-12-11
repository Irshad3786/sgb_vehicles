import SiteHeader from "../HomeComponents/site-header";
import VehicleFinder from "../HomeComponents/vehicle-finder";
import VehicleListings from "../HomeComponents/vehicle-listings";
import FlexCarousel from "../components/FlexCarousel";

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
            <FlexCarousel
              items={featuredVehicles.map(({ image, title, description }) => ({
                src: image,
                title,
                subtitle: description,
              }))}
              cardHeight={0.65}
              className="hidden h-[360px] w-full rounded-2xl sm:block sm:h-[420px] xl:h-[480px]"
            />
          </section>
          <VehicleListings />
        </div>
      </main>
    </>
  );
}
