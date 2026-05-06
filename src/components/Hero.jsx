import { ArrowRight, CheckCircle2, Images } from 'lucide-react';

const advantages = ['аккуратная работа', 'индивидуальный подбор эффекта', 'комфортная процедура'];

function Hero() {
  return (
    <section
      id="hero"
      className="relative bg-deep-purple pt-28 text-white sm:pt-32"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 opacity-45">
        <img
          src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1800&q=85"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(36,16,47,0.96)_0%,rgba(36,16,47,0.82)_47%,rgba(36,16,47,0.42)_100%)]" />

      <div className="section-shell relative grid min-h-[calc(100vh-5rem)] items-center gap-10 pb-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="max-w-3xl py-14 sm:py-16 lg:py-20">
          <span className="eyebrow text-lavender">Ресницы и брови</span>
          <h1 id="hero-title" className="text-5xl font-semibold leading-none text-white sm:text-6xl lg:text-7xl">
            Студия взгляда Юлии Шептицкой
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl">
            Наращивание ресниц, ламинирование и оформление бровей с акцентом на естественную красоту
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#booking" className="btn-primary bg-white text-deep-purple hover:bg-lavender">
              Записаться
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#portfolio" className="btn-secondary border-white/20 bg-white/10 text-white hover:bg-white hover:text-deep-purple">
              <Images size={18} aria-hidden="true" />
              Посмотреть работы
            </a>
          </div>

          <ul className="mt-10 grid gap-3 text-sm text-white/80 sm:grid-cols-3">
            {advantages.map((item) => (
              <li key={item} className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-4 py-3">
                <CheckCircle2 size={17} className="shrink-0 text-lavender" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative hidden min-h-[620px] lg:block" aria-label="Визуальный блок услуг">
          <img
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=85"
            alt="Крупный портрет с акцентом на макияж глаз и ресницы"
            className="absolute right-0 top-1/2 h-[560px] w-[82%] -translate-y-1/2 rounded-lg object-cover shadow-glow"
          />
          <div className="absolute left-6 top-24 rounded-lg border border-white/20 bg-white/90 px-5 py-4 text-deep-purple shadow-soft">
            <p className="font-display text-3xl font-semibold">Ресницы</p>
            <p className="mt-1 text-sm text-graphite/70">классика, 2D, 3D, 4D</p>
          </div>
          <div className="absolute bottom-28 left-0 rounded-lg border border-white/20 bg-lavender px-5 py-4 text-deep-purple shadow-soft">
            <p className="font-display text-3xl font-semibold">Брови</p>
            <p className="mt-1 text-sm text-graphite/70">форма и окрашивание</p>
          </div>
          <div className="absolute bottom-12 right-12 rounded-lg border border-white/20 bg-soft-pink px-5 py-4 text-deep-purple shadow-soft">
            <p className="font-display text-3xl font-semibold">Ламинирование</p>
            <p className="mt-1 text-sm text-graphite/70">ухоженный натуральный эффект</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
