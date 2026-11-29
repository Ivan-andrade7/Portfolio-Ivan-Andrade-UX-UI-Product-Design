"use client";

import { useId, useState } from "react";
import ResilientImage from "@/components/ResilientImage";

interface CompareAsset { src: string; width: number; height: number; alt: string; }

/**
 * Comparador Antes / Después: la segunda imagen se revela con clip-path según un control deslizante accesible
 * (input range, teclado y lector de pantalla). Sin JS o con movimiento reducido las dos imágenes quedan apiladas.
 * Solo se usa con dos piezas reales de un mismo elemento, nunca con material inventado.
 */
export default function CaseCompare({ before, after, beforeLabel, afterLabel, caption }: {
  before: CompareAsset; after: CompareAsset; beforeLabel: string; afterLabel: string; caption: string;
}) {
  const [position, setPosition] = useState(50);
  const id = useId();
  return (
    <figure className="case-compare" style={{ "--compare": `${position}%` } as React.CSSProperties}>
      <div className="case-compare-stage" data-ratio={`${before.width} / ${Math.max(before.height, after.height)}`} style={{ aspectRatio: `${before.width} / ${Math.max(before.height, after.height)}` }}>
        <ResilientImage src={before.src} alt={before.alt} width={before.width} height={before.height} sizes="(max-width: 1023px) 100vw, 1100px" unoptimized className="case-compare-image" />
        <div className="case-compare-after" aria-hidden="false">
          <ResilientImage src={after.src} alt={after.alt} width={after.width} height={after.height} sizes="(max-width: 1023px) 100vw, 1100px" unoptimized className="case-compare-image" />
        </div>
        <span className="case-compare-tag" data-side="before">{beforeLabel}</span>
        <span className="case-compare-tag" data-side="after">{afterLabel}</span>
        <span className="case-compare-handle" aria-hidden="true" />
      </div>
      <label className="case-compare-control" htmlFor={id}>
        <span>Deslizá para comparar</span>
        <input id={id} type="range" min={0} max={100} step={1} value={position} onChange={event => setPosition(Number(event.target.value))}
          aria-valuetext={`${position}% de ${afterLabel}`} />
      </label>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
