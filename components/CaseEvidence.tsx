"use client";

import { useState } from "react";
import ResilientImage from "@/components/ResilientImage";
import CaseLightbox, { type LightboxAsset } from "@/components/CaseLightbox";

/** Vista previa + ampliación de una evidencia. `variant` solo conserva el prefijo de diseño de cada caso. */
export default function CaseEvidence({ asset, caption, describedBy, priority = false, variant, sizes }: {
  asset: LightboxAsset;
  caption?: string;
  describedBy?: string;
  priority?: boolean;
  variant: "fintech" | "fl" | "mb" | "pending";
  sizes?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={`${variant}-image-trigger`} onClick={() => setOpen(true)}
        aria-label={`Ampliar: ${asset.title}`} aria-haspopup="dialog" aria-describedby={describedBy}>
        <ResilientImage src={asset.src} alt={asset.alt} width={asset.width} height={asset.height} preload={priority}
          sizes={sizes ?? "(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 80vw, 1320px"} unoptimized />
        <span className={`${variant}-enlarge`} aria-hidden="true">Ampliar ↗</span>
      </button>
      <CaseLightbox open={open} onClose={() => setOpen(false)} asset={asset} caption={caption} />
    </>
  );
}
