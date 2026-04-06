"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type ResilientImageProps = Omit<ImageProps, "src"> & {
  src?: string | null;
};

const FALLBACK_IMAGE = "/placeholder-product.svg";

export function ResilientImage({ src, alt, ...props }: ResilientImageProps) {
  const [imageSource, setImageSource] = useState(src || FALLBACK_IMAGE);

  return (
    <Image
      {...props}
      src={imageSource}
      alt={alt}
      onError={() => {
        if (imageSource !== FALLBACK_IMAGE) {
          setImageSource(FALLBACK_IMAGE);
        }
      }}
    />
  );
}
