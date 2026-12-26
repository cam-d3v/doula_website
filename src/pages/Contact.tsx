import React, { useState } from 'react';
import { CONTACT_CONTENT } from '../data/siteContent';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

const INITIAL_FORM_DATA = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  services: [] as string[],
  dueDate: '',
  babyName: '',
  goals: '',
};

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCheckbox = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!isSupabaseConfigured || !supabase) {
      setStatusMessage({
        type: 'error',
        text: 'Contact submissions are disabled in preview mode until Supabase credentials are configured.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('contacts').insert([
        {
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          address: {
            line1: '',
            city: '',
            state: '',
            zip: '',
          },
          services_interested: formData.services,
          due_date: formData.dueDate || null,
          baby_names: formData.babyName,
          goals: formData.goals,
        },
      ]);

      if (error) throw error;

      setStatusMessage({
        type: 'success',
        text: 'Message sent successfully! We will be in touch shortly.',
      });
      setFormData(INITIAL_FORM_DATA);
    } catch (error) {
      console.error('Error sending contact message:', error);
      setStatusMessage({
        type: 'error',
        text: 'Error sending message. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative w-full animate-fade-in">
      {/* Background Graphic and Header */}
      <div className="w-full bg-secondary h-48 absolute top-0 left-0 z-0 overflow-hidden">
        <svg
          className="absolute bottom-0 w-full h-16 text-white dark:text-dark fill-current"
          preserveAspectRatio="none"
          viewBox="0 0 1440 320"
        >
          <path
            d="M0,224L80,213.3C160,203,320,181,480,181.3C640,181,800,203,960,218.7C1120,235,1280,245,1360,250.7L1440,256L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
            fillOpacity="1"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16 pt-8">
          <h1 className="font-serif text-4xl md:text-5xl text-slate-900 dark:text-white mb-4">
            {CONTACT_CONTENT.headingPrefix}{' '}
            <span className="underline decoration-primary decoration-2 underline-offset-4">
              {CONTACT_CONTENT.headingAccent}
            </span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            {CONTACT_CONTENT.subtitle}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Sticky Image */}
          <div className="w-full lg:w-1/3 lg:sticky lg:top-32">
            <div className="overflow-hidden rounded-xl shadow-lg transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500 border-4 border-white dark:border-slate-800">
              <div
                className="aspect-[3/4] bg-cover bg-center"
                style={{ backgroundImage: `url("${CONTACT_CONTENT.imageUrl}")` }}
              />
            </div>
          </div>

          {/* Form */}
          <div className="w-full lg:w-2/3 bg-white dark:bg-dark-surface p-8 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
            <form className="flex flex-col gap-10" onSubmit={handleSubmit}>
              {statusMessage && (
                <div
                  role="status"
                  className={`p-4 rounded-xl border text-sm font-medium ${
                    statusMessage.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-200'
                      : 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-200'
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}

              {/* Mother's Info */}
              <div className="flex flex-col gap-6">
                <div className="border-b border-slate-100 dark:border-slate-700 pb-2">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                    Mother&apos;s Information
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="contact-firstName"
                      className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      First Name
                    </label>
                    <input
                      id="contact-firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      type="text"
                      className="form-input w-full rounded border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:border-primary focus:ring-primary text-sm p-2.5"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="contact-lastName"
                      className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Last Name
                    </label>
                    <input
                      id="contact-lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      type="text"
                      className="form-input w-full rounded border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:border-primary focus:ring-primary text-sm p-2.5"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="contact-email"
                    className="text-base font-bold text-slate-800 dark:text-white"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    type="email"
                    className="form-input w-full rounded border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:border-primary focus:ring-primary text-sm p-2.5"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="contact-phone"
                    className="text-base font-bold text-slate-800 dark:text-white"
                  >
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    type="tel"
                    className="form-input w-full rounded border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:border-primary focus:ring-primary text-sm p-2.5"
                  />
                </div>
              </div>

              {/* Services Interest */}
              <div className="flex flex-col gap-3 border-t border-slate-100 dark:border-slate-700 pt-8">
                <h3 className="text-base font-bold text-slate-800 dark:text-white">
                  What services are you interested in?
                </h3>
                <div className="flex flex-col gap-2">
                  {CONTACT_CONTENT.serviceOptions.map((service) => (
                    <label key={service} className="inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.services.includes(service)}
                        onChange={() => handleCheckbox(service)}
                        className="form-checkbox text-primary border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:ring-primary rounded"
                      />
                      <span className="ml-2 text-sm text-slate-600 dark:text-slate-300">
                        {service}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Due Date & Baby Name */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 dark:border-slate-700 pt-8">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="contact-dueDate"
                    className="text-base font-bold text-slate-800 dark:text-white"
                  >
                    Estimated Due Date
                  </label>
                  <input
                    id="contact-dueDate"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                    type="date"
                    className="form-input w-full rounded border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:border-primary focus:ring-primary text-sm p-2.5"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="contact-babyName"
                    className="text-base font-bold text-slate-800 dark:text-white"
                  >
                    Name(s) of Baby
                  </label>
                  <input
                    id="contact-babyName"
                    name="babyName"
                    value={formData.babyName}
                    onChange={handleChange}
                    type="text"
                    className="form-input w-full rounded border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:border-primary focus:ring-primary text-sm p-2.5"
                  />
                </div>
              </div>

              {/* Goals */}
              <div className="flex flex-col gap-1 border-t border-slate-100 dark:border-slate-700 pt-8">
                <label
                  htmlFor="contact-goals"
                  className="text-base font-bold text-slate-800 dark:text-white"
                >
                  What are your primary goals for having a postpartum doula?
                </label>
                <textarea
                  id="contact-goals"
                  name="goals"
                  value={formData.goals}
                  onChange={handleChange}
                  rows={4}
                  className="form-textarea w-full rounded border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:border-primary focus:ring-primary text-sm p-2.5"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-primary hover:bg-primary-hover disabled:opacity-50 text-white font-bold py-3 px-8 rounded shadow-md transition-all duration-200 uppercase tracking-wider text-sm w-full md:w-auto"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;