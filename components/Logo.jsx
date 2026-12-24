import Link from "next/link";
import Image from "next/image";

const Logo = () => {
  return (
    <Link
      href="/"
      className="flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      aria-label="Tayyab Cheema — home"
    >
      <Image
        src="/tayyab.svg"
        width={44}
        height={44}
        priority
        alt=""
        className="h-11 w-11 rounded-full"
      />
      <span className="flex flex-col leading-none">
        <span className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
          Tayyab Cheema
        </span>
        <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground sm:text-[10px]">
          IT Support Engineer
        </span>
      </span>
    </Link>
  );
};

export default Logo;
