import React, { useMemo, useState } from 'react';
import { BOOKING_CONTENT } from '../data/siteContent';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

const WEEKDAYS = [
  { key: 'sun', label: 'S' },
  { key: 'mon', label: 'M' },
  { key: 'tue', label: 'T' },
  { key: 'wed', label: 'W' },
  { key: 'thu', label: 'T' },
  { key: 'fri', label: 'F' },
  { key: 'sat', label: 'S' },
] as const;

const INITIAL_FORM_DATA = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  dueDate: '',
  location: '',
  supportNeeds: [] as string[],
};

function formatIsoDate(year: number, monthIndex: number, day: number): string {
  const month = String(monthIndex + 1).padStart(2, '0');
  const paddedDay = String(day).padStart(2, '0');
  return `${year}-${month}-${paddedDay}`;
}

const Booking: React.FC = () => {
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const [viewDate, setViewDate] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedIsoDate, setSelectedIsoDate] = useState<string>(() =>
    formatIsoDate(today.getFullYear(), today.getMonth(), today.getDate()),
  );
  const [selectedTime, setSelectedTime] = useState<string>(BOOKING_CONTENT.timeSlots[2]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  const year = viewDate.getFullYear();
  const monthIndex = viewDate.getMonth();
  const monthLabel = viewDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
  const firstWeekday = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const canGoPrevMonth =
    year > today.getFullYear() ||
    (year === today.getFullYear() && monthIndex > today.getMonth());

  const goToPreviousMonth = () => {
    if (!canGoPrevMonth) return;
    setViewDate(new Date(year, monthIndex - 1, 1));
  };

  const goToNextMonth = () => {
    setViewDate(new Date(year, monthIndex + 1, 1));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCheckbox = (item: string) => {
    setFormData((prev) => ({
      ...prev,
      supportNeeds: prev.supportNeeds.includes(item)
        ? prev.supportNeeds.filter((i) => i !== item)
        : [...prev.supportNeeds, item],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!isSupabaseConfigured || !supabase) {
      setStatusMessage({
        type: 'error',
        text: 'Booking submissions are disabled in preview mode until Supabase credentials are configured.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from('bookings').insert([
        {
          client_name: `${formData.firstName} ${formData.lastName}`.trim(),
          client_email: formData.email,
          requested_date: selectedIsoDate,
          requested_time: selectedTime,
          location: formData.location,
          support_needs: formData.supportNeeds,
          status: 'pending',
        },
      ]);

      if (error) throw error;

      setStatusMessage({
        type: 'success',
        text: `Booking request received for ${selectedIsoDate} at ${selectedTime}! I will be in touch shortly.`,
      });
      setFormData(INITIAL_FORM_DATA);
    } catch (error) {
      console.error('Error booking:', error);
      setStatusMessage({
        type: 'error',
        text: 'Something went wrong submitting your request. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col py-8 px-4 md:px-10 lg:px-20 xl:px-40 bg-secondary dark:bg-dark min-h-screen animate-fade-in">
      <div className="flex flex-col max-w-[1200px] mx-auto w-full flex-1">
        {/* Header */}
        <div className="flex flex-col gap-6 mb-8">
          <div className="flex flex-col gap-3">
            <h1 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">
              {BOOKING_CONTENT.heading}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal max-w-2xl">
              {BOOKING_CONTENT.subtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Calendar & Time Picker */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
            <div className="flex flex-col rounded-xl bg-white dark:bg-dark-surface shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-slate-900 dark:text-white text-lg font-bold leading-tight">
                  {monthLabel}
                </p>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={goToPreviousMonth}
                    disabled={!canGoPrevMonth}
                    aria-label="Previous month"
                    className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <span className="material-symbols-outlined text-xl">chevron_left</span>
                  </button>
                  <button
                    type="button"
                    onClick={goToNextMonth}
                    aria-label="Next month"
                    className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                  >
                    <span className="material-symbols-outlined text-xl">chevron_right</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-y-2 mb-4">
                {WEEKDAYS.map((day) => (
                  <div
                    key={day.key}
                    className="text-slate-400 text-xs font-bold text-center py-2"
                  >
                    {day.label}
                  </div>
                ))}
                {Array.from({ length: firstWeekday }, (_, i) => (
                  <div key={`empty-${i}`} className="aspect-square" />
                ))}
                {days.map((day) => {
                  const dateObj = new Date(year, monthIndex, day);
                  const isoDate = formatIsoDate(year, monthIndex, day);
                  const isPast = dateObj < today;
                  const isSelected = selectedIsoDate === isoDate;

                  return (
                    <button
                      key={isoDate}
                      type="button"
                      disabled={isPast}
                      onClick={() => setSelectedIsoDate(isoDate)}
                      className={`aspect-square flex items-center justify-center rounded-full text-sm transition-colors ${
                        isSelected
                          ? 'bg-primary text-white font-bold shadow-md shadow-primary/30 dark:shadow-none'
                          : isPast
                            ? 'text-slate-300 dark:text-slate-600 cursor-not-allowed'
                            : 'text-slate-900 dark:text-white font-medium hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              {/* Time Slots */}
              <div className="border-t border-slate-100 dark:border-slate-700 pt-4">
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-3">
                  Preferred Time ({selectedIsoDate})
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {BOOKING_CONTENT.timeSlots.map((slot) => {
                    const active = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-colors ${
                          active
                            ? 'bg-primary text-white border-primary'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:border-primary/50'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Intake Form linked to Supabase */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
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

              {/* Personal Details */}
              <div className="flex flex-col gap-5 p-6 rounded-xl bg-white dark:bg-dark-surface shadow-sm border border-slate-200 dark:border-slate-700">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Your Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-firstName"
                      className="text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                      First Name
                    </label>
                    <input
                      id="booking-firstName"
                      required
                      name="firstName"
                      onChange={handleChange}
                      value={formData.firstName}
                      type="text"
                      className="form-input rounded-lg border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:border-primary focus:ring-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-lastName"
                      className="text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                      Last Name
                    </label>
                    <input
                      id="booking-lastName"
                      required
                      name="lastName"
                      onChange={handleChange}
                      value={formData.lastName}
                      type="text"
                      className="form-input rounded-lg border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:border-primary focus:ring-primary"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-email"
                      className="text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="booking-email"
                      required
                      name="email"
                      onChange={handleChange}
                      value={formData.email}
                      type="email"
                      className="form-input rounded-lg border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:border-primary focus:ring-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-phone"
                      className="text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                      Phone Number
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      onChange={handleChange}
                      value={formData.phone}
                      type="tel"
                      className="form-input rounded-lg border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:border-primary focus:ring-primary"
                    />
                  </div>
                </div>
              </div>

              {/* Care Details */}
              <div className="flex flex-col gap-5 p-6 rounded-xl bg-white dark:bg-dark-surface shadow-sm border border-slate-200 dark:border-slate-700">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Care Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-dueDate"
                      className="text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                      Estimated Due Date
                    </label>
                    <input
                      id="booking-dueDate"
                      name="dueDate"
                      onChange={handleChange}
                      value={formData.dueDate}
                      type="date"
                      className="form-input rounded-lg border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:border-primary focus:ring-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-location"
                      className="text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                      Location
                    </label>
                    <input
                      id="booking-location"
                      name="location"
                      onChange={handleChange}
                      value={formData.location}
                      type="text"
                      className="form-input rounded-lg border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white focus:border-primary focus:ring-primary"
                      placeholder={BOOKING_CONTENT.locationPlaceholder}
                    />
                  </div>
                </div>
              </div>

              {/* Support Needs */}
              <div className="flex flex-col gap-5 p-6 rounded-xl bg-white dark:bg-dark-surface shadow-sm border border-slate-200 dark:border-slate-700">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Support Needs</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {BOOKING_CONTENT.supportNeeds.map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 cursor-pointer hover:border-primary/50 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={formData.supportNeeds.includes(item)}
                        onChange={() => handleCheckbox(item)}
                        className="form-checkbox text-primary rounded border-slate-300 dark:border-slate-500 focus:ring-primary h-5 w-5"
                      />
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                        {item}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4 mt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 bg-primary hover:bg-primary-hover disabled:opacity-50 text-white text-lg font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? 'Sending...' : 'Schedule Consultation'}
                  {!isSubmitting && (
                    <span className="material-symbols-outlined">arrow_forward</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;