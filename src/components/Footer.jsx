const footerNav = [
  { label: 'Услуги', href: '#services' },
  { label: 'Прайс', href: '#price' },
  { label: 'Работы', href: '#portfolio' },
  { label: 'О мастере', href: '#about' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'Контакты', href: '#contacts' },
];

function Footer() {
  return (
    <footer className="bg-deep-purple py-10 text-white">
      <div className="section-shell">
        <div className="grid gap-8 border-b border-white/10 pb-8 lg:grid-cols-[1.1fr_1fr_1fr]">
          <div>
            <a href="#hero" className="inline-flex items-center gap-3" aria-label="Студия взгляда Юлии Шептицкой">
              <span className="grid h-12 w-12 place-items-center rounded-lg border border-lavender/50 bg-white/10 font-display text-2xl font-semibold text-lavender">
                JL
              </span>
              <span className="max-w-60 text-sm font-semibold leading-tight text-white">
                Студия взгляда Юлии Шептицкой
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/60">
              Наращивание ресниц, ламинирование, оформление и окрашивание бровей.
            </p>
          </div>

          <nav className="grid gap-2" aria-label="Навигация в подвале">
            {footerNav.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-white/70 transition hover:text-lavender">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="text-sm leading-7 text-white/70">
            <p>+7 000 000-00-00</p>
            <p>город placeholder</p>
            <p>адрес placeholder</p>
            <a href="#" className="mt-3 inline-block text-lavender hover:text-white">
              Политика конфиденциальности
            </a>
          </div>
        </div>

        <p className="pt-6 text-sm text-white/50">© Студия взгляда Юлии Шептицкой</p>
      </div>
    </footer>
  );
}

export default Footer;
