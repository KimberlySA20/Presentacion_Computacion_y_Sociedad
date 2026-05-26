import { HeartHandshake, Hospital, Scale, Users } from 'lucide-react';

export function ModeloSolidario() {
  return (
    <div className="w-full h-full overflow-auto p-5 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-3 text-white flex items-center gap-3">
          <HeartHandshake className="size-8 lg:size-10 text-green-300" />
          CCSS y modelo solidario
        </h1>
        <p className="text-slate-300 text-base sm:text-lg mb-8 max-w-5xl">
          La inscripción patronal no es solo un trámite: conecta la empresa con salud pública, pensiones y protección social.
        </p>

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-6">
          <div className="rounded-xl border border-green-300/30 bg-green-500/15 p-6">
            <p className="text-slate-300 mb-2">Aporte anual estimado CCSS</p>
            <div className="text-5xl text-white font-bold mb-3">₡19.17M</div>
            <p className="text-slate-200 leading-relaxed">
              Calculado sobre una planilla formal de 9 colaboradores, con cargas patronales aproximadas de 26.67%.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: Users, title: 'Empleo formal', text: 'Cada trabajador cotiza y recibe derechos laborales reales.' },
              { icon: Hospital, title: 'Salud y pensión', text: 'La empresa financia acceso a salud, incapacidades e IVM.' },
              { icon: Scale, title: 'Responsabilidad social', text: 'Evitar evasión fortalece un sistema usado por todo el país.' },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl bg-white/10 border border-white/15 p-5">
                <Icon className="size-7 text-green-300 mb-4" />
                <h2 className="text-white text-xl mb-2">{title}</h2>
                <p className="text-slate-300 text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-yellow-300/30 bg-yellow-500/15 p-6">
          <h2 className="text-white text-2xl mb-3">Pregunta crítica</h2>
          <p className="text-slate-200 text-lg leading-relaxed">
            TripFlow fortalece el modelo solidario si paga correctamente, mantiene empleo formal y no usa la tecnología para precarizar trabajo turístico. Si evadiera cargas sociales, trasladaría sus costos al resto de la sociedad.
          </p>
        </div>
      </div>
    </div>
  );
}
