import { DesktopFrame, PhoneFrame, ShotImage } from "@/components/services/CaseDevices";
import type { CommercialCase } from "@/lib/commercial-cases";

/** Escenario del hero: computadora y celular superpuestos, con resplandor suave y atributos concretos de la web. */
export default function CaseStage({ item }: { item: CommercialCase }) {
  const { desktop, mobile } = item.stage;
  return (
    <div className="swc-stage">
      <span className="swc-glow" aria-hidden="true" />
      <div className="swc-stage-devices">
        <div className="swc-stage-desk"><DesktopFrame bg={desktop.bg}><ShotImage shot={desktop} alt={desktop.alt} sizes="(max-width: 899px) 90vw, 46vw" preload /></DesktopFrame></div>
        <div className="swc-stage-phone"><PhoneFrame bg={mobile.bg}><ShotImage shot={mobile} alt={mobile.alt} sizes="(max-width: 899px) 30vw, 14vw" /></PhoneFrame></div>
      </div>
      <ul className="swc-chips" aria-label="Atributos de la web">{item.chips.map((chip, i) => <li key={chip} className={`swc-chip swc-chip-${i + 1}`}><span aria-hidden="true" />{chip}</li>)}</ul>
    </div>
  );
}
