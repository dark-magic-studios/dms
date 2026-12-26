import Image from "next/image";

type LogoSlotProps = {
  src: string;
  alt: string;
  solidity?: number;
  threshold?: number;
  className?: string;
  preload?: boolean;
};

/** A logo the glyph field can take apart. On its own it is just the logo. */
const LogoSlot = ({
  src,
  alt,
  solidity = 1,
  threshold = 0,
  className = "",
  preload = false,
}: LogoSlotProps) => (
  <div
    className={`logo-slot ${className}`}
    data-logo={src}
    data-solidity={solidity}
    data-threshold={threshold}
  >
    <Image src={src} alt={alt} width={720} height={720} unoptimized preload={preload} />
  </div>
);

export default LogoSlot;
