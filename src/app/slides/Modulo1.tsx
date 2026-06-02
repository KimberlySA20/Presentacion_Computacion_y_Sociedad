import { Building2, Lightbulb, MapPinned, Users } from 'lucide-react';

export function Modulo1() {
  return (
    <div className="w-full h-full overflow-auto p-6 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-8 text-white flex items-center gap-3">
          <Building2 className="size-9 text-cyan-300 flex-shrink-0" />
          Empresa y propuesta de valor
        </h1>

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 sm:p-8 border border-white/20">
            <h2 className="text-2xl text-cyan-200 mb-4">TripFlow Costa Rica S.A.</h2>
            <p className="text-slate-100 text-lg leading-relaxed">
              Empresa tecnológica orientada al turismo que centraliza la planificación,
              personalización, reserva y pago de experiencias en Costa Rica desde un solo entorno digital.
            </p>
            <p className="text-slate-300 leading-relaxed mt-4">
              El usuario ingresa preferencias como actividades, presupuesto, ubicación y fechas.
              A partir de esos datos, la plataforma genera itinerarios personalizados y conecta la demanda turística con proveedores locales verificados.
            </p>
          </div>

          <div className="grid gap-4">
            <div className="bg-sky-500/15 rounded-lg p-6 border border-sky-300/25">
              <div className="flex items-center gap-3 text-cyan-200 mb-2">
                <MapPinned className="size-6" />
                <h3 className="text-xl">Sector</h3>
              </div>
              <p className="text-white text-lg">Turismo, con enfoque TravelTech.</p>
            </div>

            <div className="bg-emerald-500/15 rounded-lg p-6 border border-emerald-300/25">
              <div className="flex items-center gap-3 text-emerald-200 mb-2">
                <Users className="size-6" />
                <h3 className="text-xl">Audiencia</h3>
              </div>
              <p className="text-slate-100">
                Turistas internacionales, viajeros independientes, guías, hoteles, operadores de tours y empresas turísticas locales.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 rounded-lg p-6 sm:p-8 border border-cyan-300/30">
          <h2 className="text-2xl text-white mb-3 flex items-center gap-3">
            <Lightbulb className="size-7 text-amber-300" />
            Valor principal
          </h2>
          <p className="text-slate-100 text-lg leading-relaxed">
            TripFlow reduce la fragmentación del viaje: menos búsquedas dispersas, más confianza,
            pagos integrados y recomendaciones adaptadas al usuario, generando valor para el turista y para proveedores costarricenses con menor visibilidad digital.
          </p>
        </div>
      </div>
    </div>
  );
}
