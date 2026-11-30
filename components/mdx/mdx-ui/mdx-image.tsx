"use client";

// components/mdx-image.tsx
import Image, { ImageProps } from "next/image";
import { useState } from "react";

type MDXImageProps = ImageProps & {
  alt: string; // force alt for accessibility
};

export function MDXImage({
  src,
  alt,
  width = 800,
  height = 450,
  className,
  onLoad,
  ...props
}: MDXImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <span className="my-6 block">
      <span className="relative block overflow-hidden rounded-lg bg-muted">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          data-cursor="invert"
          onLoad={(event) => {
            setLoaded(true);
            onLoad?.(event);
          }}
          className={`rounded-lg transition-opacity duration-[var(--duration-base)] ease-[var(--ease)] ${
            loaded ? "opacity-100" : "opacity-0"
          } ${className ?? ""}`}
          sizes="(max-width: 768px) 100vw, 800px"
          {...props}
        />
      </span>
    </span>
  );
}
