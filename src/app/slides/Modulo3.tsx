import { BadgeCheck, FileCheck2, Landmark, ShieldCheck } from 'lucide-react';

export function Modulo3() {
  const items = [
    {
      title: 'RTBF',
      subtitle: 'Transparencia societaria',
      text: 'Identifica beneficiarios finales ante el Banco Central y reduce opacidad fiscal.',
    },
    {
      title: 'Marca TripFlow',
      subtitle: 'Propiedad intelectual',
      text: 'Protege nombre comercial, marca y logotipo ante el Registro Nacional.',
    },
    {
      title: 'Declaratoria turística',
      subtitle: 'ICT',
      text: 'Aporta legitimidad en intermediación y promoción de servicios turísticos.',
    },
    {
      title: 'Registro PYME',
      subtitle: 'MEIC',
      text: 'Abre acceso a capacitación, asesoría y fondos de apoyo a emprendimientos.',
    },
  ];

  return (
    <div className="w-full h-full overflow-auto p-5 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-3 text-white flex items-center gap-3">
          <FileCheck2 className="size-8 lg:size-10 text-cyan-400" />
          Registros que vuelven operable la propuesta
        </h1>
        <p className="text-slate-300 text-base sm:text-lg mb-8 max-w-5xl">
          Además de constituirse, TripFlow necesita registros que sostengan confianza, operación turística y manejo responsable de datos.
        </p>

        <div className="grid lg:grid-cols-4 gap-4 mb-6">
          {items.map((item) => (
            <div key={item.title} className="rounded-xl bg-white/10 border border-white/15 p-5">
              <BadgeCheck className="size-7 text-cyan-300 mb-4" />
              <h2 className="text-white text-2xl mb-1">{item.title}</h2>
              <p className="text-cyan-200 text-sm mb-3">{item.subtitle}</p>
              <p className="text-slate-300 text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-blue-300/30 bg-blue-500/15 p-6">
            <Landmark className="size-8 text-blue-300 mb-4" />
            <h2 className="text-white text-2xl mb-3">Actividad económica y facturación</h2>
            <p className="text-slate-200 leading-relaxed">
              Hacienda habilita facturación electrónica, obligaciones de IVA/renta y actividad económica relacionada con servicios digitales e intermediación turística.
            </p>
          </div>

          <div className="rounded-xl border border-cyan-300/30 bg-cyan-500/15 p-6">
            <ShieldCheck className="size-8 text-cyan-300 mb-4" />
            <h2 className="text-white text-2xl mb-3">PRODHAB y datos personales</h2>
            <p className="text-slate-200 leading-relaxed">
              Como TripFlow recopila nombres, contactos, preferencias, ubicación, historial de reservas y datos de proveedores, debe aplicar consentimiento informado, privacidad por diseño y mecanismos de consulta, corrección o eliminación.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
