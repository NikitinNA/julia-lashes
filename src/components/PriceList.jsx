import { CheckCircle2 } from 'lucide-react';
import { priceDetails, prices } from '../data/prices.js';

function PriceList() {
  return (
    <section id="price" className="section-pad scroll-mt-24 bg-pearl" aria-labelledby="price-title">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
          <div>
            <span className="eyebrow">Прайс</span>
            <h2 id="price-title" className="text-4xl font-semibold leading-tight sm:text-5xl">
              Прозрачные цены без лишней суеты
            </h2>
            <p className="mt-4 text-base leading-7 text-graphite/70">
              Стоимость зависит от выбранного эффекта и состояния натуральных ресниц. Перед процедурой Юлия
              подскажет, какой объем будет смотреться гармонично.
            </p>
            <div className="mt-7 grid gap-3">
              {priceDetails.map((detail) => (
                <div key={detail} className="flex items-center gap-3 text-sm font-semibold text-deep-purple">
                  <CheckCircle2 size={18} className="shrink-0 text-violet-accent" aria-hidden="true" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {prices.map((item) => (
              <article key={item.title} className="surface flex min-h-44 flex-col justify-between p-6">
                <div>
                  <h3 className="text-2xl font-semibold leading-tight">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-graphite/70">{item.note}</p>
                </div>
                <p className="mt-6 font-display text-4xl font-semibold text-violet-accent">{item.price}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PriceList;
