import Image from "next/image";

/**
 * A photo, resized and converted (AVIF/WebP) by Next.js for each screen.
 * The CSS sizes every photo, so width/height only give the aspect ratio.
 * `sizes` tells the browser how wide the photo shows, so phones get a small file.
 * `hero` marks the first big photo on a page: fetched straight away instead of lazily.
 */
export default function Pic({
  src, alt = "", sizes = "100vw", hero = false, width = 1600, height = 1067, className,
}: { src: string; alt?: string; sizes?: string; hero?: boolean; width?: number; height?: number; className?: string }) {
  return (
    <Image
      src={src} alt={alt} sizes={sizes} width={width} height={height} className={className}
      loading={hero ? "eager" : "lazy"} fetchPriority={hero ? "high" : undefined}
    />
  );
}
