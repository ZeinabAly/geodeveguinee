'use client';

import { useTranslations } from 'next-intl';
import { type FormEvent, useState } from 'react';
import { Button } from '@/components/ui/button';

const field =
  'mt-2 w-full rounded-xl border border-border-200 bg-white px-4 py-3.5 text-sm font-normal text-navy-950 outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-600/10';

export function ContactForm() {
  const t = useTranslations('Contact.form');
  const domains = t.raw('domains') as string[];
  const [submitted, setSubmitted] = useState(false);

  // Aucun endpoint d'envoi n'existe encore : on le dit, sans simuler un succès.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  const inputs = [
    { name: 'name', type: 'text', autoComplete: 'name', required: true },
    { name: 'organisation', type: 'text', autoComplete: 'organization', required: false },
    { name: 'email', type: 'email', autoComplete: 'email', required: true },
    { name: 'phone', type: 'tel', autoComplete: 'tel', required: false },
  ];

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5 text-sm font-semibold text-navy-950 sm:grid-cols-2">
      {inputs.map((input) => (
        <label key={input.name}>
          {t(input.name)} {input.required && '*'}
          <input {...input} placeholder={t(`${input.name}Placeholder`)} className={field} />
        </label>
      ))}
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
        <textarea name="message" required rows={5} placeholder={t('messagePlaceholder')} className={field} />
      </label>
      <p className="text-xs font-normal text-slate-600 sm:col-span-2">{t('consent')}</p>
      <div className="sm:col-span-2">
        <Button type="submit" className="w-full !rounded-xl sm:w-auto">{t('submit')}</Button>
        <p role="status" className={submitted ? 'mt-4 border-l-2 border-sun-500 pl-3 font-normal' : ''}>
          {submitted ? t('unavailable') : ''}
        </p>
      </div>
    </form>
  );
}