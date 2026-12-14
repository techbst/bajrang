"use client";

import { useState } from "react";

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
          : `${process.env.NEXT_PUBLIC_BACKEND_URL}/${src}`
      }
      alt={alt}
      className="size-full object-contain"
      onError={() => setImageError(true)}
    />
  );
}