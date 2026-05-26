import { CheckCircle2, HandHeart, Scale, ShieldCheck } from 'lucide-react';

export function Conclusiones() {
  return (
    <div className="w-full h-full overflow-auto p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-2 text-white flex items-center gap-3">
          <CheckCircle2 className="size-8 lg:size-10 text-green-300" />
          ¿Valor social o solo valor económico?
        </h1>
        <p className="text-slate-300 text-base sm:text-lg mb-5 max-w-5xl">
          La respuesta final no es automática: depende de decisiones concretas de diseño, cumplimiento y operación.
        </p>

        <div className="rounded-xl border border-cyan-300/30 bg-cyan-500/15 p-5 mb-5">
          <p className="text-white text-xl sm:text-2xl leading-relaxed">
            TripFlow genera valor económico y social cuando su crecimiento se subordina a confianza digital, inclusión de proveedores locales, IA responsable y aporte al modelo solidario costarricense.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-4 mb-5">
          {[
            { icon: ShieldCheck, title: 'Ética profesional', text: 'Privacidad por diseño, transparencia algorítmica, auditorías de sesgo y revisión humana.' },
            { icon: Scale, title: 'Legalidad verificable', text: 'Ley 8968, Ley 9048, seguridad por capas, facturación y registros formales.' },
            { icon: HandHeart, title: 'Aporte social', text: 'Empleo formal, cotización a la CCSS y visibilidad para microemprendimientos turísticos.' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl bg-white/10 border border-white/15 p-4">
              <Icon className="size-7 text-cyan-300 mb-3" />
              <h2 className="text-white text-xl mb-2">{title}</h2>
              <p className="text-slate-300 text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-yellow-300/30 bg-yellow-500/15 p-5">
          <h2 className="text-white text-xl mb-2">Conclusión crítica</h2>
          <p className="text-slate-200 leading-relaxed">
            La IA mejora la propuesta, pero también introduce riesgos. TripFlow debe proteger datos, evitar sesgos, permitir participación de proveedores pequeños y cotizar correctamente.
          </p>
        </div>
      </div>
    </div>
  );
}
