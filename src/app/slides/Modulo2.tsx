import { Globe2, Scale, TrendingUp, Users2 } from 'lucide-react';

export function Modulo2() {
  return (
    <div className="w-full h-full overflow-auto p-5 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-3 text-white flex items-center gap-3">
          <Scale className="size-8 lg:size-10 text-cyan-400" />
          Constitución legal: Sociedad Anónima
        </h1>
        <p className="text-slate-300 text-base sm:text-lg mb-8 max-w-5xl">
          TripFlow Costa Rica se plantea como S.A. porque el modelo requiere inversión, operación internacional y una estructura formal para crecer.
        </p>

        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-6">
          <div className="rounded-xl border border-cyan-300/30 bg-cyan-500/15 p-7">
            <p className="text-slate-300 mb-2">Figura elegida</p>
            <div className="text-5xl text-white font-bold mb-3">S.A.</div>
            <p className="text-slate-200 leading-relaxed">
              Permite accionistas, junta directiva y separación entre patrimonio personal y empresarial.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: TrendingUp, title: 'Crecimiento', text: 'Facilita expansión de servicios, incorporación de capital y escalamiento regional.' },
              { icon: Users2, title: 'Inversión', text: 'Las acciones permiten sumar socios o inversionistas para plataforma, marketing y operación.' },
              { icon: Globe2, title: 'Alcance internacional', text: 'Compatible con turistas extranjeros, pagos digitales y alianzas fuera del país.' },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl bg-white/10 border border-white/15 p-5">
                <Icon className="size-8 text-cyan-300 mb-4" />
                <h2 className="text-white text-xl mb-2">{title}</h2>
                <p className="text-slate-300 text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-white/10 border border-white/15 p-6">
          <h2 className="text-cyan-200 text-2xl mb-4">Ruta mínima de formalización</h2>
          <div className="grid sm:grid-cols-5 gap-3 text-sm">
            {['Registro Nacional', 'Hacienda / ATV', 'CCSS patronal', 'INS riesgos', 'Patente municipal'].map((step) => (
              <div key={step} className="rounded-lg bg-slate-950/35 border border-white/10 px-4 py-3 text-slate-200">
                {step}
              </div>
            ))}
          </div>
          <p className="text-slate-300 mt-4">
            Costo inicial estimado de formalización: <span className="text-white">₡1.45M - ₡2.10M</span>, sin incluir la operación anual.
          </p>
        </div>
      </div>
    </div>
  );
}
