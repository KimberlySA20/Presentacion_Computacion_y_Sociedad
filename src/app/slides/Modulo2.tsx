import { BadgeCheck, Globe2, Scale, TrendingUp, Users2 } from 'lucide-react';

const reasons = [
  {
    title: 'Crecimiento',
    icon: TrendingUp,
    text: 'Permite expandir servicios, incorporar inversión y sostener una estructura preparada para escalar.',
  },
  {
    title: 'Inversión',
    icon: Users2,
    text: 'La emisión de acciones facilita atraer capital para plataforma, marketing y operación.',
  },
  {
    title: 'Operación internacional',
    icon: Globe2,
    text: 'Se ajusta al trabajo con turistas internacionales, pagos digitales y eventual expansión regional.',
  },
];

export function Modulo2() {
  return (
    <div className="w-full h-full overflow-auto p-6 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-8 text-white flex items-center gap-3">
          <Scale className="size-9 text-cyan-300" />
          Tipo de empresa y registros clave
        </h1>

        <div className="bg-gradient-to-r from-cyan-500/20 to-sky-500/20 rounded-lg p-7 border border-cyan-300/30 mb-6">
          <p className="text-slate-300 mb-2">Figura elegida</p>
          <h2 className="text-4xl text-white mb-3">Sociedad Anónima (S.A.)</h2>
          <p className="text-slate-100 text-lg">
            Es la forma societaria más adecuada para una plataforma tecnológica con proyección de crecimiento,
            participación de inversionistas y operaciones digitales con alcance internacional.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {reasons.map(({ title, text, icon: Icon }) => (
            <div key={title} className="bg-white/10 rounded-lg p-5 border border-white/15">
              <Icon className="size-7 text-cyan-300 mb-3" />
              <h3 className="text-xl text-white mb-2">{title}</h3>
              <p className="text-slate-300">{text}</p>
            </div>
          ))}
        </div>

        <div className="bg-slate-900/55 rounded-lg p-6 border border-white/15">
          <h2 className="text-2xl text-cyan-200 mb-4 flex items-center gap-3">
            <BadgeCheck className="size-7" />
            Registros adicionales relevantes
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 text-slate-100">
            {['RTBF', 'Marca y nombre comercial', 'Declaratoria turística ICT', 'Registro PYME MEIC', 'Cumplimiento PRODHAB'].map((item) => (
              <div key={item} className="rounded-lg bg-white/5 border border-white/10 p-4">
                {item}
              </div>
            ))}
          </div>
          <p className="text-slate-300 mt-4">
            Estos registros refuerzan transparencia, protección de marca, legitimidad turística,
            acceso a apoyo PYME y cumplimiento de protección de datos.
          </p>
        </div>
      </div>
    </div>
  );
}
