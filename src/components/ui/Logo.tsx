import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  className?: string;
}

/**
 * The Minimo wordmark, linking to the home page.
 * Two versions exist (ink for day mode, paper for night mode); CSS shows the right one.
 */
export default function Logo({ className = "h-6" }: LogoProps) {
  const size = { width: 150, height: 28, unoptimized: true as const, priority: true as const };

  return (
    <Link href="/" aria-label="Minimo - home" className="inline-flex shrink-0 items-center">
      <Image src="/images/logo.svg" alt="Minimo" {...size} className={`${className} w-auto dark:hidden`} />
      <Image src="/images/logo-dark.svg" alt="" {...size} className={`${className} hidden w-auto dark:block`} />
    </Link>
  );
}
