'use client';

import { useTranslations } from 'next-intl';
import { type FormEvent, useState } from 'react';
import { Button } from '@/components/ui/button';

const field =
  'mt-2 w-full rounded-sm border border-transparent bg-surface-50 px-3 py-3 text-sm font-normal outline-none transition-colors focus:border-brand-600';

export function ContactForm() {
  const t = useTranslations('Contact.form');
  const domains = t.raw('domains') as string[];
  const [submitted, setSubmitted] = useState(false);

  // Aucun endpoint d'envoi n'existe encore : on le dit, sans simuler un succès.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 grid gap-5 text-sm font-semibold sm:grid-cols-2">
      <label>
        {t('name')} *
        <input
          name="name"
          required
          autoComplete="name"
          placeholder={t('namePlaceholder')}
          className={field}
        />
      </label>
      <label>
        {t('organisation')}
        <input
          name="organisation"
          autoComplete="organization"
          placeholder={t('organisationPlaceholder')}
          className={field}
        />
      </label>
      <label>
        {t('email')} *
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={t('emailPlaceholder')}
          className={field}
        />
      </label>
      <label>
        {t('phone')}
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder={t('phonePlaceholder')}
          className={field}
        />
      </label>
      <label className="sm:col-span-2">
        {t('domain')}
        <select name="domain" defaultValue="" className={field}>
          <option value="">{t('domainPlaceholder')}</option>
          {domains.map((domain) => (
            <option key={domain}>{domain}</option>
          ))}
        </select>
      </label>
      <label className="sm:col-span-2">
        {t('message')} *
        <textarea
          name="message"
          required
          rows={5}
          placeholder={t('messagePlaceholder')}
          className={field}
        />
      </label>
      <p className="text-xs font-normal text-slate-600 sm:col-span-2">{t('consent')}</p>
      <div className="sm:col-span-2">
        <Button type="submit">{t('submit')}</Button>
        <p
          role="status"
          className={submitted ? 'mt-4 border-l-2 border-sun-500 pl-3 font-normal' : ''}
        >
          {submitted ? t('unavailable') : ''}
        </p>
      </div>
    </form>
  );
}
