import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { ContactFormData, ContactFormErrors } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { Button } from './Button';

interface ContactFormProps {
  prefillMessage?: string;
  onPrefillConsumed?: () => void;
}

const INITIAL_FORM_DATA: ContactFormData = {
  name: '',
  phone: '',
  email: '',
  message: '',
};

function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!/^(?:\+?\d|\+?\(\d)[\d\s\-()]+$/.test(trimmed)) {
    return false;
  }
  const openParens = (trimmed.match(/\(/g) || []).length;
  const closeParens = (trimmed.match(/\)/g) || []).length;
  if (openParens !== closeParens || openParens > 1) {
    return false;
  }
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15;
}

function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/.test(
    trimmed
  );
}

export function ContactForm({ prefillMessage, onPrefillConsumed }: ContactFormProps) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (prefillMessage) {
      setFormData((prev) => ({
        ...prev,
        message: prefillMessage,
      }));
      setIsSubmitted(false);
      setErrors((prev) => ({ ...prev, message: undefined }));
      onPrefillConsumed?.();
    }
  }, [prefillMessage, onPrefillConsumed]);

  const validate = (data: ContactFormData): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};
    const trimmedName = data.name.trim();
    const trimmedPhone = data.phone.trim();
    const trimmedEmail = data.email.trim();
    const trimmedMessage = data.message.trim();

    if (!trimmedName) {
      nextErrors.name = 'nameRequired';
    }

    if (!trimmedPhone && !trimmedEmail) {
      nextErrors.contact = 'contactRequired';
    } else {
      if (trimmedPhone && !isValidPhone(trimmedPhone)) {
        nextErrors.phone = 'phoneInvalid';
      }
      if (trimmedEmail && !isValidEmail(trimmedEmail)) {
        nextErrors.email = 'emailInvalid';
      }
    }

    if (!trimmedMessage) {
      nextErrors.message = 'messageRequired';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (isSubmitted) {
      setIsSubmitted(false);
    }
    setErrors((prev) => {
      const updated = { ...prev, [field]: undefined };
      if (field === 'phone' || field === 'email') {
        updated.contact = undefined;
      }
      return updated;
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitted(false);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
    setFormData(INITIAL_FORM_DATA);
  };

  const inputBaseClass =
    'w-full min-h-[44px] px-3.5 py-2.5 bg-[#FAF7F2] border rounded-lg text-sm sm:text-base text-[#2A1C16] placeholder:text-[#8E7A6D] transition-colors focus:outline-none focus:ring-2';

  const getBorderClass = (hasError: boolean) =>
    hasError
      ? 'border-[#A63329] focus:border-[#A63329] focus:ring-[#A63329]/20'
      : 'border-[#D8C9B5] focus:border-[#A84A2E] focus:ring-[#A84A2E]/20';

  return (
    <div className="bg-[#FFFDF9] border border-[#E4D8C8] rounded-2xl p-6 sm:p-8">
      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A1C16]">
        {t.contacts.formTitle}
      </h3>
      <p className="mt-2 text-sm text-[#5A4338] leading-relaxed">
        {t.contacts.formSubtitle}
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-[#2A1C16] mb-1.5"
          >
            {t.contacts.fields.nameLabel} <span className="text-[#A84A2E]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={formData.name}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            placeholder={t.contacts.fields.namePlaceholder}
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={`${inputBaseClass} ${getBorderClass(Boolean(errors.name))}`}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-sm text-[#A63329]"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.contacts.errors[errors.name]}</span>
            </p>
          )}
        </div>

        {/* Phone & Email */}
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-phone"
                className="block text-sm font-medium text-[#2A1C16] mb-1.5"
              >
                {t.contacts.fields.phoneLabel}
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleFieldChange('phone', e.target.value)}
                placeholder={t.contacts.fields.phonePlaceholder}
                aria-invalid={Boolean(errors.phone || errors.contact)}
                aria-describedby={
                  errors.phone
                    ? 'contact-phone-error'
                    : errors.contact
                    ? 'contact-method-error'
                    : undefined
                }
                className={`${inputBaseClass} ${getBorderClass(
                  Boolean(errors.phone || errors.contact)
                )}`}
              />
              {errors.phone && (
                <p
                  id="contact-phone-error"
                  role="alert"
                  className="mt-1.5 flex items-start gap-1.5 text-xs sm:text-sm text-[#A63329]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t.contacts.errors[errors.phone]}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-[#2A1C16] mb-1.5"
              >
                {t.contacts.fields.emailLabel}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                placeholder={t.contacts.fields.emailPlaceholder}
                aria-invalid={Boolean(errors.email || errors.contact)}
                aria-describedby={
                  errors.email
                    ? 'contact-email-error'
                    : errors.contact
                    ? 'contact-method-error'
                    : undefined
                }
                className={`${inputBaseClass} ${getBorderClass(
                  Boolean(errors.email || errors.contact)
                )}`}
              />
              {errors.email && (
                <p
                  id="contact-email-error"
                  role="alert"
                  className="mt-1.5 flex items-start gap-1.5 text-xs sm:text-sm text-[#A63329]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t.contacts.errors[errors.email]}</span>
                </p>
              )}
            </div>
          </div>

          {errors.contact ? (
            <p
              id="contact-method-error"
              role="alert"
              className="mt-2 flex items-start gap-1.5 text-xs sm:text-sm text-[#A63329]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t.contacts.errors[errors.contact]}</span>
            </p>
          ) : (
            <p className="mt-2 text-xs text-[#7A6357]">
              {t.contacts.fields.contactHint}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-[#2A1C16] mb-1.5"
          >
            {t.contacts.fields.messageLabel} <span className="text-[#A84A2E]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={(e) => handleFieldChange('message', e.target.value)}
            placeholder={t.contacts.fields.messagePlaceholder}
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className={`w-full px-3.5 py-2.5 bg-[#FAF7F2] border rounded-lg text-sm sm:text-base text-[#2A1C16] placeholder:text-[#8E7A6D] transition-colors focus:outline-none focus:ring-2 resize-y ${getBorderClass(
              Boolean(errors.message)
            )}`}
          />
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-sm text-[#A63329]"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.contacts.errors[errors.message]}</span>
            </p>
          )}
        </div>

        {isSubmitted && (
          <div
            role="status"
            aria-live="polite"
            className="p-4 rounded-xl bg-[#EDF3EA] border border-[#B9CEB0] text-[#26421F]"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#356328]" aria-hidden="true" />
              <div>
                <p className="text-sm sm:text-base font-semibold">
                  {t.contacts.successMessage}
                </p>
                <p className="text-xs sm:text-sm mt-1 text-[#37542F]">
                  {t.contacts.demoNote}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="pt-1">
          <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
            {t.contacts.fields.submitButton}
          </Button>
        </div>
      </form>
    </div>
  );
}
