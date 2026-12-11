"use client";

import Image from "next/image";
import { useState } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";

const vehicles = [
  {
    name: "Royal Enfield Classic 350",
    year: "2023 · 8,200 km",
    price: "₹1,85,000",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Honda H'ness CB350",
    year: "2022 · 11,400 km",
    price: "₹1,72,000",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Yamaha MT-15",
    year: "2024 · 3,600 km",
    price: "₹1,58,000",
    image:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "TVS Apache RTR 160",
    year: "2023 · 7,100 km",
    price: "₹1,12,000",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=85&auto=format&fit=crop&sat=-20",
  },
  {
    name: "KTM Duke 200",
    year: "2022 · 9,500 km",
    price: "₹1,68,000",
    image:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop&hue=20",
  },
  {
    name: "Bajaj Pulsar N160",
    year: "2024 · 2,800 km",
    price: "₹1,24,000",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop&sat=-35",
  },
  {
    name: "Suzuki Gixxer SF",
    year: "2022 · 12,000 km",
    price: "₹1,18,000",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=85&auto=format&fit=crop&hue=35",
  },
  {
    name: "Royal Enfield Hunter 350",
    year: "2023 · 6,300 km",
    price: "₹1,64,000",
    image:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop&sat=-25",
  },
  {
    name: "Hero Xpulse 200 4V",
    year: "2023 · 5,900 km",
    price: "₹1,36,000",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop&hue=45",
  },
  {
    name: "Yamaha FZ-S FI",
    year: "2022 · 10,200 km",
    price: "₹98,000",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=85&auto=format&fit=crop&sat=-45",
  },
  {
    name: "Kawasaki Ninja 300",
    year: "2021 · 14,500 km",
    price: "₹2,65,000",
    image:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop&hue=80",
  },
  {
    name: "Ather 450X",
    year: "2024 · 1,900 km",
    price: "₹1,28,000",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop&sat=-15",
  },
];

export default function VehicleListings() {
  const [favorites, setFavorites] = useState<string[]>([]);

  function toggleFavorite(name: string) {
    setFavorites((current) =>
      current.includes(name)
        ? current.filter((favorite) => favorite !== name)
        : [...current, name],
    );
  }

  return (
    <section aria-labelledby="vehicles-heading">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#627044]">
            Handpicked for you
          </p>
          <h2
            id="vehicles-heading"
            className="text-2xl font-semibold tracking-tight text-[#18210e] sm:text-3xl"
          >
            Explore vehicles
          </h2>
        </div>
        <p className="text-sm text-[#687064]">{vehicles.length} vehicles</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {vehicles.map((vehicle) => {
          const isFavorite = favorites.includes(vehicle.name);

          return (
            <Card
              key={vehicle.name}
              className="rounded-2xl border-0 bg-white shadow-[0_8px_28px_rgba(24,33,14,0.08)] ring-1 ring-[#e8ebe4] transition-shadow hover:shadow-[0_14px_36px_rgba(24,33,14,0.14)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#f2f3ef]">
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  fill
                  unoptimized
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  aria-label={
                    isFavorite
                      ? `Remove ${vehicle.name} from favorites`
                      : `Add ${vehicle.name} to favorites`
                  }
                  aria-pressed={isFavorite}
                  onClick={() => toggleFavorite(vehicle.name)}
                  className="absolute right-3 top-3 rounded-full bg-white/95 text-[#18210e] shadow-sm hover:bg-white"
                >
                  <Heart
                    className={isFavorite ? "fill-red-500 text-red-500" : ""}
                    aria-hidden="true"
                  />
                </Button>
              </div>
              <CardContent className="space-y-1.5 pt-4">
                <p className="text-xs font-medium text-muted-foreground">
                  {vehicle.year}
                </p>
                <CardTitle className="line-clamp-1 text-base font-semibold text-[#18210e]">
                  {vehicle.name}
                </CardTitle>
                <p className="pt-1 text-lg font-bold text-[#18210e]">
                  {vehicle.price}
                </p>
              </CardContent>
              <CardFooter className="border-0 bg-transparent px-4 pb-4 pt-2">
                <Button
                  type="button"
                  className="h-10 w-full rounded-xl bg-[#18210e] text-white hover:bg-[#33451d]"
                >
                  Buy now
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
