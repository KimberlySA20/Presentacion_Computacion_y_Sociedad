import { AlertTriangle, Eye, HandHeart, Scale, UsersRound, type LucideIcon } from 'lucide-react';

const risks = [
  ['Privacidad', 'Perfiles de viaje, ubicación, reservas y pagos pueden revelar información sensible.'],
  ['Sesgo algorítmico', 'El ranking puede favorecer destinos populares o proveedores con mayor presencia digital.'],
  ['Brecha digital', 'Guías rurales o microemprendimientos pueden quedar fuera si no dominan herramientas digitales.'],
  ['Dependencia económica', 'La plataforma puede convertirse en canal principal y afectar ingresos si cambia el ranking.'],
];

const mitigations = [
  'Privacy by Design y consentimiento informado',
  'Plan gratuito para proveedores pequeños',
  'Transparencia general del sistema de recomendaciones',
  'Auditorías de sesgo por geografía, precio y visibilidad',
  'Revisión humana ante quejas, errores o experiencias complejas',
  'Filtros de turismo responsable y moderación de reseñas',
];

export function AnalisisEtico() {
  return (
    <div className="w-full h-full overflow-auto p-6 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-8 text-white flex items-center gap-3">
          <Scale className="size-9 text-cyan-300" />
          Análisis ético: riesgos y mitigación
        </h1>

        <div className="grid lg:grid-cols-[1fr_0.95fr] gap-6">
          <div className="bg-white/10 rounded-lg p-6 border border-white/15">
            <h2 className="text-2xl text-amber-200 mb-4 flex items-center gap-3">
              <AlertTriangle className="size-7" />
              Riesgos reales
            </h2>
            <div className="space-y-3">
              {risks.map(([title, text]) => (
                <div key={title} className="bg-slate-950/35 rounded-lg p-4 border border-white/10">
                  <h3 className="text-white">{title}</h3>
                  <p className="text-slate-300 text-sm mt-1">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-emerald-500/15 rounded-lg p-6 border border-emerald-300/25">
            <h2 className="text-2xl text-emerald-200 mb-4 flex items-center gap-3">
              <HandHeart className="size-7" />
              Medidas de mitigación
            </h2>
            <div className="grid gap-3">
              {mitigations.map((item) => (
                <div key={item} className="flex items-start gap-3 text-slate-100">
                  <span className="mt-2 size-2 rounded-full bg-emerald-300 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <Impact icon={UsersRound} title="Usuarios" text="Privacidad, manipulación comercial y errores de itinerario." />
          <Impact icon={Eye} title="Proveedores" text="Visibilidad, dependencia, presión de precios y ranking opaco." />
          <Impact icon={HandHeart} title="Comunidades" text="Saturación turística, gentrificación digital y pérdida de autenticidad cultural." />
        </div>
      </div>
    </div>
  );
}

function Impact({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="bg-slate-900/55 rounded-lg p-5 border border-white/15">
      <Icon className="size-7 text-cyan-300 mb-3" />
      <h3 className="text-xl text-white mb-2">{title}</h3>
      <p className="text-slate-300">{text}</p>
    </div>
  );
}
