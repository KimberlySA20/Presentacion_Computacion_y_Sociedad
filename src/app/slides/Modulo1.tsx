import { Building2, CircleDollarSign, Route, Users } from 'lucide-react';

export function Modulo1() {
  return (
    <div className="w-full h-full overflow-auto p-5 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-3 text-white flex items-center gap-3">
          <Building2 className="size-8 lg:size-10 text-cyan-400" />
          Empresa y propuesta de valor
        </h1>
        <p className="text-slate-300 text-base sm:text-lg mb-8 max-w-5xl">
          TripFlow centraliza la planificación, reserva y pago de actividades turísticas en Costa Rica, conectando turistas digitales con proveedores locales.
        </p>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-6">
          <div className="rounded-xl border border-cyan-300/30 bg-cyan-500/15 p-6">
            <h2 className="text-cyan-200 text-2xl mb-4">La necesidad</h2>
            <div className="space-y-4 text-slate-200">
              <p>Los turistas comparan información dispersa, pagos separados, reseñas inconsistentes y barreras de idioma.</p>
              <p>Los proveedores pequeños dependen de redes sociales o plataformas globales donde compiten con poca visibilidad.</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: Route, title: 'Itinerarios personalizados', text: 'Según fechas, presupuesto, ubicación, preferencias y ritmo de viaje.' },
              { icon: CircleDollarSign, title: 'Reservas y pagos', text: 'Confirmación dentro del mismo entorno digital, con menos fricción.' },
              { icon: Users, title: 'Marketplace local', text: 'Registro de guías, hoteles, tours y experiencias con planes accesibles.' },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl bg-white/10 border border-white/15 p-5">
                <Icon className="size-8 text-cyan-300 mb-4" />
                <h3 className="text-white text-xl mb-2">{title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-blue-300/30 bg-blue-500/15 p-6">
          <h2 className="text-white text-2xl mb-3">Tesis del proyecto</h2>
          <p className="text-slate-200 text-lg leading-relaxed">
            La empresa solo es viable si combina eficiencia digital con confianza: protección de datos, IA transparente, empleo formal y beneficios reales para proveedores turísticos locales.
          </p>
        </div>
      </div>
    </div>
  );
}
