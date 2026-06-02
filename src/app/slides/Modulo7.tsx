import { Bot, Brain, Cloud, Database, Route, Shield, Sparkles, type LucideIcon } from 'lucide-react';

const productAi = [
  ['Itinerarios', 'LLM con preferencias, fechas y presupuesto'],
  ['Recomendaciones', 'Filtrado colaborativo + embeddings'],
  ['Búsqueda semántica', 'pgvector sobre actividades turísticas'],
  ['Asistente conversacional', 'Cambios, dudas y soporte de reserva'],
  ['Optimización de rutas', 'Horarios, clima y traslados'],
];

export function Modulo7() {
  return (
    <div className="w-full h-full overflow-auto p-6 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-8 text-white flex items-center gap-3">
          <Brain className="size-9 text-cyan-300" />
          Tecnología e inteligencia artificial
        </h1>

        <div className="grid lg:grid-cols-[1fr_0.9fr] gap-6">
          <div className="bg-gradient-to-br from-fuchsia-500/15 to-sky-500/20 rounded-lg p-6 border border-fuchsia-300/25">
            <h2 className="text-2xl text-white mb-4 flex items-center gap-3">
              <Sparkles className="size-7 text-fuchsia-200" />
              IA dentro del producto
            </h2>
            <div className="space-y-3">
              {productAi.map(([title, text]) => (
                <div key={title} className="bg-white/10 rounded-lg p-4 border border-white/10">
                  <h3 className="text-cyan-200">{title}</h3>
                  <p className="text-slate-200 text-sm mt-1">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <Tech icon={Database} title="Backend y datos" text="Node.js, Supabase PostgreSQL, autenticación y lógica de negocio." />
            <Tech icon={Cloud} title="Nube" text="Vercel, Supabase Cloud y Cloudflare para despliegue, CDN y disponibilidad." />
            <Tech icon={Shield} title="Pagos y seguridad" text="Stripe, SINPE Móvil, TLS, controles de acceso y protección contra fraude." />
            <Tech icon={Bot} title="Operación interna" text="IA para soporte, análisis de datos, marketing, moderación y asistencia al desarrollo." />
          </div>
        </div>

        <div className="mt-6 bg-slate-900/55 rounded-lg p-6 border border-white/15 flex flex-col lg:flex-row lg:items-center gap-4">
          <Route className="size-9 text-emerald-200 flex-shrink-0" />
          <p className="text-slate-100 text-lg leading-relaxed">
            La IA no se plantea solo como eficiencia: también debe ser explicable, supervisada y diseñada para no invisibilizar proveedores pequeños ni crear decisiones opacas.
          </p>
        </div>
      </div>
    </div>
  );
}

function Tech({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="bg-white/10 rounded-lg p-5 border border-white/15">
      <Icon className="size-7 text-cyan-300 mb-3" />
      <h3 className="text-xl text-white mb-2">{title}</h3>
      <p className="text-slate-300">{text}</p>
    </div>
  );
}
