import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES_CONTENT } from '../data/siteContent';

const Services: React.FC = () => {
  const {
    hero,
    packagesEyebrow,
    packagesHeading,
    packages,
    whyChoose,
    faqHeading,
    faqNote,
    faqs,
  } = SERVICES_CONTENT;

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="relative py-16 bg-white dark:bg-dark-surface">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 dark:opacity-10 pointer-events-none"
          style={{ backgroundImage: `url("${hero.backgroundImageUrl}")` }}
        />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
            {hero.heading}
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">{hero.subtitle}</p>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="py-20 px-4 bg-secondary dark:bg-dark">
        <div className="max-w-[1100px] mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-primary font-bold tracking-wider uppercase text-sm mb-2">
              {packagesEyebrow}
            </h3>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
              {packagesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={
                  pkg.featured
                    ? 'flex flex-col rounded-2xl bg-white dark:bg-dark-surface p-8 shadow-md hover:shadow-xl transition-all border-2 border-primary relative overflow-hidden'
                    : 'flex flex-col rounded-2xl bg-white dark:bg-dark-surface p-8 shadow-sm hover:shadow-xl transition-all border border-slate-200 dark:border-slate-700'
                }
              >
                {pkg.featured && (
                  <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
                )}
                <div className="mb-6">
                  <div className="flex justify-between items-start gap-3 mb-2">
                    <div>
                      <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white">
                        {pkg.name}
                      </h3>
                      <p className="text-sm font-medium text-primary">{pkg.subtitle}</p>
                    </div>
                    {pkg.badge && (
                      <span
                        className={`${pkg.badgeClass} text-xs font-bold px-3 py-1 rounded-full shrink-0`}
                      >
                        {pkg.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1.5 mt-4">
                    <span className="text-4xl font-black text-slate-900 dark:text-white">
                      {pkg.price}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 font-medium">
                      {pkg.unit}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{pkg.note}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                    {pkg.description}
                  </p>
                </div>
                <div className="h-px bg-slate-100 dark:bg-slate-700 w-full mb-6" />
                <ul className="flex-1 space-y-3.5 mb-8">
                  {pkg.features.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <span className="material-symbols-outlined text-primary text-xl">
                        check
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/booking"
                  className={
                    pkg.featured
                      ? 'w-full py-3 rounded-xl bg-primary text-white font-bold text-center hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20 dark:shadow-none'
                      : 'w-full py-3 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white font-bold text-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors'
                  }
                >
                  {pkg.ctaLabel}
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-slate-500 dark:text-slate-400">
              Don&apos;t see exactly what you need?{' '}
              <Link to="/contact" className="text-primary font-bold hover:underline">
                Contact Charlene for a custom care plan.
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Feature Section */}
      <div className="py-20 bg-white dark:bg-dark-surface">
        <div className="max-w-[960px] mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            {whyChoose.heading}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mb-12 max-w-2xl mx-auto">
            {whyChoose.subtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyChoose.features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-xl border border-slate-100 dark:border-slate-700 bg-secondary dark:bg-dark hover:-translate-y-1 transition-transform"
              >
                <div className="inline-flex p-3 rounded-full bg-primary/10 text-primary mb-4">
                  <span className="material-symbols-outlined text-3xl">{feature.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-20 bg-secondary dark:bg-dark">
        <div className="max-w-[800px] mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
              {faqHeading}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{faqNote}</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl bg-white dark:bg-dark-surface p-6 [&_summary::-webkit-details-marker]:hidden cursor-pointer shadow-sm"
              >
                <summary className="flex items-center justify-between gap-1.5 text-slate-900 dark:text-white font-bold text-lg">
                  <h3>{faq.q}</h3>
                  <span className="material-symbols-outlined transition group-open:-rotate-180">
                    expand_more
                  </span>
                </summary>
                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300 text-sm">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;