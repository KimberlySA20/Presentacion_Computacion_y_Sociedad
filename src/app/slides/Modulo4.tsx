import { Bot, Compass, Handshake, Map, Smartphone } from 'lucide-react';

export function Modulo4() {
  return (
    <div className="w-full h-full overflow-auto p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-2 text-white flex items-center gap-3">
          <Map className="size-8 lg:size-10 text-cyan-400" />
          Modelo de negocio, usuario y MVP
        </h1>
        <p className="text-slate-300 text-base sm:text-lg mb-5 max-w-5xl">
          El proyecto no se queda en una idea: define cliente, ingresos, socios clave y una primera versión funcional de la plataforma.
        </p>

        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-6">
          <div className="rounded-xl border border-cyan-300/30 bg-cyan-500/15 p-5">
            <h2 className="text-white text-2xl mb-3">Mapa de empatía</h2>
            <div className="space-y-3 text-slate-200 text-sm sm:text-base">
              <p><span className="text-cyan-200">Piensa y siente:</span> quiere una experiencia auténtica, segura y organizada sin perder tiempo.</p>
              <p><span className="text-cyan-200">Ve:</span> información fragmentada, reseñas inconsistentes y plataformas globales poco localizadas.</p>
              <p><span className="text-cyan-200">Necesita:</span> confianza, pago seguro, personalización y conexión con proveedores locales.</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: Compass, title: 'Propuesta de valor', text: 'Planificación + reserva + pago en un solo flujo digital.' },
              { icon: Handshake, title: 'Socios clave', text: 'Proveedores turísticos, pasarelas de pago, nube, IA y entidades del sector.' },
              { icon: Smartphone, title: 'Canales', text: 'Web mobile-first, SEO/SEM, redes sociales, alianzas y futura app móvil.' },
              { icon: Bot, title: 'Relación con clientes', text: 'Autoservicio, chatbot con IA, soporte en línea y seguimiento postviaje.' },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl bg-white/10 border border-white/15 p-4">
                <Icon className="size-7 text-cyan-300 mb-3" />
                <h3 className="text-white text-xl mb-2">{title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-white/10 border border-white/15 p-5">
          <h2 className="text-cyan-200 text-2xl mb-3">MVP propuesto</h2>
          <div className="grid sm:grid-cols-4 gap-3 text-sm">
            {['Registro de turista y proveedor', 'Catálogo de actividades verificadas', 'Generador de itinerarios con IA', 'Reserva y pago seguro'].map((step) => (
              <div key={step} className="rounded-lg bg-slate-950/35 border border-white/10 px-4 py-3 text-slate-200">
                {step}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
