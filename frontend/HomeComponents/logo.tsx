import Image from "next/image";
import Link from "next/link";

const logoSizes = {
  sm: {
    imageWidth: 39,
    imageHeight: 26,
    imageClass: "h-[26px] w-[39px]",
    brand: "text-xl",
    divider: "mx-2",
    label: "text-[9px]",
  },
  md: {
    imageWidth: 60,
    imageHeight: 40,
    imageClass: "h-6 w-9 sm:h-[40px] sm:w-[60px]",
    brand: "text-lg sm:text-3xl",
    divider: "mx-1.5 sm:mx-2.5",
    label: "text-[8px] sm:text-[13px]",
  },
  lg: {
    imageWidth: 75,
    imageHeight: 50,
    imageClass: "h-[50px] w-[75px]",
    brand: "text-4xl",
    divider: "mx-3",
    label: "text-sm",
  },
} as const;

type LogoProps = {
  size?: keyof typeof logoSizes;
};

export default function Logo({ size = "md" }: LogoProps) {
  const styles = logoSizes[size];

  return (
    <Link
      className="flex shrink-0 items-center gap-0 text-[#141711]"
      href="/"
      aria-label="SGB Motors home"
    >
      <Image
        src="/logo.svg"
        alt=""
        width={styles.imageWidth}
        height={styles.imageHeight}
        className={styles.imageClass}
        priority
      />
      <span
        className={`font-[family-name:var(--font-inter)] ${styles.brand} font-semibold tracking-[-0.06em]`}
      >
        SGB
      </span>
      <span className={`${styles.divider} text-[#dce0d7]`} aria-hidden="true">
        |
      </span>
      <span
        className={`font-[family-name:var(--font-inter)] ${styles.label} font-semibold tracking-[0.2em] text-[#687064]`}
      >
        Vehicles
      </span>
    </Link>
  );
}
