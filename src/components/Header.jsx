import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { label: 'Услуги', href: '#services' },
  { label: 'Прайс', href: '#price' },
  { label: 'Работы', href: '#portfolio' },
  { label: 'О мастере', href: '#about' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'Контакты', href: '#contacts' },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-deep-purple/90 text-white shadow-soft backdrop-blur-xl">
      <div className="section-shell flex min-h-20 items-center justify-between gap-4">
        <a href="#hero" className="flex items-center gap-3" aria-label="Студия взгляда Юлии Шептицкой">
          <span className="grid h-12 w-12 place-items-center rounded-lg border border-lavender/50 bg-white/10 font-display text-2xl font-semibold text-lavender">
            JL
          </span>
          <span className="hidden max-w-52 text-sm font-semibold leading-tight text-white sm:block">
            Студия взгляда Юлии Шептицкой
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/80 transition hover:text-lavender"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="#booking" className="btn-secondary border-white/20 bg-white/10 text-white hover:bg-white hover:text-deep-purple">
            Записаться
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-lg border border-white/20 bg-white/10 text-white lg:hidden"
          aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-white/10 bg-deep-purple lg:hidden">
          <nav className="section-shell grid gap-1 py-4" aria-label="Мобильная навигация">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="rounded-lg px-2 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/10 hover:text-lavender"
              >
                {item.label}
              </a>
            ))}
            <a href="#booking" onClick={closeMenu} className="btn-primary mt-3 bg-white text-deep-purple hover:bg-lavender">
              Записаться
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
