"use client";

import { usePathname } from "next/navigation";
import { Bike, Home, Info, ShoppingCart, Tag, Wrench, Zap } from "lucide-react";
import Logo from "./logo";
import PillNav from "../components/PillNav";

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <div className="relative z-10 bg-white">
      <header className="flex min-h-[82px] flex-wrap items-center gap-x-1 gap-y-3 px-6 py-4 sm:gap-x-4 sm:px-[6vw] xl:flex-nowrap xl:px-[4vw] 2xl:px-[6vw]">
        <div className="ml-8 sm:ml-0 sm:max-[769px]:ml-4">
          <Logo />
        </div>

      <PillNav
        className="order-4 w-full justify-center lg:order-1 lg:w-auto xl:order-none data-[collapsed]:absolute data-[collapsed]:left-0 data-[collapsed]:right-0 data-[collapsed]:top-4 data-[collapsed]:z-20 data-[collapsed]:pl-4"
        items={[
          { label: "Home", href: "/", icon: <Home aria-hidden="true" /> },
          { label: "New EV", href: "#new-ev-heading", icon: <Zap aria-hidden="true" /> },
          { label: "Used Vehicles", href: "#vehicles-heading", icon: <Bike aria-hidden="true" /> },
          { label: "About", href: "#about", icon: <Info aria-hidden="true" /> },
          { label: "Services", href: "#services", icon: <Wrench aria-hidden="true" /> },
        ]}
        activeHref={pathname || "/"}
        theme="light"
        itemStyle="pill"
        hoverEffect="fill"
        indicator="dot"
        layout="split"
        surface="none"
        size="sm"
        highlightColor="#000000"
        bounce={0.3}
        stretch={0.5}
        collapse="tablet"
        intro
        ariaLabel="Main navigation"
        style={{
          "--pn-item-gap": "6px",
          "--pn-tile":
            "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.96) 18%, rgba(255,255,255,0.68) 48%, rgba(226,232,240,0.82) 100%), radial-gradient(ellipse at 50% -20%, rgba(255,255,255,1) 0%, rgba(255,255,255,0.78) 32%, transparent 68%), linear-gradient(110deg, transparent 0%, rgba(255,255,255,0.3) 38%, transparent 62%)",
          "--pn-tile-rim":
            "inset 0 1px 0 rgba(255,255,255,1), inset 0 0 0 1px rgba(255,255,255,0.9), inset 0 -2px 3px rgba(148,163,184,0.22), 0 6px 12px -4px rgba(31,41,55,0.22)",
        }}
      />

      <div className="order-5 flex w-full justify-center gap-3 sm:hidden">
        <a
          className="font-[family-name:var(--font-inter)] inline-flex min-h-11 items-center gap-2 rounded-full border border-white/85 bg-gradient-to-br from-[#E9DBFC] via-[#E9DBFC] to-[#B388EB] px-5 text-base font-semibold text-[#34214f] shadow-[0_8px_20px_rgba(179,136,235,0.28),inset_0_2px_2px_rgba(255,255,255,0.9),inset_0_-2px_3px_rgba(94,58,138,0.16)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(179,136,235,0.38),inset_0_2px_2px_rgba(255,255,255,0.95)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B388EB]"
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
          className="font-[family-name:var(--font-inter)] inline-flex min-h-11 items-center gap-2 rounded-full border border-white/80 bg-gradient-to-br from-[#d6ff72] via-[#b0ff1c] to-[#40ff00] px-5 text-base font-semibold text-[#18210e] shadow-[0_8px_20px_rgba(64,255,0,0.24),inset_0_2px_2px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(64,150,0,0.18)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(64,255,0,0.32),inset_0_2px_2px_rgba(255,255,255,0.85)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40ff00]"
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

      <form
        className="order-3 flex h-11 min-w-full flex-1 items-center rounded-full border border-white/80 bg-slate-200/55 p-1 shadow-[0_4px_16px_rgba(31,41,55,0.1),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-xl transition focus-within:shadow-[0_0_0_3px_rgba(100,116,139,0.14)] xl:order-none xl:min-w-0"
        action="/"
        method="get"
        role="search"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.72), rgba(226, 232, 240, 0.36)), radial-gradient(ellipse at 18% 0%, rgba(255, 255, 255, 0.9), transparent 58%)",
        }}
      >
        <label
          className="flex min-w-0 flex-1 self-stretch items-center gap-3 px-3"
          htmlFor="car-search"
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-[#858b80]"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
          >
            <path d="M0 0h24v24H0z" fill="none" stroke="none" />
            <path d="m21 21l-4.486-4.494M19 10.5a8.5 8.5 0 1 1-17 0a8.5 8.5 0 0 1 17 0Z" />
          </svg>
          <input
            className="min-w-0 flex-1 bg-transparent text-md text-[#20251c] outline-none placeholder:text-[#858b80]"
            id="car-search"
            name="q"
            type="search"
            aria-label="Search cars by make or model"
            placeholder="Search make or model"
          />
        </label>
        <button
          className="rounded-full cursor-pointer border border-white/70 bg-gradient-to-r from-[#b0ff1c] to-[#40ff00] px-4 py-2 font-[family-name:var(--font-inter)] text-xs font-semibold text-[#18210e] shadow-[0_3px_10px_rgba(64,255,0,0.2),inset_0_1px_1px_rgba(255,255,255,0.55)] transition hover:brightness-95"
          type="submit"
        >
          Search
        </button>
      </form>

      <div
        className="order-2 ml-auto flex shrink-0 items-center gap-4 xl:order-none"
        id="account-actions"
      >
        <a
          className="font-nunito flex items-center gap-1 rounded-full border border-[#B388EB]/20 bg-[#E9DBFC]/35 px-2 py-1.5 text-xs font-normal text-[#242424] transition-colors hover:bg-[#E9DBFC]/55 sm:gap-2 sm:px-3 sm:py-2 sm:text-sm md:px-4 md:py-2.5 md:text-base lg:px-5 lg:py-3"
          href="#account-actions"
        >
          <svg className="h-4 w-4 md:h-5 md:w-5" xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 16 16">
	<path d="M0 0h16v16H0z" fill="none" />
	<g fill="currentColor">
		<path d="M11 6a3 3 0 1 1-6 0a3 3 0 0 1 6 0" />
		<path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1" />
	</g>
</svg>

          Login / Register
        </a>
        </div>
      </header>
    </div>
  );
}
