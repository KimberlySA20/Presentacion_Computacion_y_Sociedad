import { FileLock2, KeyRound, ShieldAlert, ShieldCheck } from 'lucide-react';

export function LegislacionInformatica() {
  return (
    <div className="w-full h-full overflow-auto p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-2 text-white flex items-center gap-3">
          <FileLock2 className="size-8 lg:size-10 text-cyan-400" />
          Legislación informática nacional
        </h1>
        <p className="text-slate-300 text-base sm:text-lg mb-5 max-w-5xl">
          El cumplimiento debe verse en controles concretos, no solo como una frase dentro del documento.
        </p>

        <div className="grid lg:grid-cols-2 gap-5 mb-5">
          <div className="rounded-xl border border-cyan-300/30 bg-cyan-500/15 p-5">
            <h2 className="text-white text-2xl mb-3">Ley N.º 8968: datos personales</h2>
            <p className="text-slate-200 leading-relaxed mb-4">
              TripFlow trata datos de turistas y proveedores: identidad, contacto, preferencias, ubicación, historial de reservas y comportamiento en plataforma.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-sm text-slate-200">
              <div className="rounded-lg bg-slate-950/35 border border-white/10 p-3">Consentimiento informado</div>
              <div className="rounded-lg bg-slate-950/35 border border-white/10 p-3">Minimización de datos</div>
              <div className="rounded-lg bg-slate-950/35 border border-white/10 p-3">Derecho de acceso, corrección y eliminación</div>
              <div className="rounded-lg bg-slate-950/35 border border-white/10 p-3">Política de privacidad clara</div>
            </div>
          </div>

          <div className="rounded-xl border border-blue-300/30 bg-blue-500/15 p-5">
            <h2 className="text-white text-2xl mb-3">Ley N.º 9048: delitos informáticos</h2>
            <p className="text-slate-200 leading-relaxed mb-4">
              La plataforma debe prevenir accesos ilícitos, fraude informático, suplantación, daño informático y espionaje digital.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-sm text-slate-200">
              <div className="rounded-lg bg-slate-950/35 border border-white/10 p-3">MFA y roles de acceso</div>
              <div className="rounded-lg bg-slate-950/35 border border-white/10 p-3">Tokenización de pagos</div>
              <div className="rounded-lg bg-slate-950/35 border border-white/10 p-3">Backups y recuperación</div>
              <div className="rounded-lg bg-slate-950/35 border border-white/10 p-3">Verificación de proveedores</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {[
            { icon: ShieldCheck, title: 'Defensa por capas', text: 'Cloudflare, validación de entradas, rate limiting, JWT, RLS y cifrado TLS.' },
            { icon: KeyRound, title: 'Mínimo privilegio', text: 'Acceso interno limitado, revisión de permisos y segregación de ambientes.' },
            { icon: ShieldAlert, title: 'Fraude digital', text: 'Monitoreo de transacciones, reputación bidireccional y políticas claras de reembolso.' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl bg-white/10 border border-white/15 p-4">
              <Icon className="size-7 text-cyan-300 mb-3" />
              <h3 className="text-white text-xl mb-2">{title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
