"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Bike,
  Building2,
  CalendarDays,
  Heart,
  Palette,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Filters } from "@/components/reui/filters/filters";
import {
  createFilterQuery,
  flattenFilterConditions,
} from "@/components/reui/filters/filters-query";
import type {
  FilterField,
  FilterOperator,
  FilterQuery,
} from "@/components/reui/filters/filters-types";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Card,
  CardContent,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";

type Vehicle = {
  name: string;
  make: string;
  model: string;
  color: string;
  year: number;
  mileage: string;
  price: string;
  image: string;
  alternateImage: string;
};

const usedVehicles: Vehicle[] = [
  {
    name: "Royal Enfield Classic 350",
    make: "Royal Enfield",
    model: "Classic 350",
    color: "Black",
    year: 2023,
    mileage: "8,200 km",
    price: "₹1,85,000",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=85&auto=format&fit=crop",
    alternateImage:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Honda H'ness CB350",
    make: "Honda",
    model: "H'ness CB350",
    color: "Red",
    year: 2022,
    mileage: "11,400 km",
    price: "₹1,72,000",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop",
    alternateImage:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Yamaha MT-15",
    make: "Yamaha",
    model: "MT-15",
    color: "Blue",
    year: 2024,
    mileage: "3,600 km",
    price: "₹1,58,000",
    image:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop",
    alternateImage:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "TVS Apache RTR 160",
    make: "TVS",
    model: "Apache RTR 160",
    color: "Black",
    year: 2023,
    mileage: "7,100 km",
    price: "₹1,12,000",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=85&auto=format&fit=crop&sat=-20",
    alternateImage:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "KTM Duke 200",
    make: "KTM",
    model: "Duke 200",
    color: "Orange",
    year: 2022,
    mileage: "9,500 km",
    price: "₹1,68,000",
    image:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop&hue=20",
    alternateImage:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Bajaj Pulsar N160",
    make: "Bajaj",
    model: "Pulsar N160",
    color: "Black",
    year: 2024,
    mileage: "2,800 km",
    price: "₹1,24,000",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop&sat=-35",
    alternateImage:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Suzuki Gixxer SF",
    make: "Suzuki",
    model: "Gixxer SF",
    color: "Blue",
    year: 2022,
    mileage: "12,000 km",
    price: "₹1,18,000",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=85&auto=format&fit=crop&hue=35",
    alternateImage:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Royal Enfield Hunter 350",
    make: "Royal Enfield",
    model: "Hunter 350",
    color: "Green",
    year: 2023,
    mileage: "6,300 km",
    price: "₹1,64,000",
    image:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop&sat=-25",
    alternateImage:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Hero Xpulse 200 4V",
    make: "Hero",
    model: "Xpulse 200 4V",
    color: "White",
    year: 2023,
    mileage: "5,900 km",
    price: "₹1,36,000",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop&hue=45",
    alternateImage:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Yamaha FZ-S FI",
    make: "Yamaha",
    model: "FZ-S FI",
    color: "Red",
    year: 2022,
    mileage: "10,200 km",
    price: "₹98,000",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=85&auto=format&fit=crop&sat=-45",
    alternateImage:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Kawasaki Ninja 300",
    make: "Kawasaki",
    model: "Ninja 300",
    color: "Green",
    year: 2021,
    mileage: "14,500 km",
    price: "₹2,65,000",
    image:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop&hue=80",
    alternateImage:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Ather 450X",
    make: "Ather",
    model: "450X",
    color: "White",
    year: 2024,
    mileage: "1,900 km",
    price: "₹1,28,000",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop&sat=-15",
    alternateImage:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop",
  },
];

const newEvVehicles: Vehicle[] = [
  {
    name: "Ather 450X",
    make: "Ather",
    model: "450X",
    color: "White",
    year: 2025,
    mileage: "New",
    price: "₹1,46,000",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop",
    alternateImage:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "TVS iQube",
    make: "TVS",
    model: "iQube",
    color: "White",
    year: 2025,
    mileage: "New",
    price: "₹1,18,000",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=85&auto=format&fit=crop",
    alternateImage:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Bajaj Chetak",
    make: "Bajaj",
    model: "Chetak",
    color: "Blue",
    year: 2025,
    mileage: "New",
    price: "₹1,22,000",
    image:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop",
    alternateImage:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Vida V2",
    make: "Hero",
    model: "Vida V2",
    color: "Red",
    year: 2025,
    mileage: "New",
    price: "₹96,000",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop&sat=-15",
    alternateImage:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Ola S1 Pro",
    make: "Ola Electric",
    model: "S1 Pro",
    color: "Green",
    year: 2025,
    mileage: "New",
    price: "₹1,35,000",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=85&auto=format&fit=crop&sat=-20",
    alternateImage:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop&hue=20",
  },
  {
    name: "Revolt RV400",
    make: "Revolt",
    model: "RV400",
    color: "Black",
    year: 2025,
    mileage: "New",
    price: "₹1,40,000",
    image:
      "https://images.unsplash.com/photo-1558980394-0c9b3d2c7a8d?w=900&q=85&auto=format&fit=crop&sat=-25",
    alternateImage:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=85&auto=format&fit=crop",
  },
];

const selectOperators: FilterOperator[] = [
  { value: "is", label: "is" },
];

const colorSwatches: Record<string, string> = {
  Black: "#171717",
  Blue: "#2563eb",
  Green: "#16a34a",
  Orange: "#f97316",
  Red: "#dc2626",
  White: "#f8fafc",
};

function createVehicleFilterFields(vehicles: Vehicle[]): FilterField[] {
  return [
    {
      id: "make",
      label: "Company",
      icon: <Building2 aria-hidden="true" />,
      type: "select",
      operators: selectOperators,
      defaultOperator: "is",
      options: [...new Set(vehicles.map((vehicle) => vehicle.make))]
        .sort()
        .map((make) => ({ value: make, label: make })),
    },
    {
      id: "model",
      label: "Model",
      icon: <Bike aria-hidden="true" />,
      type: "select",
      operators: selectOperators,
      defaultOperator: "is",
      options: [...new Set(vehicles.map((vehicle) => vehicle.model))]
        .sort()
        .map((model) => ({ value: model, label: model })),
    },
    {
      id: "year",
      label: "Year",
      icon: <CalendarDays aria-hidden="true" />,
      type: "select",
      operators: selectOperators,
      defaultOperator: "is",
      options: [...new Set(vehicles.map((vehicle) => vehicle.year))]
        .sort((first, second) => second - first)
        .map((year) => ({ value: String(year), label: String(year) })),
    },
    {
      id: "color",
      label: "Color",
      icon: <Palette aria-hidden="true" />,
      type: "select",
      operators: selectOperators,
      defaultOperator: "is",
      options: [...new Set(vehicles.map((vehicle) => vehicle.color))]
        .sort()
        .map((color) => ({
          value: color,
          label: color,
          icon: (
            <span
              aria-hidden="true"
              className="size-3 rounded-full border border-black/20"
              style={{ backgroundColor: colorSwatches[color] }}
            />
          ),
        })),
    },
  ];
}

type VehicleListingsProps = {
  inventory: "used" | "new-ev";
};

export default function VehicleListings({ inventory }: VehicleListingsProps) {
  const vehicles = inventory === "new-ev" ? newEvVehicles : usedVehicles;
  const headingId =
    inventory === "new-ev" ? "new-ev-heading" : "vehicles-heading";
  const heading =
    inventory === "new-ev"
      ? "Explore new electric bikes"
      : "Explore used motorbikes";
  const description =
    inventory === "new-ev"
      ? "Find your next electric ride by company, model, year, or color."
      : "Find your next pre-owned ride by company, model, year, or color.";
  const vehicleFilterFields = createVehicleFilterFields(vehicles);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterQuery, setFilterQuery] = useState<FilterQuery>(() =>
    createFilterQuery(),
  );

  function toggleFavorite(name: string) {
    setFavorites((current) =>
      current.includes(name)
        ? current.filter((favorite) => favorite !== name)
        : [...current, name],
    );
  }

  const search = searchTerm.trim().toLowerCase();
  const filterConditions = flattenFilterConditions(filterQuery);
  const filteredVehicles = vehicles
    .filter(
      (vehicle) =>
        (!search ||
          vehicle.make.toLowerCase().includes(search) ||
          vehicle.model.toLowerCase().includes(search)) &&
        filterConditions.every((condition) => {
          const value =
            condition.field === "make"
              ? vehicle.make
              : condition.field === "model"
                ? vehicle.model
                : condition.field === "year"
                  ? String(vehicle.year)
                  : condition.field === "color"
                    ? vehicle.color
                    : undefined;
          const selectedValue = condition.values[0];
          if (value === undefined || typeof selectedValue !== "string") {
            return false;
          }
          return condition.operator === "is_not"
            ? value !== selectedValue
            : value === selectedValue;
        }),
    )
    .sort((first, second) => second.year - first.year);
  const hasActiveFilters = Boolean(searchTerm || filterQuery.rules.length);

  return (
    <section
      aria-labelledby={headingId}
      className={`rounded-[2rem] p-5 sm:p-8 ${
        inventory === "used" ? "bg-[#f8efff]" : "bg-[#f6faec]"
      }`}
    >
      <div className="mb-5">
        <h2
          id={headingId}
          className={`text-2xl font-semibold tracking-tight sm:text-3xl ${
            inventory === "used" ? "text-black" : "text-[#18210e]"
          }`}
        >
          {heading}
        </h2>
        <p
          className={`mt-1 text-sm ${
            inventory === "used" ? "text-black" : "text-[#687064]"
          }`}
        >
          {description}
        </p>
      </div>

      <div className="relative mb-6 flex flex-col gap-3 md:flex-row md:items-center">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Search company or model</span>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 z-10 size-5 -translate-y-1/2"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path d="M0 0h24v24H0z" fill="none" />
            <path
              d="m21 21l-4.486-4.494M19 10.5a8.5 8.5 0 1 1-17 0a8.5 8.5 0 0 1 17 0Z"
              fill="none"
              stroke="#000000"
              strokeLinecap="round"
              strokeWidth="2"
            />
          </svg>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder={
              inventory === "new-ev"
                ? "Search model or company for new electric bikes"
                : "Search model or company for used bikes"
            }
            className="h-12 w-full rounded-3xl border border-white/80 bg-slate-200/55 pl-11 pr-4 text-sm text-[#20251c] shadow-[0_4px_16px_rgba(31,41,55,0.1),inset_0_1px_1px_rgba(255,255,255,0.95)] outline-none backdrop-blur-xl transition-shadow placeholder:text-[#70786d] focus-visible:ring-2 focus-visible:ring-slate-400/60"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(255, 255, 255, 0.72), rgba(226, 232, 240, 0.36)), radial-gradient(ellipse at 18% 0%, rgba(255, 255, 255, 0.9), transparent 58%)",
            }}
          />
        </label>
        <Button
          type="button"
          variant="outline"
          aria-label="Clear search and filters"
          title="Clear search and filters"
          disabled={!hasActiveFilters}
          onClick={() => {
            setSearchTerm("");
            setFilterQuery(createFilterQuery());
          }}
          className="h-11 w-full shrink-0 gap-2 rounded-3xl border border-white/80 bg-slate-200/55 px-4 text-[#20251c] shadow-[0_4px_16px_rgba(31,41,55,0.1),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-xl hover:bg-white/90 disabled:opacity-40 md:w-auto"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(255, 255, 255, 0.72), rgba(226, 232, 240, 0.36)), radial-gradient(ellipse at 18% 0%, rgba(255, 255, 255, 0.9), transparent 58%)",
          }}
        >
          <X aria-hidden="true" className="size-4" />
          <span>Clear</span>
        </Button>
        <Filters
          fields={vehicleFilterFields}
          query={filterQuery}
          onQueryChange={(query) => setFilterQuery(query)}
          className="min-w-0"
        />
      </div>

      <div
        id={`vehicle-listings-grid-${inventory}`}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {filteredVehicles.map((vehicle) => {
          const isFavorite = favorites.includes(vehicle.name);

          return (
            <Card
              key={vehicle.name}
              className="group/card relative overflow-hidden rounded-2xl border border-white/80 bg-white/60 p-0 shadow-[0_12px_36px_rgba(24,33,14,0.1),inset_0_1px_0_rgba(255,255,255,0.95)] ring-1 ring-inset ring-white/70 backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(24,33,14,0.16),inset_0_1px_0_rgba(255,255,255,1)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-white/80 via-slate-100/60 to-[#d6ff72]/35">
                <Carousel opts={{ loop: true }} className="absolute inset-0">
                  <CarouselContent className="ml-0 h-full">
                    {[vehicle.image, vehicle.alternateImage].map(
                      (image, index) => (
                        <CarouselItem
                          key={`${vehicle.name}-image-${index}`}
                          className="relative aspect-[4/3] pl-0"
                        >
                          <Image
                            src={image}
                            alt={`${vehicle.name}, image ${index + 1}`}
                            fill
                            unoptimized
                            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                            className="object-cover"
                          />
                        </CarouselItem>
                      ),
                    )}
                  </CarouselContent>
                  <CarouselPrevious
                    aria-label={`Previous image of ${vehicle.name}`}
                    className="left-2 top-1/2 z-10 h-8 w-8 -translate-y-1/2 border-white/40 bg-slate-950/55 text-white backdrop-blur-xl hover:bg-slate-800/80"
                  />
                  <CarouselNext
                    aria-label={`Next image of ${vehicle.name}`}
                    className="right-2 top-1/2 z-10 h-8 w-8 -translate-y-1/2 border-white/40 bg-slate-950/55 text-white backdrop-blur-xl hover:bg-slate-800/80"
                  />
                </Carousel>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-[#40ff00]/10"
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
                  className="absolute right-3 top-3 rounded-full border border-white/80 bg-white/65 text-[#18210e] shadow-[0_4px_14px_rgba(24,33,14,0.16),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-xl hover:bg-white/85"
                >
                  <Heart
                    className={isFavorite ? "fill-red-500 text-red-500" : ""}
                    aria-hidden="true"
                  />
                </Button>
              </div>
              <CardContent className="space-y-1.5 bg-gradient-to-br from-white/65 via-white/45 to-[#f3ffe1]/55 pt-4">
                <p className="text-xs font-medium text-muted-foreground">
                  {vehicle.year} · {vehicle.mileage}
                </p>
                <p className="text-xs font-semibold text-[#627044]">
                  {vehicle.make} · {vehicle.color}
                </p>
                <CardTitle className="line-clamp-1 text-base font-semibold text-[#18210e]">
                  {vehicle.model}
                </CardTitle>
                <p className="pt-1 text-lg font-bold text-[#18210e]">
                  {vehicle.price}
                </p>
              </CardContent>
              <CardFooter className="border-0 bg-white/35 px-4 pb-4 pt-2">
                <Button
                  type="button"
                  className="h-10 w-full rounded-xl border border-white/25 bg-slate-950 font-semibold text-white shadow-[0_6px_18px_rgba(15,23,42,0.32),inset_0_2px_2px_rgba(255,255,255,0.38),inset_0_-3px_4px_rgba(0,0,0,0.5)] backdrop-blur-xl transition hover:brightness-110 hover:shadow-[0_8px_22px_rgba(15,23,42,0.4),inset_0_2px_3px_rgba(255,255,255,0.48),inset_0_-3px_4px_rgba(0,0,0,0.55)]"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(255,255,255,0.24), rgba(255,255,255,0.04) 45%, rgba(0,0,0,0.28)), radial-gradient(ellipse at 18% 0%, rgba(255,255,255,0.32), transparent 58%), linear-gradient(135deg, #30343b, #090a0c 72%)",
                  }}
                >
                  Buy now
                </Button>
              </CardFooter>
            </Card>
          );
        })}
        {filteredVehicles.length === 0 && (
          <p className="col-span-full rounded-2xl border border-white/80 bg-slate-200/45 p-8 text-center text-sm text-[#687064] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95)]">
            No {inventory === "new-ev" ? "new electric bikes" : "used motorbikes"}{" "}
            match those filters. Try clearing or adjusting your search.
          </p>
        )}
      </div>
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          className={`group inline-flex min-h-12 items-center gap-3 rounded-full border px-5 py-2.5 text-sm font-semibold shadow-[0_10px_28px_rgba(24,33,14,0.12),inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_-1px_2px_rgba(148,163,184,0.16)] ring-1 ring-inset ring-white/60 backdrop-blur-2xl transition duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none ${
            inventory === "new-ev"
              ? "border-slate-300/75 bg-[#d6ff72] text-[#18210e] hover:bg-[#c5f04f] hover:shadow-[0_14px_32px_rgba(64,150,0,0.2)] focus-visible:outline-[#7cae00]"
              : "border-slate-300/75 bg-[#E9DBFC]/40 text-[#34214f] hover:bg-[#E9DBFC]/65 hover:shadow-[0_14px_32px_rgba(94,58,138,0.16),inset_0_1px_1px_rgba(255,255,255,1)] focus-visible:outline-[#B388EB]"
          }`}
          style={{
            backgroundImage:
              inventory === "new-ev"
                ? "linear-gradient(135deg, rgba(255,255,255,0.86), rgba(214,255,114,0.5)), radial-gradient(ellipse at 18% 0%, rgba(255,255,255,0.95), transparent 58%)"
                : "linear-gradient(135deg, rgba(255,255,255,0.86), rgba(233,219,252,0.5)), radial-gradient(ellipse at 18% 0%, rgba(255,255,255,0.95), transparent 58%)",
          }}
        >
          <span
            className={`grid size-8 place-items-center rounded-full border border-white/80 shadow-[0_3px_8px_rgba(94,58,138,0.2),inset_0_1px_1px_rgba(255,255,255,0.9)] transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none ${
              inventory === "new-ev"
                ? "bg-[#d6ff72] text-[#4f7400]"
                : "bg-gradient-to-br from-[#E9DBFC] to-[#B388EB] text-[#34214f]"
            }`}
          >
            <svg
              aria-hidden="true"
              className="size-5"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path d="M0 0h24v24H0z" fill="none" />
              <g fill="none">
                <path
                  fill="currentColor"
                  fillOpacity=".2"
                  d="M6 7a1 1 0 1 1 0-2a1 1 0 0 1 0 2m6 0a1 1 0 1 1 0-2a1 1 0 0 1 0 2m6 0a1 1 0 1 1 0-2a1 1 0 0 1 0 2M6 13a1 1 0 1 1 0-2a1 1 0 0 1 0 2m6 0a1 1 0 1 1 0-2a1 1 0 0 1 0 2m6 0a1 1 0 1 1 0-2a1 1 0 0 1 0 2M6 19a1 1 0 1 1 0-2a1 1 0 0 1 0 2m6 0a1 1 0 1 1 0-2a1 1 0 0 1 0 2m6 0a1 1 0 1 1 0-2a1 1 0 0 1 0 2"
                />
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 6a1 1 0 1 0 2 0a1 1 0 0 0-2 0m6 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m6 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0M5 12a1 1 0 1 0 2 0a1 1 0 0 0-2 0m6 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m6 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0M5 18a1 1 0 1 0 2 0a1 1 0 0 0-2 0m6 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m6 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0"
                />
              </g>
            </svg>
          </span>
          See more
        </button>
      </div>
    </section>
  );
}
