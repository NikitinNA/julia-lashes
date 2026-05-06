import { Sparkles } from 'lucide-react';
import { services } from '../data/services.js';

function Services() {
  return (
    <section id="services" className="section-pad scroll-mt-24 bg-milk" aria-labelledby="services-title">
      <div className="section-shell">
        <div className="max-w-3xl">
          <span className="eyebrow">Услуги</span>
          <h2 id="services-title" className="text-4xl font-semibold leading-tight sm:text-5xl">
            Все для выразительного и ухоженного взгляда
          </h2>
          <p className="mt-4 text-base leading-7 text-graphite/70">
            От деликатной классики до заметного объема, от чистой формы бровей до ламинирования ресниц.
            Эффект подбирается под черты лица, привычный макияж и желаемую выразительность.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article key={service.id} className="surface p-6 transition hover:-translate-y-1 hover:shadow-glow">
              <div className="mb-6 flex items-center justify-between gap-4">
                <span className="rounded-lg bg-lavender/40 px-3 py-1 text-xs font-semibold text-deep-purple">
                  {service.category}
                </span>
                <Sparkles size={19} className="text-violet-accent" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-semibold leading-tight">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-graphite/70">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
