import ResilientImage from "@/components/ResilientImage";
import type { CommercialShot } from "@/lib/commercial-cases";

/** Imagen dentro de un marco: recorta desde arriba o muestra la pieza completa, según la captura. */
export function ShotImage({ shot, alt, sizes, preload = false }: { shot: CommercialShot; alt: string; sizes: string; preload?: boolean }) {
  return <ResilientImage src={shot.src} alt={alt} fill sizes={sizes} preload={preload} className="swc-img" style={{ objectFit: shot.fit, objectPosition: shot.fit === "cover" ? "top" : "center" }} />;
}

/** Marco de navegador (sin separadores: la barra se distingue por tono, no por línea). */
export function DesktopFrame({ children, bg }: { children: React.ReactNode; bg: string }) {
  return (
    <div className="swc-desk">
      <div className="swc-desk-bar" aria-hidden="true"><i /><i /><i /></div>
      <div className="swc-screen" style={{ background: bg }}>{children}</div>
    </div>
  );
}

/** Marco de teléfono. */
export function PhoneFrame({ children, bg }: { children: React.ReactNode; bg: string }) {
  return (
    <div className="swc-phone">
      <div className="swc-screen" style={{ background: bg }}>{children}</div>
      <span className="swc-phone-notch" aria-hidden="true" />
    </div>
  );
}
