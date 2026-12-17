import { useState } from 'react';
import { Check } from 'lucide-react';
import { validateEnquiryForm } from '../utils/enquiryValidation';
import { ESTATE_METADATA } from '../assets/propertyData';

interface EnquirySectionProps {
  onReturnToTop: () => void;
}

export function EnquirySection({ onReturnToTop }: EnquirySectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    email: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateEnquiryForm({ name, email, message });
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmittedRecord({ name: name.trim(), email: email.trim() });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      id="enquiry"
      className="relative z-30 bg-[#0E1117] border-t border-[#F4EFE6]/12"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#C9A96E] mb-4">
              Private Representation
            </p>
            <h2 className="font-editorial text-4xl md:text-5xl font-normal text-[#F4EFE6] leading-[1.1] mb-6 text-balance">
              Request a Private Architectural Dossier
            </h2>
            <p className="text-sm text-[#9B958B] leading-relaxed mb-8">
              Arrange a confidential consultation with the LUXORA advisory team for architectural blueprints, material provenance, or private viewings.
            </p>

            <div className="space-y-4 border-t border-[#F4EFE6]/10 pt-6 text-xs text-[#9B958B]">
              <div>
                <span className="uppercase tracking-[0.16em] text-[#C9A96E] block mb-1">
                  Concept Developer
                </span>
                <span className="text-[#F4EFE6]">{ESTATE_METADATA.brand} Estates (Fictional)</span>
              </div>
              <div>
                <span className="uppercase tracking-[0.16em] text-[#C9A96E] block mb-1">
                  Digital Architecture By
                </span>
                <span className="text-[#F4EFE6]">
                  {ESTATE_METADATA.agency} — Flagship Demonstration
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#0B0C0E] border border-[#F4EFE6]/12 p-6 md:p-10">
            {submittedRecord ? (
              <div
                data-testid="enquiry-confirmation"
                className="py-8 space-y-5"
              >
                <div className="inline-flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#C9A96E]">
                  <Check className="w-4 h-4" />
                  <span>Enquiry Recorded (Local Preview)</span>
                </div>
                <h3 className="font-editorial text-3xl text-[#F4EFE6]">
                  Thank you, {submittedRecord.name}.
                </h3>
                <p className="text-sm text-[#9B958B] leading-relaxed">
                  Your architectural enquiry associated with{' '}
                  <span className="text-[#F4EFE6]">{submittedRecord.email}</span>{' '}
                  has been validated in this interactive preview. Database and email dispatch will be connected in the next production stage.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="px-5 py-2.5 text-xs tracking-[0.14em] uppercase border border-[#F4EFE6]/20 text-[#F4EFE6] hover:border-[#C9A96E] transition-colors cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs tracking-[0.14em] uppercase text-[#9B958B] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Julian Vance"
                    className="w-full bg-[#12151C] border border-[#F4EFE6]/15 px-4 py-3 text-sm text-[#F4EFE6] placeholder:text-[#9B958B]/50 focus:outline-none focus:border-[#C9A96E]"
                  />
                  {errors.name && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs text-[#E5989B]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-xs tracking-[0.14em] uppercase text-[#9B958B] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="julian@vanceholdings.com"
                    className="w-full bg-[#12151C] border border-[#F4EFE6]/15 px-4 py-3 text-sm text-[#F4EFE6] placeholder:text-[#9B958B]/50 focus:outline-none focus:border-[#C9A96E]"
                  />
                  {errors.email && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs text-[#E5989B]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs tracking-[0.14em] uppercase text-[#9B958B] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Specify your interest in Villa Aurelia or request private viewing dates."
                    className="w-full bg-[#12151C] border border-[#F4EFE6]/15 px-4 py-3 text-sm text-[#F4EFE6] placeholder:text-[#9B958B]/50 focus:outline-none focus:border-[#C9A96E] resize-y"
                  />
                  {errors.message && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs text-[#E5989B]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-7 py-3.5 text-xs font-medium tracking-[0.18em] uppercase bg-[#C9A96E] text-[#0B0C0E] hover:bg-[#D8BC87] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Enquire Now
                  </button>
                  <span className="text-[11px] text-[#9B958B]">
                    Preview mode · No external submission
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#F4EFE6]/10 bg-[#0B0C0E]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9B958B]">
          <div className="flex items-center gap-3">
            <span className="font-editorial text-base tracking-[0.2em] text-[#F4EFE6]">
              LUXORA
            </span>
            <span aria-hidden="true">·</span>
            <span>Flagship Visual Demonstration for ZEVAR</span>
          </div>
          <button
            type="button"
            onClick={onReturnToTop}
            className="text-xs tracking-[0.14em] uppercase text-[#C9A96E] hover:text-[#F4EFE6] transition-colors cursor-pointer"
          >
            Return to Arrival
          </button>
        </div>
      </footer>
    </section>
  );
}
