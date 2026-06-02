import { CheckCircle, CircleDollarSign, HandHeart, ShieldCheck, Sparkles } from 'lucide-react';

const conclusions = [
  {
    title: 'Viabilidad formal',
    icon: ShieldCheck,
    text: 'La S.A. y la ruta legal permiten operar con factura, contratación formal, seguros obligatorios y registros complementarios.',
  },
  {
    title: 'Sostenibilidad financiera',
    icon: CircleDollarSign,
    text: 'El primer año requiere ₡135.3M; la planilla representa el peso principal por tratarse de una empresa tecnológica intensiva en talento.',
  },
  {
    title: 'Innovación responsable',
    icon: Sparkles,
    text: 'La IA mejora la personalización, pero exige transparencia, auditoría, supervisión humana y protección de datos.',
  },
  {
    title: 'Valor social',
    icon: HandHeart,
    text: 'El modelo puede beneficiar a proveedores locales, fortalecer confianza digital y aportar al sistema solidario de la CCSS.',
  },
];

export function Conclusiones() {
  return (
    <div className="w-full h-full overflow-auto p-6 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-8 text-white flex items-center gap-3">
          <CheckCircle className="size-9 text-emerald-300" />
          Conclusión general
        </h1>

        <div className="bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 rounded-lg p-7 border border-cyan-300/30 mb-6">
          <p className="text-white text-2xl leading-relaxed">
            TripFlow Costa Rica S.A. combina turismo, tecnología e inteligencia artificial en una propuesta empresarial viable,
            legalmente fundamentada y éticamente justificada.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {conclusions.map(({ title, text, icon: Icon }) => (
            <div key={title} className="bg-white/10 rounded-lg p-6 border border-white/15">
              <Icon className="size-8 text-cyan-300 mb-4" />
              <h2 className="text-2xl text-white mb-3">{title}</h2>
              <p className="text-slate-300 text-lg leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <h2 className="text-4xl text-white mb-3">TripFlow Costa Rica S.A.</h2>
          <p className="text-xl text-cyan-200">
            Transformando la planificación turística con tecnología, responsabilidad y valor social.
          </p>
        </div>
      </div>
    </div>
  );
}
