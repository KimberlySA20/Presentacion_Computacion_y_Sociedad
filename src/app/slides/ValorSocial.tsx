import { HeartPulse, Landmark, Scale, UsersRound, type LucideIcon } from 'lucide-react';

export function ValorSocial() {
  return (
    <div className="w-full h-full overflow-auto p-6 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-8 text-white flex items-center gap-3">
          <HeartPulse className="size-9 text-emerald-300" />
          CCSS y valor social generado
        </h1>

        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-6">
          <div className="bg-emerald-500/15 rounded-lg p-7 border border-emerald-300/25">
            <h2 className="text-2xl text-emerald-100 mb-4">Modelo solidario de la CCSS</h2>
            <p className="text-slate-100 text-lg leading-relaxed">
              TripFlow fortalece el modelo solidario al formalizar 9 empleos, cotizar correctamente
              y aportar al financiamiento de salud pública, pensiones e incapacidades.
            </p>
            <div className="mt-6 grid gap-3">
              <Metric label="Cargas sociales anuales" value="₡19,170,396" />
              <Metric label="Fondo de contingencia laboral" value="₡1,500,000" />
              <Metric label="Empleos formales iniciales" value="9" />
            </div>
          </div>

          <div className="grid gap-4">
            <Value icon={UsersRound} title="Para proveedores pequeños" text="Aumenta visibilidad de guías, operadores familiares y turismo rural que no siempre compite en plataformas globales." />
            <Value icon={Scale} title="Para la confianza digital" text="Cumplir con datos, seguridad y prevención de fraude contribuye a un ecosistema turístico más confiable." />
            <Value icon={Landmark} title="Para el país" text="Formalización laboral, obligaciones fiscales y operación regulada convierten el proyecto en aporte económico y social." />
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 rounded-lg p-7 border border-cyan-300/30">
          <h2 className="text-2xl text-white mb-3">Pregunta integradora</h2>
          <p className="text-slate-100 text-lg leading-relaxed">
            TripFlow genera valor económico y social: los ingresos sostienen la operación,
            mientras que la formalización, la inclusión de proveedores, la protección de datos,
            el uso responsable de IA y el aporte a la CCSS legitiman socialmente el modelo.
          </p>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white/10 rounded-lg p-4 border border-white/10">
      <p className="text-slate-300 text-sm">{label}</p>
      <p className="text-white text-2xl">{value}</p>
    </div>
  );
}

function Value({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="bg-white/10 rounded-lg p-5 border border-white/15">
      <Icon className="size-7 text-cyan-300 mb-3" />
      <h3 className="text-xl text-white mb-2">{title}</h3>
      <p className="text-slate-300 leading-relaxed">{text}</p>
    </div>
  );
}
