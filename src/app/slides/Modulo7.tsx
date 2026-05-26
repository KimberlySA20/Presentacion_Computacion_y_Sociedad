import { AlertTriangle, Eye, Scale, UsersRound } from 'lucide-react';

const risks = [
  {
    title: 'Privacidad',
    affected: 'Turistas y proveedores',
    text: 'Perfiles detallados pueden convertirse en vigilancia comercial si el usuario no entiende qué datos entrega.',
  },
  {
    title: 'Sesgo algorítmico',
    affected: 'Guías rurales y pequeños operadores',
    text: 'El ranking puede favorecer proveedores populares, zonas saturadas o usuarios con mayor capacidad de pago.',
  },
  {
    title: 'Dependencia económica',
    affected: 'Proveedores locales',
    text: 'Si TripFlow se vuelve canal dominante, cambios opacos en visibilidad pueden afectar ingresos.',
  },
  {
    title: 'Daño territorial',
    affected: 'Comunidades locales',
    text: 'La exposición algorítmica puede intensificar turismo masivo, gentrificación o experiencias estandarizadas.',
  },
];

export function Modulo7() {
  return (
    <div className="w-full h-full overflow-auto p-5 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-3 text-white flex items-center gap-3">
          <AlertTriangle className="size-8 lg:size-10 text-yellow-300" />
          Análisis ético: no basta con ser eficiente
        </h1>
        <p className="text-slate-300 text-base sm:text-lg mb-8 max-w-5xl">
          La empresa puede generar daño directo e indirecto si prioriza comisión, automatización o crecimiento sobre justicia, privacidad y transparencia.
        </p>

        <div className="grid lg:grid-cols-4 gap-4">
          {risks.map((risk) => (
            <div key={risk.title} className="rounded-xl bg-white/10 border border-white/15 p-5">
              <h2 className="text-white text-xl mb-2">{risk.title}</h2>
              <p className="text-cyan-200 text-sm mb-3">{risk.affected}</p>
              <p className="text-slate-300 text-sm leading-relaxed">{risk.text}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-4 mt-6">
          <div className="rounded-xl border border-cyan-300/30 bg-cyan-500/15 p-5">
            <Eye className="size-7 text-cyan-300 mb-3" />
            <h2 className="text-white text-xl mb-2">Transparencia</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Explicar criterios generales del ranking y avisar cuándo el usuario interactúa con IA.
            </p>
          </div>
          <div className="rounded-xl border border-blue-300/30 bg-blue-500/15 p-5">
            <Scale className="size-7 text-blue-300 mb-3" />
            <h2 className="text-white text-xl mb-2">Auditoría</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Revisar sesgos por geografía, precio, género, idioma y capacidad económica.
            </p>
          </div>
          <div className="rounded-xl border border-green-300/30 bg-green-500/15 p-5">
            <UsersRound className="size-7 text-green-300 mb-3" />
            <h2 className="text-white text-xl mb-2">Inclusión</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Mantener plan gratuito, soporte a proveedores pequeños y revisión humana en casos críticos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
