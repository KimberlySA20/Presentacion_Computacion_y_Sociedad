import { Building, CircleDollarSign, FileCheck2, Landmark, ShieldCheck } from 'lucide-react';

const steps = [
  { name: 'Registro Nacional', detail: 'Cédula jurídica y sociedad constituida', cost: '₡200 mil - ₡350 mil', icon: Landmark },
  { name: 'Hacienda ATV', detail: 'Contribuyente activo y factura electrónica', cost: 'Gratuito', icon: FileCheck2 },
  { name: 'CCSS', detail: 'Registro patronal y afiliación de trabajadores', cost: '26.67% planilla', icon: ShieldCheck },
  { name: 'INS', detail: 'Póliza de Riesgos del Trabajo', cost: '₡1.2M - ₡1.6M', icon: ShieldCheck },
  { name: 'Patente Municipal', detail: 'Licencia comercial según ubicación', cost: '₡50 mil - ₡150 mil', icon: Building },
];

export function Modulo3() {
  return (
    <div className="w-full h-full overflow-auto p-6 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-8 text-white flex items-center gap-3">
          <FileCheck2 className="size-9 text-cyan-300" />
          Ruta de formalización en Costa Rica
        </h1>

        <div className="grid lg:grid-cols-5 gap-4">
          {steps.map(({ name, detail, cost, icon: Icon }) => (
            <div key={name} className="bg-white/10 rounded-lg p-5 border border-white/15">
              <div className="size-11 rounded-lg bg-cyan-400/15 text-cyan-200 grid place-items-center mb-4">
                <Icon className="size-6" />
              </div>
              <h3 className="text-lg text-white mb-2">{name}</h3>
              <p className="text-slate-300 text-sm min-h-14">{detail}</p>
              <p className="text-cyan-200 mt-4 text-sm">{cost}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 grid lg:grid-cols-[0.8fr_1.2fr] gap-5">
          <div className="bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-lg p-7 border border-emerald-300/30">
            <CircleDollarSign className="size-8 text-emerald-200 mb-3" />
            <p className="text-slate-300 mb-1">Costo inicial estimado</p>
            <h2 className="text-4xl text-white">₡1.45M - ₡2.10M</h2>
          </div>

          <div className="bg-slate-900/55 rounded-lg p-7 border border-white/15">
            <h2 className="text-2xl text-cyan-200 mb-3">Resultado esperado</h2>
            <p className="text-slate-100 text-lg leading-relaxed">
              Una empresa legalmente constituida, autorizada para facturar, contratar personal,
              operar con seguros obligatorios y presentar una imagen confiable ante turistas, proveedores e inversionistas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
