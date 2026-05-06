import { Clock3, Eye, HeartHandshake, Shield, Sparkles, Wand2 } from 'lucide-react';

const benefits = [
  {
    icon: Sparkles,
    title: 'Индивидуальный подбор эффекта',
    text: 'Длина, изгиб и объем подбираются под форму глаз и привычный образ.',
  },
  {
    icon: HeartHandshake,
    title: 'Бережная работа',
    text: 'Комфорт во время процедуры и внимательное отношение к натуральным ресницам.',
  },
  {
    icon: Shield,
    title: 'Стерильные инструменты',
    text: 'Чистота рабочего места и безопасная подготовка материалов.',
  },
  {
    icon: Wand2,
    title: 'Комфортная атмосфера',
    text: 'Спокойный ритм процедуры, без спешки и лишнего напряжения.',
  },
  {
    icon: Clock3,
    title: 'Процедура до 2 часов',
    text: 'Время планируется так, чтобы сохранить качество и аккуратность.',
  },
  {
    icon: Eye,
    title: 'Естественный или выразительный результат',
    text: 'Можно выбрать деликатную классику или более заметный объем.',
  },
];

function Benefits() {
  return (
    <section className="section-pad bg-pearl" aria-labelledby="benefits-title">
      <div className="section-shell">
        <div className="max-w-3xl">
          <span className="eyebrow">Почему выбирают студию</span>
          <h2 id="benefits-title" className="text-4xl font-semibold leading-tight sm:text-5xl">
            Детали, из которых складывается доверие
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }) => (
            <article key={title} className="surface p-6">
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-lg bg-deep-purple text-lavender">
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-semibold leading-tight">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-graphite/70">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Benefits;
