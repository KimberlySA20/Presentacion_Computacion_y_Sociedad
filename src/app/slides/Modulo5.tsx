import { Calculator, Laptop, Shield, Users } from 'lucide-react';

const payroll = [
  ['Gerente General', '1', '₡13.97M'],
  ['Desarrolladores de Software', '3', '₡34.52M'],
  ['Soporte / Atención al Cliente', '3', '₡28.61M'],
  ['Administrativo / Finanzas', '2', '₡21.37M'],
];

export function Modulo5() {
  return (
    <div className="w-full h-full overflow-auto p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-2 text-white flex items-center gap-3">
          <Calculator className="size-8 lg:size-10 text-cyan-400" />
          Planilla y presupuesto anual
        </h1>
        <p className="text-slate-300 text-base sm:text-lg mb-5 max-w-5xl">
          La formalidad tiene costo, pero también protege derechos laborales y da credibilidad ante usuarios, proveedores e inversionistas.
        </p>

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
          <div className="rounded-xl overflow-hidden border border-white/15 bg-white/10">
            <table className="w-full text-left">
              <thead className="bg-blue-600/30 text-white">
                <tr>
                  <th className="px-4 py-3">Puesto</th>
                  <th className="px-4 py-3 text-center">Cant.</th>
                  <th className="px-4 py-3 text-right">Costo anual</th>
                </tr>
              </thead>
              <tbody className="text-slate-200">
                {payroll.map(([role, count, amount]) => (
                  <tr key={role} className="border-t border-white/10">
                    <td className="px-4 py-2.5">{role}</td>
                    <td className="px-4 py-2.5 text-center">{count}</td>
                    <td className="px-4 py-2.5 text-right text-white">{amount}</td>
                  </tr>
                ))}
                <tr className="bg-cyan-500/15 border-t border-cyan-300/20">
                  <td className="px-4 py-3 text-white">Total planilla</td>
                  <td className="px-4 py-3 text-center text-white">9</td>
                  <td className="px-4 py-3 text-right text-cyan-200 text-xl">₡98.48M</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid gap-4">
            <div className="rounded-xl border border-cyan-300/30 bg-cyan-500/15 p-4">
              <Users className="size-7 text-cyan-300 mb-2" />
              <p className="text-slate-300 text-sm">Costo mensual promedio</p>
              <p className="text-white text-4xl">₡8.21M</p>
            </div>
            <div className="rounded-xl border border-blue-300/30 bg-blue-500/15 p-4">
              <Shield className="size-7 text-blue-300 mb-2" />
              <p className="text-slate-300 text-sm">CCSS anual estimada</p>
              <p className="text-white text-4xl">₡19.17M</p>
            </div>
            <div className="rounded-xl border border-purple-300/30 bg-purple-500/15 p-4">
              <Laptop className="size-7 text-purple-300 mb-2" />
              <p className="text-slate-300 text-sm">Inversión total año 1</p>
              <p className="text-white text-4xl">₡135.25M</p>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-white/10 border border-white/15 p-5">
          <p className="text-slate-200 leading-relaxed">
            Lectura crítica: 82% del presupuesto operativo es capital humano; el modelo depende de empleo formal, aguinaldo, CCSS, INS y fondo laboral de ₡1.5M anual.
          </p>
        </div>
      </div>
    </div>
  );
}
