"use client";
import Image, { ImageProps } from "next/image";
import { useState, useEffect } from "react";

interface LazyImageProps extends Omit<ImageProps, "onLoad"> {
  fallbackSrc?: string;
}

export default function LazyImage({
  src,
  alt,
  fallbackSrc = "/Frame_Image.png",
  className,
  sizes,
  ...props
}: LazyImageProps) {
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc);

  useEffect(() => {
    if (src && src !== imgSrc) {
      setImgSrc(src);
    }
  }, [src, imgSrc]);

  return (
    <Image
      {...props}
      src={imgSrc}
      alt={alt || "Image"}
      sizes={sizes || (props.fill ? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" : undefined)}
      className={className || ""}
      onError={() => setImgSrc(fallbackSrc)}
    />
  );
}
