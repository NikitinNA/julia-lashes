import { Plus } from 'lucide-react';
import { faq } from '../data/faq.js';

function FAQ() {
  return (
    <section className="section-pad bg-pearl" aria-labelledby="faq-title">
      <div className="section-shell">
        <div className="max-w-3xl">
          <span className="eyebrow">FAQ</span>
          <h2 id="faq-title" className="text-4xl font-semibold leading-tight sm:text-5xl">
            Частые вопросы перед записью
          </h2>
        </div>

        <div className="mt-10 grid gap-3">
          {faq.map((item) => (
            <details key={item.question} className="group rounded-lg border border-deep-purple/10 bg-white p-5 shadow-soft">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5">
                <span className="font-display text-2xl font-semibold leading-tight text-deep-purple">{item.question}</span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-lavender/40 text-deep-purple transition group-open:rotate-45">
                  <Plus size={18} aria-hidden="true" />
                </span>
              </summary>
              <p className="mt-4 max-w-4xl text-sm leading-7 text-graphite/70">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
