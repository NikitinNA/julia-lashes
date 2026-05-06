import { Star } from 'lucide-react';
import { reviews } from '../data/reviews.js';

function Reviews() {
  return (
    <section id="reviews" className="section-pad scroll-mt-24 bg-milk" aria-labelledby="reviews-title">
      <div className="section-shell">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="eyebrow">Отзывы</span>
            <h2 id="reviews-title" className="text-4xl font-semibold leading-tight sm:text-5xl">
              Когда результат выглядит аккуратно и держится красиво
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-graphite/70">
            Здесь можно заменить карточки на реальные скриншоты из мессенджеров или социальных сетей.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((review) => (
            <article key={`${review.name}-${review.service}`} className="surface p-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold leading-tight">{review.name}</h3>
                  <p className="mt-1 text-sm text-graphite/60">{review.service}</p>
                </div>
                <div className="flex items-center gap-1 rounded-lg bg-lavender/40 px-3 py-2 text-sm font-bold text-deep-purple">
                  <Star size={16} className="fill-violet-accent text-violet-accent" aria-hidden="true" />
                  {review.rating}
                </div>
              </div>
              <p className="text-sm leading-7 text-graphite/70">{review.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
