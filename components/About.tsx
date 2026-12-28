export default function About() {
  return (
    <section id="sobre-mi" className="home-section home-container" aria-labelledby="about-heading">
      <div className="home-about-layout">
        <div className="home-section-heading"><p className="home-kicker">03 / Sobre mí</p><h2 id="about-heading">Una mirada de diseño.<br /><em>Distintos contextos.</em></h2></div>
        <div className="home-about-copy">
          <p>Soy Iván, Product Designer (UX/UI) y trabajo con IA aplicada al diseño y al producto. Busco sumarme a un equipo, full-time o part-time, para trabajar en productos, servicios y plataformas de distintos sectores.</p>
          <p>Mis casos de diseño incluyen SaaS B2B, fintech, CRM y sistemas de componentes. Son ejemplos de mi práctica: me interesa entender el problema, ordenar la información y diseñar interfaces claras.</p>
          <p>Lo que me diferencia es que no me quedo en el diseño: con IA (Claude y Claude Code) llevo mis ideas a productos que funcionan. Tengo publicada la web de pedidos de Gaara, un emprendimiento gastronómico de Chivilcoy, conectada a un sistema de gestión comercial que construyo para kioscos, almacenes y negocios chicos. También armé un panel propio que busca oportunidades e ideas, prepara borradores y publica solo lo que yo apruebo, y Freelancer CRM, el CRM que diseñé y construí como trabajo final de la Diplomatura en IA de la UBA, que empiezo a usar con mis proyectos freelance. Además armo automatizaciones con n8n.</p>
          <a href="#experiencia" className="home-text-link">Conocer mi recorrido</a>
        </div>
      </div>
      <div className="home-values">
        <div><span className="home-kicker">01</span><h3>Entender antes de resolver</h3><p>El contexto, las tareas y las restricciones orientan las decisiones.</p></div>
        <div><span className="home-kicker">02</span><h3>Pensar en sistemas</h3><p>Flujos, componentes y estados conectados, con documentación clara.</p></div>
        <div><span className="home-kicker">03</span><h3>Diseñar cerca de la ejecución</h3><p>Colaboración con desarrollo y revisión de lo que se lleva a la web.</p></div>
      </div>
    </section>
  );
}
