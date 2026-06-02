import { Bot, FileLock2, Gavel, KeyRound, ShieldCheck } from 'lucide-react';

const legal = [
  ['Ley N.° 8968', 'Protección de datos personales, consentimiento, finalidad, acceso, rectificación y eliminación.'],
  ['Ley N.° 9048', 'Prevención de acceso ilícito, fraude informático, suplantación, daño informático y espionaje.'],
  ['PRODHAB', 'Políticas de privacidad y eventual inscripción de bases de datos si aplica.'],
];

const controls = [
  'MFA, roles y principio de mínimo privilegio',
  'TLS 1.3, cifrado y contraseñas con hash',
  'Supabase RLS y backups diarios',
  'Stripe PCI-DSS y tokenización de pagos',
  'Cloudflare contra DDoS, SQLi y XSS',
  'Verificación de proveedores y monitoreo antifraude',
];

export function LegislacionIA() {
  return (
    <div className="w-full h-full overflow-auto p-6 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-8 text-white flex items-center gap-3">
          <Gavel className="size-9 text-cyan-300" />
          Legislación informática e IA responsable
        </h1>

        <div className="grid lg:grid-cols-3 gap-4 mb-6">
          {legal.map(([title, text]) => (
            <div key={title} className="bg-white/10 rounded-lg p-5 border border-white/15">
              <FileLock2 className="size-7 text-cyan-300 mb-3" />
              <h2 className="text-xl text-white mb-2">{title}</h2>
              <p className="text-slate-300">{text}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-6">
          <div className="bg-slate-900/55 rounded-lg p-6 border border-white/15">
            <h2 className="text-2xl text-cyan-200 mb-4 flex items-center gap-3">
              <ShieldCheck className="size-7" />
              Seguridad por capas
            </h2>
            <div className="grid gap-3">
              {controls.map((item) => (
                <div key={item} className="flex items-start gap-3 text-slate-100">
                  <KeyRound className="size-4 text-cyan-300 mt-1 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-fuchsia-500/15 rounded-lg p-6 border border-fuchsia-300/25">
            <h2 className="text-2xl text-fuchsia-100 mb-4 flex items-center gap-3">
              <Bot className="size-7" />
              Uso ético de IA
            </h2>
            <p className="text-slate-100 leading-relaxed mb-4">
              La IA se usa para itinerarios, recomendaciones, búsqueda semántica, asistente conversacional,
              análisis de datos y moderación. Los datos provienen de preferencias, historial de reservas,
              comportamiento en plataforma y datos de proveedores, bajo consentimiento informado.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-slate-100">
              <div className="bg-white/10 rounded-lg p-4">Aviso explícito cuando el usuario interactúa con IA.</div>
              <div className="bg-white/10 rounded-lg p-4">Supervisión humana en casos críticos o reportados.</div>
              <div className="bg-white/10 rounded-lg p-4">Auditorías para detectar sesgo algorítmico.</div>
              <div className="bg-white/10 rounded-lg p-4">Criterios generales de recomendación visibles.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
