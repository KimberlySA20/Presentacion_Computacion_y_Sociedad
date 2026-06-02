import { MapPin, Plane, Sparkles } from 'lucide-react';

export function Portada() {
  return (
    <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(14,165,233,0.28),transparent_34%),radial-gradient(circle_at_78%_18%,rgba(34,197,94,0.18),transparent_28%),linear-gradient(135deg,#020617,#082f49_48%,#0f172a)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/80 to-transparent" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-center gap-3 text-sky-200 mb-6">
          <MapPin className="size-5" />
          <span className="text-sm sm:text-base uppercase tracking-[0.18em]">Costa Rica · TravelTech</span>
          <Plane className="size-5" />
        </div>

        <h1 className="text-center text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-bold leading-none">
          TripFlow
        </h1>
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl mt-5 text-cyan-200 font-semibold">
          Costa Rica S.A.
        </h2>

        <p className="text-center text-lg sm:text-xl md:text-2xl text-slate-200 leading-relaxed max-w-4xl mx-auto mt-8">
          Plataforma digital para planificar, personalizar y reservar experiencias turísticas con inteligencia artificial.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm sm:text-base text-slate-100">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-2 backdrop-blur-sm">
            <Sparkles className="size-4 text-cyan-300" />
            Computación y Sociedad
          </span>
          <span className="rounded-full bg-white/10 border border-white/15 px-4 py-2 backdrop-blur-sm">
            Creación de Empresa Formal en Costa Rica
          </span>
        </div>
      </div>
    </div>
  );
}
