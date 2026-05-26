import { Brain, Cloud, CreditCard, Database, Server, Shield } from 'lucide-react';

export function Modulo6() {
  const layers = [
    ['Frontend', 'Next.js + TypeScript', Server],
    ['Backend', 'Node.js + Supabase', Database],
    ['IA / LLM', 'OpenAI API / Anthropic API', Brain],
    ['Hosting', 'Vercel + Supabase Cloud', Cloud],
    ['Pagos', 'Stripe + SINPE Móvil', CreditCard],
    ['Seguridad', 'Cloudflare + controles internos', Shield],
  ];

  return (
    <div className="w-full h-full overflow-auto p-5 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-3 text-white flex items-center gap-3">
          <Brain className="size-8 lg:size-10 text-cyan-400" />
          Tecnología e IA: utilidad con responsabilidad
        </h1>
        <p className="text-slate-300 text-base sm:text-lg mb-8 max-w-5xl">
          La IA no se presenta como magia: se usa para tareas concretas y con controles humanos, legales y técnicos.
        </p>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-6">
          <div className="rounded-xl border border-cyan-300/30 bg-cyan-500/15 p-6">
            <h2 className="text-white text-2xl mb-4">Procesos donde se usa IA</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {['Generación de itinerarios', 'Recomendaciones por preferencias', 'Búsqueda semántica', 'Asistente conversacional', 'Optimización de rutas', 'Moderación de reseñas'].map((item) => (
                <div key={item} className="rounded-lg bg-slate-950/35 border border-white/10 px-4 py-3 text-slate-200 text-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/10 p-6">
            <h2 className="text-cyan-200 text-2xl mb-4">Datos que alimentan el sistema</h2>
            <p className="text-slate-200 leading-relaxed mb-4">
              Preferencias, fechas, presupuesto, ubicación, historial de reservas, patrones de búsqueda y datos verificados de proveedores.
            </p>
            <div className="rounded-lg border border-yellow-300/30 bg-yellow-500/15 p-4 text-yellow-100">
              Estos datos requieren consentimiento informado, minimización, seguridad y explicación clara al usuario.
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6">
          {layers.map(([name, tech, Icon]) => (
            <div key={name} className="rounded-xl bg-white/10 border border-white/15 p-4">
              <Icon className="size-6 text-cyan-300 mb-3" />
              <h3 className="text-white mb-1">{name}</h3>
              <p className="text-slate-300 text-xs leading-relaxed">{tech}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
