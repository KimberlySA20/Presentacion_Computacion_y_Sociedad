import { Building, CircleDollarSign, Laptop, PieChart, Wifi, Wrench, type LucideIcon } from 'lucide-react';
import { Cell, Pie, PieChart as RechartsChart, ResponsiveContainer, Tooltip } from 'recharts';

const budgetData = [
  { name: 'Planilla', value: 82.0, color: '#22d3ee' },
  { name: 'Otros', value: 9.0, color: '#f59e0b' },
  { name: 'Equipos', value: 2.9, color: '#a78bfa' },
  { name: 'Alquiler', value: 2.5, color: '#38bdf8' },
  { name: 'Software', value: 1.6, color: '#34d399' },
  { name: 'Internet', value: 0.8, color: '#fb7185' },
];

const rows = [
  ['Planilla', '₡8,206,500', '₡98,477,996', '82.0%'],
  ['Alquiler', '₡250,000', '₡3,000,000', '2.5%'],
  ['Internet', '₡80,000', '₡960,000', '0.8%'],
  ['Software', '₡155,000', '₡1,860,000', '1.6%'],
  ['Equipos amortizados', '₡292,000', '₡3,504,000', '2.9%'],
  ['Otros gastos', '₡898,350', '₡10,780,200', '9.0%'],
];

export function Modulo6() {
  return (
    <div className="w-full h-full overflow-auto p-6 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-8 text-white flex items-center gap-3">
          <CircleDollarSign className="size-9 text-cyan-300" />
          Presupuesto anual de operación
        </h1>

        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6">
          <div className="bg-white/10 rounded-lg overflow-hidden border border-white/15">
            <table className="w-full min-w-[680px]">
              <thead className="bg-sky-500/20">
                <tr>
                  <th className="text-left text-white p-4">Categoría</th>
                  <th className="text-right text-white p-4">Mensual</th>
                  <th className="text-right text-white p-4">Anual</th>
                  <th className="text-right text-white p-4">%</th>
                </tr>
              </thead>
              <tbody className="text-slate-100">
                {rows.map(([category, monthly, annual, percent]) => (
                  <tr key={category} className="border-t border-white/10">
                    <td className="p-4">{category}</td>
                    <td className="p-4 text-right">{monthly}</td>
                    <td className="p-4 text-right text-white">{annual}</td>
                    <td className="p-4 text-right text-cyan-200">{percent}</td>
                  </tr>
                ))}
                <tr className="bg-cyan-500/15 border-t border-cyan-300/20">
                  <td className="p-4 text-white">Total operativo</td>
                  <td className="p-4 text-right text-white">₡10,006,850</td>
                  <td className="p-4 text-right text-white text-xl">₡120,082,196</td>
                  <td className="p-4 text-right text-white">100%</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid gap-4">
            <div className="bg-slate-900/55 rounded-lg p-5 border border-white/15">
              <h2 className="text-xl text-cyan-200 mb-3 flex items-center gap-2">
                <PieChart className="size-6" />
                Distribución
              </h2>
              <ResponsiveContainer width="100%" height={230}>
                <RechartsChart>
                  <Pie data={budgetData} dataKey="value" nameKey="name" outerRadius={82} label>
                    {budgetData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </RechartsChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Metric icon={Laptop} label="Equipos año 1" value="₡15.2M" />
              <Metric icon={Wrench} label="Software anual" value="₡1.86M" />
              <Metric icon={Wifi} label="Internet anual" value="₡960K" />
              <Metric icon={Building} label="Alquiler anual" value="₡3M" />
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 rounded-lg p-6 border border-cyan-300/30">
          <p className="text-slate-100 text-lg">
            La inversión total del primer año es de <span className="text-white">₡135,252,196</span>,
            sumando operación recurrente y compra inicial de equipos.
          </p>
        </div>
      </div>
    </div>
  );
}

function Metric({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="bg-white/10 rounded-lg p-4 border border-white/15">
      <Icon className="size-5 text-cyan-300 mb-2" />
      <p className="text-slate-300 text-sm">{label}</p>
      <p className="text-white text-xl">{value}</p>
    </div>
  );
}
