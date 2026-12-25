import Image from "next/image";

interface ThemedImageProps {
  light: string;
  dark: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  fetchPriority?: "high";
}

// One picture per theme. Both stay lazy, so the browser downloads only the one on display.
export default function ThemedImage({ light, dark, className = "", ...image }: ThemedImageProps) {
  return (
    <>
      <Image src={light} {...image} alt={image.alt} className={`dark:hidden ${className}`} />
      <Image src={dark} {...image} alt={image.alt} className={`hidden dark:block ${className}`} />
    </>
  );
}
