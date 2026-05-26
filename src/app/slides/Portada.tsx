import { Brain, MapPin, Plane, ShieldCheck } from 'lucide-react';

export function Portada() {
  return (
    <div className="w-full h-full relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      <div className="absolute inset-x-0 top-0 h-48 bg-cyan-500/10 blur-3xl" />
      <div className="relative z-10 h-full flex items-center px-6 sm:px-10 lg:px-16 py-8">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-cyan-200 text-sm mb-6">
              <Plane className="size-4" />
              Empresa formal + Computación y Sociedad
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-none mb-5">
              TripFlow
            </h1>
            <p className="text-2xl sm:text-3xl lg:text-4xl text-cyan-200 font-semibold mb-6">
              Costa Rica S.A.
            </p>
            <p className="text-lg sm:text-xl lg:text-2xl text-slate-200 leading-relaxed max-w-4xl">
              Plataforma TravelTech para planificar, personalizar y reservar experiencias turísticas con IA responsable.
            </p>
          </div>

          <div className="grid gap-4">
            {[
              { icon: Brain, title: 'IA con supervisión humana', text: 'Itinerarios, recomendaciones y soporte con controles de sesgo.' },
              { icon: ShieldCheck, title: 'Cumplimiento legal real', text: 'Datos personales, seguridad informática, CCSS, INS y Hacienda.' },
              { icon: MapPin, title: 'Valor social', text: 'Visibilidad para proveedores locales y turismo más responsable.' },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <Icon className="size-7 text-cyan-300 mb-3" />
                <h2 className="text-white text-xl mb-1">{title}</h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
