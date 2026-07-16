import { useState, type FormEvent } from 'react';
import { X, Check, Loader2, Phone } from 'lucide-react';
import { COMPANY } from '../data';

interface QuoteModalProps {
  open: boolean;
  onClose: () => void;
}

const fenceOptions = [
  'Wood / Cedar',
  'Vinyl',
  'Aluminum',
  'Ornamental Iron',
  'Chain Link',
  'Not sure yet',
];

export default function QuoteModal({ open, onClose }: QuoteModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    fenceType: '',
    message: '',
  });

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', phone: '', email: '', address: '', fenceType: '', message: '' });
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-forest-950/70 backdrop-blur-sm animate-fade-in"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto scrollbar-hide rounded-3xl bg-white shadow-soft-lg animate-scale-in">
        {/* Header */}
        <div className="relative bg-forest-800 px-8 py-6">
          <button
            onClick={handleClose}
            className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <h3 className="font-display text-2xl font-bold text-white">
            {submitted ? 'Thank You!' : 'Get Your Free Estimate'}
          </h3>
          <p className="mt-1 text-sm text-white/70">
            {submitted
              ? "We'll be in touch within 24 hours."
              : 'Fill out the form and we\'ll call you within 24 hours.'}
          </p>
        </div>

        {/* Body */}
        <div className="px-8 py-7">
          {submitted ? (
            <div className="flex flex-col items-center py-8 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-forest-50">
                <Check className="h-10 w-10 text-forest-600" strokeWidth={2.5} />
              </div>
              <h4 className="mt-6 font-display text-xl font-bold text-charcoal-900">
                Request Received
              </h4>
              <p className="mt-2 text-charcoal-500">
                Thanks for reaching out! One of our fencing experts will call you within 24 hours to schedule your free on-site consultation.
              </p>
              <a
                href={COMPANY.phoneHref}
                className="mt-6 flex items-center gap-2 text-sm font-semibold text-forest-700 hover:text-forest-900"
              >
                <Phone className="h-4 w-4" />
                Need to talk now? Call {COMPANY.phone}
              </a>
              <button
                onClick={handleClose}
                className="mt-6 rounded-full bg-forest-800 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-900"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Field label="Full Name" required>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="form-input"
                    placeholder="John Smith"
                  />
                </Field>
                <Field label="Phone" required>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="form-input"
                    placeholder="(405) 555-0100"
                  />
                </Field>
              </div>

              <Field label="Email">
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="form-input"
                  placeholder="john@example.com"
                />
              </Field>

              <Field label="Property Address">
                <input
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="form-input"
                  placeholder="123 Main St, Edmond, OK"
                />
              </Field>

              <Field label="Fence Type">
                <select
                  value={form.fenceType}
                  onChange={(e) => setForm({ ...form, fenceType: e.target.value })}
                  className="form-input"
                >
                  <option value="">Select an option...</option>
                  {fenceOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </Field>

              <Field label="Project Details">
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={3}
                  className="form-input resize-none"
                  placeholder="Tell us about your project..."
                />
              </Field>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Request My Free Quote'
                )}
              </button>
              <p className="text-center text-xs text-charcoal-400">
                No obligation. We typically respond within 24 hours.
              </p>
            </form>
          )}
        </div>
      </div>

      <style>{`
        .form-input {
          width: 100%;
          border-radius: 0.75rem;
          border: 1.5px solid #d6d6d6;
          background: #f7f7f7;
          padding: 0.75rem 1rem;
          font-size: 0.95rem;
          color: #2e2e2e;
          transition: all 0.2s;
        }
        .form-input:focus {
          outline: none;
          border-color: #5d8a78;
          background: white;
          box-shadow: 0 0 0 3px rgba(61, 109, 91, 0.12);
        }
        .form-input::placeholder { color: #b3b3b3; }
      `}</style>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-charcoal-700">
        {label} {required && <span className="text-gold-600">*</span>}
      </span>
      {children}
    </label>
  );
}
