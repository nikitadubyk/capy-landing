import Image, { type ImageProps } from "next/image";

type LazyImageProps = Pick<
  ImageProps,
  "src" | "alt" | "sizes" | "width" | "height" | "fill" | "className"
>;

export function LazyImage({ alt, className = "", ...props }: LazyImageProps) {
  return (
    <Image
      {...props}
      alt={alt}
      loading="lazy"
      className={className ? `lazy-image ${className}` : "lazy-image"}
    />
  );
}
