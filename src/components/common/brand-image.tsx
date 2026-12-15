"use client";

import { useState } from "react";
import { getImageUrl } from "@/lib/image-url";

interface BrandImageProps {
  src: string;
  alt: string;
}

export default function BrandImage({ src, alt }: BrandImageProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <img
      src={
        imageError || !src
          ? "/img/placeholder.webp"
          : getImageUrl(src)
      }
      alt={alt}
      className="size-full object-contain"
      onError={() => setImageError(true)}
    />
  );
}
