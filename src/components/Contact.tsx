import React, { useState } from 'react';
import { Phone, Mail, Clock, MapPin } from 'lucide-react';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'dumpster-rental',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [smsConsent, setSmsConsent] = useState(false);
  const [smsConfirmed, setSmsConfirmed] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSmsConsent = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setSmsConsent(checked);
    setSmsConfirmed(checked);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '0f7f907a-6a99-4bb5-a565-f75a904e1122',
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          service: formData.service,
          message: formData.message,
          sms_consent: smsConsent ? 'Yes - opted in' : 'No',
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', phone: '', email: '', service: 'dumpster-rental', message: '' });
        setSmsConsent(false);
        setSmsConfirmed(false);
      } else {
        setError('Something went wrong. Please try again or call us directly.');
      }
    } catch {
      setError('Something went wrong. Please try again or call us directly.');
    }
    setSubmitting(false);
  };

  const inputClasses =
    'w-full px-4 py-3 bg-white text-gray-900 placeholder-gray-400 border-2 border-neutral-300 focus:outline-none focus:border-orange-500 transition-colors';

  const labelClasses = 'block text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2';

  return (
    <Section id="contact" className="bg-ink-800">
      <SectionHeading
        eyebrow="Get Started Today"
        title="Get a Free Quote"
        subtitle="Ready to get started? Contact us today for a free quote on dumpster rental services."
        dark
      />

      <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-white p-8 md:p-10 border-t-4 border-orange-500">
          {submitted ? (
            <div className="text-center py-12">
              <div className="text-green-600 text-6xl mb-4" aria-hidden="true">✓</div>
              <h3 className="font-display uppercase text-2xl text-ink-900 mb-2">Message Sent!</h3>
              <p className="text-gray-600">We'll be in touch shortly to confirm your details.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="contact-name" className={labelClasses}>Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className={labelClasses}>Phone</label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(616) 123-4567"
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className={labelClasses}>Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="contact-service" className={labelClasses}>Service Type</label>
                <select
                  id="contact-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={inputClasses}
                >
                  <option value="dumpster-rental">Dumpster Rental</option>
                  <option value="junk-removal">Junk Removal</option>
                  <option value="cleanout">Cleanout Service</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className={labelClasses}>Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your project..."
                  className={inputClasses}
                />
              </div>
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="smsConsent"
                  checked={smsConsent}
                  onChange={handleSmsConsent}
                  className="mt-1 h-4 w-4 accent-orange-500 cursor-pointer flex-shrink-0"
                />
                <label htmlFor="smsConsent" className="text-xs text-gray-600 cursor-pointer leading-relaxed">
                  <span className="italic">(Optional)</span> I agree to receive SMS messages from Desired Dumpsters regarding my inquiry, booking confirmation, and scheduling. Message frequency varies up to 5 messages per month. Message and data rates may apply. Reply STOP to opt out or HELP for help. View our{' '}
                  <a href="/privacy-policy" className="text-orange-600 underline">Privacy Policy</a>{' '}
                  and{' '}
                  <a href="/terms-and-conditions" className="text-orange-600 underline">Terms &amp; Conditions</a>.
                </label>
              </div>
              {smsConfirmed && (
                <p className="text-green-600 text-xs font-medium">
                  ✓ You have opted in to receive SMS messages from Desired Dumpsters. Reply STOP at any time to unsubscribe.
                </p>
              )}
              {error && <p className="text-red-600 text-sm">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-orange-500 hover:bg-ink-900 text-white font-display uppercase tracking-wider text-lg py-4 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-ink-900 border border-white/15 p-8 md:p-10 space-y-8">
            <h3 className="font-display uppercase text-2xl text-white border-b-2 border-orange-500 pb-4 inline-block">
              Get In Touch
            </h3>

            <div className="space-y-6">
              <a href="tel:+16163147778" className="flex items-start gap-4 group">
                <span className="bg-orange-500 p-3 flex-shrink-0">
                  <Phone className="text-white" size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-neutral-400">Phone</p>
                  <p className="font-display uppercase tracking-wider text-xl text-white group-hover:text-orange-400 transition-colors">
                    (616) 314-7778
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <span className="bg-orange-500 p-3 flex-shrink-0">
                  <Clock className="text-white" size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-neutral-400">Service Hours</p>
                  <p className="text-white font-semibold">Monday - Saturday</p>
                  <p className="text-white font-semibold">7:00 AM - 7:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="bg-orange-500 p-3 flex-shrink-0">
                  <MapPin className="text-white" size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-neutral-400">Service Area</p>
                  <p className="text-white font-semibold">Greater Grand Rapids &amp; West Michigan</p>
                </div>
              </div>

              <a href="mailto:info@desireddumpsters.com" className="flex items-start gap-4 group">
                <span className="bg-orange-500 p-3 flex-shrink-0">
                  <Mail className="text-white" size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-neutral-400">Email</p>
                  <p className="text-white font-semibold group-hover:text-orange-400 transition-colors break-all">
                    info@desireddumpsters.com
                  </p>
                </div>
              </a>
            </div>
          </div>

          <div className="hazard-bar p-1">
            <div className="bg-orange-500 px-6 py-5">
              <p className="font-display uppercase text-white text-lg leading-tight">
                No Hidden Fees &nbsp;/&nbsp; Transparent Pricing &nbsp;/&nbsp; Locally Owned
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
