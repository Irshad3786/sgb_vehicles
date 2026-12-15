"use client";

import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Search } from "lucide-react";
import SpecularButton from "@/components/SpecularButton";

type VehicleType = "used" | "ev";

const formatBudget = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const choiceClass =
  "flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border-2 px-3 py-2 text-sm font-medium text-foreground transition hover:border-foreground/40 focus-within:ring-2 focus-within:ring-ring/50 focus-within:ring-offset-2";

export default function VehicleFinder() {
  const [vehicleType, setVehicleType] = useState<VehicleType | null>(null);
  const [budget, setBudget] = useState(150000);

  return (
    <section className="w-full max-w-[480px] lg:justify-self-start">
      <div
        className="relative overflow-hidden rounded-2xl border border-white/70 bg-slate-200/55 p-5 shadow-[0_18px_48px_rgba(31,41,55,0.14)] ring-1 ring-inset ring-white/80 backdrop-blur-2xl sm:p-6"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 18% 0%, rgba(255, 255, 255, 0.82), transparent 46%), radial-gradient(circle at 100% 100%, rgba(203, 213, 225, 0.16), transparent 36%), repeating-linear-gradient(135deg, rgba(71, 85, 105, 0.018) 0px, rgba(71, 85, 105, 0.018) 1px, transparent 1px, transparent 10px)",
        }}
      >
        <h1 className="mb-6 text-2xl font-semibold tracking-tight text-[#18210e] sm:text-3xl">
          Find the right bike
        </h1>

        <div className="space-y-5">
          <fieldset>
            <legend className="mb-2.5 text-sm font-semibold text-[#242424]">
              Bike type
            </legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {([
                ["used", "Used motorbikes"],
                ["ev", "New electric bikes"],
              ] as const).map(([type, label]) => (
                <label
                  key={type}
                  className={`${choiceClass} ${
                    vehicleType === type
                      ? "border-primary bg-muted shadow-sm"
                      : "border-border bg-background"
                  }`}
                >
                  <input
                    className="h-4 w-4 shrink-0 accent-primary"
                    type="radio"
                    name="vehicleType"
                    value={type}
                    checked={vehicleType === type}
                    onChange={() => setVehicleType(type)}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2.5 text-sm font-semibold text-[#242424]">
              Budget
            </legend>
            <div className="mb-3 flex items-center justify-end rounded-lg bg-[#f7f8f5] px-3 py-2">
              <output className="text-base font-semibold text-[#18210e]">
                {formatBudget.format(budget)}
              </output>
            </div>
            <Slider
              aria-label="Maximum budget"
              min={0}
              max={300000}
              step={5000}
              value={[budget]}
              onValueChange={(values) =>
                setBudget(
                  typeof values === "number" ? values : (values[0] ?? budget),
                )
              }
            />
            <div className="mt-2 flex justify-between text-xs font-semibold text-[#687064]">
              <span className="rounded-full bg-[#f7f8f5] px-2.5 py-1">
                ₹0
              </span>
              <span className="rounded-full bg-[#E9DBFC] px-2.5 py-1 text-[#34214f]">
                ₹3 lakh
              </span>
            </div>
          </fieldset>

          <SpecularButton
            type="button"
            size="lg"
            radius={18}
            tint="#000000"
            tintOpacity={1}
            textColor="#f5f5f5"
            lineColor="#ffffff"
            baseColor="#000000"
            intensity={1}
            idleIntensity={0.35}
            shineSize={10}
            shineFade={34}
            thickness={1.2}
            glow={1}
            followMouse
            proximity={250}
            className="w-full"
          >
            <Search className="size-4" aria-hidden="true" />
            Search
          </SpecularButton>
        </div>
      </div>
    </section>
  );
}
