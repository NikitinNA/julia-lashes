import { CalendarDays, Instagram, Link2, MapPin, Phone, Send } from 'lucide-react';

const contacts = [
  {
    icon: MapPin,
    label: 'Город',
    value: 'город placeholder',
  },
  {
    icon: MapPin,
    label: 'Адрес',
    value: 'адрес placeholder',
  },
  {
    icon: Phone,
    label: 'Телефон',
    value: '+7 000 000-00-00',
  },
  {
    icon: CalendarDays,
    label: 'График работы',
    value: 'график работы placeholder',
  },
];

function Contacts() {
  return (
    <section id="contacts" className="section-pad scroll-mt-24 bg-milk" aria-labelledby="contacts-title">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div>
          <span className="eyebrow">Контакты</span>
          <h2 id="contacts-title" className="text-4xl font-semibold leading-tight sm:text-5xl">
            Адрес, связь и социальные сети
          </h2>
          <p className="mt-4 text-base leading-7 text-graphite/70">
            Замените placeholder-данные на актуальные контакты студии перед публикацией сайта.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {contacts.map(({ icon: Icon, label, value }) => (
            <article key={label} className="surface p-6">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-lg bg-deep-purple text-lavender">
                <Icon size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-semibold leading-tight">{label}</h3>
              <p className="mt-2 text-sm font-semibold text-graphite/70">{value}</p>
            </article>
          ))}

          <article className="surface p-6 sm:col-span-2">
            <h3 className="text-2xl font-semibold leading-tight">Социальные сети</h3>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="#" className="btn-secondary px-4" aria-label="Instagram студии">
                <Instagram size={18} aria-hidden="true" />
                Instagram placeholder
              </a>
              <a href="#" className="btn-secondary px-4" aria-label="VK студии">
                <Link2 size={18} aria-hidden="true" />
                VK placeholder
              </a>
              <a href="https://t.me/placeholder_studio" target="_blank" rel="noreferrer" className="btn-secondary px-4">
                <Send size={18} aria-hidden="true" />
                Telegram placeholder
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Contacts;
