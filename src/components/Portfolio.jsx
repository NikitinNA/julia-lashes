import { useMemo, useState } from 'react';

const filters = ['Все', 'Классика', '2D', '3D', 'Брови', 'Ламинирование'];

const works = [
  {
    id: 1,
    title: 'Классическое наращивание',
    filter: 'Классика',
    label: 'До / после',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=900&q=85',
    alt: 'Результат классического наращивания ресниц крупным планом',
  },
  {
    id: 2,
    title: 'Наращивание ресниц 2D',
    filter: '2D',
    label: 'Мягкий объем',
    image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=900&q=85',
    alt: 'Мягкий объем ресниц после наращивания 2D',
  },
  {
    id: 3,
    title: 'Наращивание ресниц 3D',
    filter: '3D',
    label: 'Выразительный взгляд',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85',
    alt: 'Выразительный результат после наращивания ресниц 3D',
  },
  {
    id: 4,
    title: 'Оформление бровей',
    filter: 'Брови',
    label: 'Чистая форма',
    image: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=900&q=85',
    alt: 'Оформленные и окрашенные брови после процедуры',
  },
  {
    id: 5,
    title: 'Ламинирование ресниц',
    filter: 'Ламинирование',
    label: 'Натуральный изгиб',
    image: 'https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=900&q=85',
    alt: 'Натуральный изгиб ресниц после ламинирования',
  },
  {
    id: 6,
    title: 'Брови и ресницы',
    filter: 'Брови',
    label: 'Комплексный образ',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=85',
    alt: 'Комплексный результат оформления бровей и ресниц',
  },
];

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('Все');

  const visibleWorks = useMemo(() => {
    if (activeFilter === 'Все') {
      return works;
    }

    return works.filter((work) => work.filter === activeFilter);
  }, [activeFilter]);

  return (
    <section id="portfolio" className="section-pad scroll-mt-24 bg-milk" aria-labelledby="portfolio-title">
      <div className="section-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="eyebrow">Работы</span>
            <h2 id="portfolio-title" className="text-4xl font-semibold leading-tight sm:text-5xl">
              Портфолио с акцентом на чистый результат
            </h2>
            <p className="mt-4 text-base leading-7 text-graphite/70">
              Сетка готова для реальных фото до и после. Сейчас используются визуальные заглушки, чтобы показать
              будущую структуру раздела.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" aria-label="Фильтр работ">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${
                  activeFilter === filter
                    ? 'border-deep-purple bg-deep-purple text-white shadow-soft'
                    : 'border-deep-purple/10 bg-white text-deep-purple hover:border-violet-accent hover:text-violet-accent'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleWorks.map((work) => (
            <article key={work.id} className="group overflow-hidden rounded-lg bg-deep-purple shadow-soft">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={work.image}
                  alt={work.alt}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-end justify-between gap-4 bg-deep-purple p-5 text-white">
                <div>
                  <p className="text-xs font-semibold text-lavender">{work.label}</p>
                  <h3 className="mt-1 text-2xl font-semibold leading-tight text-white">{work.title}</h3>
                </div>
                <span className="rounded-lg bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                  {work.filter}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
