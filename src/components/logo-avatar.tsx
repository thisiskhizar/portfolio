"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface LogoAvatarProps {
  src?: string;
  alt: string;
  className?: string;
}

export function LogoAvatar({ src, alt, className }: LogoAvatarProps) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div
        className={cn(
          "size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none",
          className
        )}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={40}
      height={40}
      className={cn(
        "size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain bg-white flex-none",
        className
      )}
      onError={() => setImageError(true)}
    />
  );
}
