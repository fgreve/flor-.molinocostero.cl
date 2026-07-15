export default function HomePage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <section className="mb-12">
        <p className="text-sm text-primary uppercase tracking-wide mb-4 font-semibold">Ecosistema Molino Costero</p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6 leading-tight">
          Flor de Cannabis Medicinal
        </h1>
        <p className="text-lg text-text-primary/80 leading-relaxed">
          Los productos de esta categoria son formatos de cannabis medicinal con perfil farmacocinetico y experiencia de uso propios. En este portal explicamos como se fabrican, que buscar en la etiqueta, la importancia del certificado de analisis y las consideraciones de dosis. Todo bajo el estandar de calidad que promueve el ecosistema Molino Costero.
        </p>
      </section>

      <section className="mb-12">
        <div className="bg-primary/5 border-l-4 border-primary rounded-r-xl p-6">
          <p className="text-sm font-semibold text-text-primary mb-3">En resumen:</p>
          <ul className="text-sm text-text-primary/80 space-y-2 list-disc pl-5">
            <li>Certificado de analisis (COA) por lote es indispensable: cannabinoides, terpenos, residuos.</li>
            <li>Etiqueta debe declarar potencia (mg de CBD/THC por unidad) y fecha de vencimiento.</li>
            <li>Almacenamiento en lugar fresco, seco y protegido de la luz.</li>
            <li>Estandares de calidad: GMP, GPP, HPLC como referencia.</li>
            <li>Trazabilidad seed-to-patient con plataformas como Trazagrow.</li>
            <li>Requiere receta medica magistral o retenida en Chile.</li>
          </ul>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-heading text-2xl font-bold text-text-primary mb-4">
          &iquest;Que encontraras en este portal?
        </h2>
        <p className="text-base text-text-primary/80 leading-relaxed mb-4">
          Guias basadas en evidencia, respuestas concretas a preguntas frecuentes y consideraciones practicas
          adaptadas al contexto chileno y latinoamericano. Actualizamos el contenido regularmente con la mejor
          informacion disponible.
        </p>
        <p className="text-base text-text-primary/80 leading-relaxed">
          Este portal es parte del ecosistema de <a href="https://molinocostero.cl/" target="_blank" rel="noopener noreferrer" className="underline text-primary hover:text-accent">Molino Costero</a>, asociacion de cultivo colectivo con estandares GPP y trazabilidad seed-to-patient. El registro inmutable de cada lote se apoya en <a href="https://trazagrow.com/" target="_blank" rel="noopener noreferrer" className="underline text-primary hover:text-accent">Trazagrow</a>.
        </p>
      </section>

      <footer className="border-t border-primary/10 pt-8 mt-16 text-sm text-text-primary/60">
        <p>Contenido revisado por el Comite Editorial Molino Costero &middot; Ultima actualizacion: 2026-07-14</p>
        <p className="mt-2">
          <a href="https://molinocostero.cl/" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">molinocostero.cl</a>
           &middot; 
          <a href="/faq" className="underline hover:text-primary">FAQ</a>
           &middot; 
          <a href="/sobre-nosotros" className="underline hover:text-primary">Sobre nosotros</a>
        </p>
      </footer>
    </main>
  );
}
