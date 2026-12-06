import { Clock, Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ContactForm } from './ContactForm';

interface ContactsSectionProps {
  prefillMessage?: string;
  onPrefillConsumed?: () => void;
}

export function ContactsSection({
  prefillMessage,
  onPrefillConsumed,
}: ContactsSectionProps) {
  const { t } = useLanguage();

  const socialLinks = [
    { name: 'Instagram', href: 'https://instagram.com' },
    { name: 'Facebook', href: 'https://facebook.com' },
    { name: 'Telegram', href: 'https://t.me' },
  ];

  return (
    <section
      id="contacts"
      className="bg-[#FAF7F2] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-medium text-[#8C452B] mb-3">
            {t.contacts.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#2A1C16] leading-tight text-balance">
            {t.contacts.title}
          </h2>
          <p className="mt-3 text-base text-[#5A4338] leading-relaxed">
            {t.contacts.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A1C16]">
              {t.contacts.infoTitle}
            </h3>

            <dl className="divide-y divide-[#E4D8C8] border-y border-[#E4D8C8]">
              <div className="py-4 flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#A84A2E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#7A6357]">
                    {t.contacts.addressLabel}
                  </dt>
                  <dd className="text-base font-medium text-[#2A1C16] mt-0.5">
                    {t.contacts.addressValue}
                  </dd>
                  <dd className="text-xs text-[#7A6357] mt-0.5">
                    {t.contacts.addressNote}
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#A84A2E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#7A6357]">
                    {t.contacts.hoursLabel}
                  </dt>
                  <dd className="text-sm sm:text-base text-[#2A1C16] mt-0.5 tabular-nums">
                    {t.contacts.hoursWeekdays}
                  </dd>
                  <dd className="text-sm sm:text-base text-[#2A1C16] tabular-nums">
                    {t.contacts.hoursWeekends}
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#A84A2E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#7A6357]">
                    {t.contacts.phoneLabel}
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href="tel:+380322441892"
                      className="text-base font-medium text-[#2A1C16] hover:text-[#A84A2E] transition-colors tabular-nums"
                    >
                      +38 (032) 244-18-92
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#A84A2E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#7A6357]">
                    {t.contacts.emailLabel}
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href="mailto:hello@dzyga-cafe.ua"
                      className="text-base font-medium text-[#2A1C16] hover:text-[#A84A2E] transition-colors break-all"
                    >
                      hello@dzyga-cafe.ua
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div>
              <p className="text-xs font-medium text-[#7A6357] mb-3">
                {t.contacts.socialsLabel}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-[#F3EDE3] border border-[#DFD2C0] text-sm font-medium text-[#2A1C16] hover:border-[#A84A2E] hover:text-[#A84A2E] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{social.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Feedback Form */}
          <div className="lg:col-span-7">
            <ContactForm
              prefillMessage={prefillMessage}
              onPrefillConsumed={onPrefillConsumed}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
