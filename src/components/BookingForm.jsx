import { MessageCircle, Send } from 'lucide-react';
import { useMemo, useState } from 'react';
import { services } from '../data/services.js';

const initialForm = {
  name: '',
  phone: '',
  service: '',
  date: '',
  comment: '',
  consent: false,
};

function BookingForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const serviceOptions = useMemo(() => services.map((service) => service.title), []);

  const updateField = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setIsSubmitted(false);
  };

  const validate = () => {
    const nextErrors = {};
    const phoneDigits = form.phone.replace(/\D/g, '');

    if (form.name.trim().length < 2) {
      nextErrors.name = 'Укажите имя, чтобы мы знали, как к вам обращаться.';
    }

    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Укажите телефон в удобном формате.';
    }

    if (!form.service) {
      nextErrors.service = 'Выберите услугу.';
    }

    if (!form.date) {
      nextErrors.date = 'Выберите желаемую дату.';
    }

    if (!form.consent) {
      nextErrors.consent = 'Нужно согласие на обработку данных.';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setIsSubmitted(false);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
    setForm(initialForm);
  };

  return (
    <section id="booking" className="section-pad scroll-mt-24 bg-deep-purple text-white" aria-labelledby="booking-title">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div>
          <span className="eyebrow text-lavender">Запись</span>
          <h2 id="booking-title" className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Запишитесь на удобное время
          </h2>
          <p className="mt-4 text-base leading-7 text-white/70">
            Оставьте контакт, выберите услугу и желаемую дату. Без подключенного backend форма показывает подтверждение
            на странице, а не отправляет заявку на сервер.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://wa.me/70000000000"
              target="_blank"
              rel="noreferrer"
              className="btn-primary bg-white text-deep-purple hover:bg-lavender"
            >
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href="https://t.me/placeholder_studio"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary border-white/20 bg-white/10 text-white hover:bg-white hover:text-deep-purple"
            >
              <Send size={18} aria-hidden="true" />
              Telegram
            </a>
          </div>
        </div>

        <form className="rounded-lg border border-white/20 bg-white p-5 text-graphite shadow-glow sm:p-7" onSubmit={handleSubmit} noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <label>
              <span className="mb-2 block text-sm font-semibold text-deep-purple">Имя</span>
              <input
                className="field"
                type="text"
                name="name"
                value={form.name}
                onChange={updateField}
                placeholder="Ваше имя"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <p className="error-text">{errors.name}</p>}
            </label>

            <label>
              <span className="mb-2 block text-sm font-semibold text-deep-purple">Телефон</span>
              <input
                className="field"
                type="tel"
                name="phone"
                value={form.phone}
                onChange={updateField}
                placeholder="+7 000 000-00-00"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone && <p className="error-text">{errors.phone}</p>}
            </label>

            <label>
              <span className="mb-2 block text-sm font-semibold text-deep-purple">Услуга</span>
              <select
                className="field"
                name="service"
                value={form.service}
                onChange={updateField}
                aria-invalid={Boolean(errors.service)}
              >
                <option value="">Выберите услугу</option>
                {serviceOptions.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
              {errors.service && <p className="error-text">{errors.service}</p>}
            </label>

            <label>
              <span className="mb-2 block text-sm font-semibold text-deep-purple">Желаемая дата</span>
              <input
                className="field"
                type="date"
                name="date"
                value={form.date}
                onChange={updateField}
                aria-invalid={Boolean(errors.date)}
              />
              {errors.date && <p className="error-text">{errors.date}</p>}
            </label>
          </div>

          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-semibold text-deep-purple">Комментарий</span>
            <textarea
              className="field min-h-32 resize-y"
              name="comment"
              value={form.comment}
              onChange={updateField}
              placeholder="Напишите, какой эффект нравится или какие есть пожелания"
            />
          </label>

          <label className="mt-5 flex items-start gap-3 text-sm leading-6 text-graphite/70">
            <input
              type="checkbox"
              name="consent"
              checked={form.consent}
              onChange={updateField}
              className="mt-1 h-4 w-4 rounded border-deep-purple/25 text-violet-accent focus:ring-violet-accent"
              aria-invalid={Boolean(errors.consent)}
            />
            <span>Я согласна на обработку персональных данных и понимаю, что это frontend-форма без реальной отправки.</span>
          </label>
          {errors.consent && <p className="error-text">{errors.consent}</p>}

          <button type="submit" className="btn-primary mt-7 w-full">
            Записаться
          </button>

          {isSubmitted && (
            <p className="mt-5 rounded-lg bg-lavender/30 px-4 py-3 text-sm font-semibold text-deep-purple" role="status">
              Спасибо! Мы скоро свяжемся с вами.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default BookingForm;
