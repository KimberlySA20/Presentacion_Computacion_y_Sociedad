import { Calculator, Code, Headphones, Shield, Users } from 'lucide-react';

const roles = [
  { role: 'Gerente General', qty: '1', salary: '₡850,000', icon: Users },
  { role: 'Desarrolladores de Software', qty: '3', salary: '₡700,000 c/u', icon: Code },
  { role: 'Soporte Técnico / Atención', qty: '3', salary: '₡580,000 c/u', icon: Headphones },
  { role: 'Administrativo / Finanzas', qty: '2', salary: '₡650,000 c/u', icon: Calculator },
];

export function Modulo4() {
  return (
    <div className="w-full h-full overflow-auto p-6 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-8 text-white flex items-center gap-3">
          <Users className="size-9 text-cyan-300" />
          Equipo, planilla y responsabilidad laboral
        </h1>

        <div className="grid lg:grid-cols-[1fr_0.95fr] gap-6">
          <div className="grid sm:grid-cols-2 gap-4">
            {roles.map(({ role, qty, salary, icon: Icon }) => (
              <div key={role} className="bg-white/10 rounded-lg p-5 border border-white/15">
                <Icon className="size-7 text-cyan-300 mb-3" />
                <h3 className="text-xl text-white mb-2">{role}</h3>
                <p className="text-slate-300">{qty} puesto(s)</p>
                <p className="text-cyan-200 text-lg mt-2">{salary}</p>
              </div>
            ))}
          </div>

          <div className="bg-slate-900/55 rounded-lg p-6 border border-white/15">
            <h2 className="text-2xl text-cyan-200 mb-4">Costo laboral anual</h2>
            <div className="space-y-3 text-slate-100">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>Salarios base</span>
                <span>₡71,880,000</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>CCSS 26.67%</span>
                <span>₡19,170,396</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>INS 2%</span>
                <span>₡1,437,600</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>Aguinaldo</span>
                <span>₡5,990,000</span>
              </div>
              <div className="flex justify-between text-xl text-white pt-2">
                <span>Total planilla</span>
                <span>₡98,477,996</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-amber-500/15 rounded-lg p-6 border border-amber-300/25 flex flex-col lg:flex-row lg:items-center gap-4">
          <Shield className="size-9 text-amber-200 flex-shrink-0" />
          <p className="text-slate-100 text-lg leading-relaxed">
            Se incluye un fondo de contingencia laboral de ₡125,000 mensuales para maternidad e incapacidades,
            reforzando el cumplimiento laboral y la continuidad operativa.
          </p>
        </div>
      </div>
    </div>
  );
}
