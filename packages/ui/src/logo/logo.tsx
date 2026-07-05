import Image from "next/image";

type LogoProps = {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
};

export function Logo({
  width = 320,
  height = 80,
  src,
}: LogoProps) {
  return (
    <Image
      src={src}
      alt="Ukkasha's Perfume Boutique"
      width={width}
      height={height}
      priority
    />
  );
}