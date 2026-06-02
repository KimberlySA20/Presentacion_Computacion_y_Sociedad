import { Compass, Handshake, Search, WalletCards } from 'lucide-react';

const canvasItems = [
  {
    title: 'Cliente',
    icon: Compass,
    text: 'Viajeros digitales que buscan experiencias seguras, auténticas y fáciles de reservar.',
  },
  {
    title: 'Canales',
    icon: Search,
    text: 'Plataforma web, SEO/SEM, redes sociales, alianzas con agencias y futura app móvil.',
  },
  {
    title: 'Ingresos',
    icon: WalletCards,
    text: 'Comisiones por reservas, planes premium para proveedores, servicios destacados y procesamiento de pagos.',
  },
  {
    title: 'Socios',
    icon: Handshake,
    text: 'Proveedores turísticos, pasarelas de pago, nube, proveedores de IA e instituciones vinculadas al turismo.',
  },
];

export function ModeloNegocio() {
  return (
    <div className="w-full h-full overflow-auto p-6 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-7 text-white">
          Modelo de negocio y usuario objetivo
        </h1>

        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-6">
          <div className="bg-white/10 rounded-lg p-6 sm:p-8 border border-white/20">
            <h2 className="text-2xl text-cyan-200 mb-4">Mapa de empatía</h2>
            <div className="space-y-4 text-slate-100">
              <p>
                El usuario desea una experiencia auténtica, segura y organizada, pero se enfrenta a información dispersa,
                reseñas inconsistentes, procesos de pago complicados y miedo al fraude.
              </p>
              <p>
                Sus principales ganancias esperadas son una planificación centralizada, personalización inteligente,
                pago seguro, ahorro de tiempo y conexión con proveedores locales confiables.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {canvasItems.map(({ title, text, icon: Icon }) => (
              <div key={title} className="bg-slate-900/55 rounded-lg p-5 border border-white/15">
                <div className="size-11 rounded-lg bg-cyan-400/15 text-cyan-200 grid place-items-center mb-4">
                  <Icon className="size-6" />
                </div>
                <h3 className="text-xl text-white mb-2">{title}</h3>
                <p className="text-slate-300 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 bg-emerald-500/15 rounded-lg p-6 border border-emerald-300/25">
          <h2 className="text-xl text-emerald-200 mb-2">Tesis de crecimiento</h2>
          <p className="text-slate-100 text-lg leading-relaxed">
            El turismo digital continúa creciendo y demanda experiencias personalizadas. TripFlow combina IA,
            reservas y proveedores locales en una solución escalable con proyección regional en Latinoamérica.
          </p>
        </div>
      </div>
    </div>
  );
}
