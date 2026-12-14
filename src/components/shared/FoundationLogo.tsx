import Image from "next/image";
import Link from "next/link";

export default function FoundationLogo() {
  return (
    <Link
      href="/"
      aria-label="Raphanelle Foundation home"
      className="flex h-12 w-[150px] shrink-0 items-center sm:h-[60px] sm:w-[180px] lg:h-[65px] lg:w-[200px] 2xl:h-[75px] 2xl:w-[220px]"
    >
      <Image
        src="/images/logo/Raphanelle.png"
        alt="Raphanelle Foundation"
        width={1254}
        height={1254}
        sizes="(max-width: 639px) 150px, (max-width: 1023px) 180px, (max-width: 1535px) 200px, 220px"
        className="h-full w-full object-contain"
        priority
      />
    </Link>
  );
}
