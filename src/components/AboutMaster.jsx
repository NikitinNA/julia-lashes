import { ShieldCheck } from 'lucide-react';

const points = [
  'индивидуальный подбор изгиба, длины и объема',
  'безопасность и стерильность на каждом этапе',
  'качественные материалы и бережная техника',
];

function AboutMaster() {
  return (
    <section id="about" className="section-pad scroll-mt-24 bg-deep-purple text-white" aria-labelledby="about-title">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1100&q=85"
            alt="Портрет мастера beauty-студии в спокойном премиальном стиле"
            className="h-[520px] w-full rounded-lg object-cover shadow-glow"
          />
          <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-white/20 bg-deep-purple/80 p-5 backdrop-blur">
            <p className="font-display text-3xl font-semibold text-white">Юлия Шептицкая</p>
            <p className="mt-1 text-sm text-white/70">мастер студии взгляда</p>
          </div>
        </div>

        <div>
          <span className="eyebrow text-lavender">О мастере</span>
          <h2 id="about-title" className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Спокойная процедура, аккуратная работа и результат, который подходит именно вам
          </h2>
          <div className="mt-6 space-y-5 text-base leading-8 text-white/75">
            <p>
              Юлия работает с разными формами глаз, густотой натуральных ресниц и запросами клиентов. Кому-то нужен
              почти незаметный ухоженный эффект, кому-то - выразительный взгляд без ежедневной туши. Важно не просто
              повторить картинку, а подобрать длину, изгиб и объем так, чтобы результат выглядел гармонично.
            </p>
            <p>
              В студии уделяют внимание чистоте, комфорту и деталям: ровной выкладке, направлению ресниц, мягкому
              переходу и бережному отношению к натуральным волоскам.
            </p>
          </div>

          <div className="mt-8 grid gap-3">
            {points.map((point) => (
              <div key={point} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/10 p-4">
                <ShieldCheck size={20} className="shrink-0 text-lavender" aria-hidden="true" />
                <span className="text-sm font-semibold text-white/90">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMaster;
