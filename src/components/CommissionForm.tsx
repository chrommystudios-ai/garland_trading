import { useState } from 'react';

export default function CommissionForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pieceType, setPieceType] = useState('pendant');
  const [budget, setBudget] = useState('1000-2500');
  const [description, setDescription] = useState('');
  const [fileName, setFileName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setPhone('');
    setDescription('');
    setFileName('');
  };

  return (
    <section className="mt-24 pt-16 border-t hairline">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-4">
            BESPOKE ATELIER
          </p>
          <h2 className="font-[var(--font-serif)] text-4xl md:text-5xl text-fg-primary">
            Begin a Commission
          </h2>
          <p className="text-sm text-fg-muted mt-4 leading-relaxed max-w-sm">
            Every bespoke work is sculpted in our Dubai atelier. Share your requirements below for a private consultation. (Demo form)
          </p>
        </div>

        <div className="lg:col-span-7 bg-bg-card border hairline p-8 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-2">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent border-b hairline py-2.5 text-sm text-fg-primary focus:border-accent-blue outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-2">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-transparent border-b hairline py-2.5 text-sm text-fg-primary focus:border-accent-blue outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-2">
                  Piece Type
                </label>
                <select
                  value={pieceType}
                  onChange={(e) => setPieceType(e.target.value)}
                  className="w-full bg-bg-card border-b hairline py-2.5 text-sm text-fg-primary focus:border-accent-blue outline-none cursor-pointer"
                >
                  <option value="pendant">Arabic Calligraphy Pendant</option>
                  <option value="bar">Engraved Commemorative Bar</option>
                  <option value="ring">Bespoke Signet Ring</option>
                  <option value="object">Ceremonial or Desk Object</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-2">
                  Budget (AED)
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full bg-bg-card border-b hairline py-2.5 text-sm text-fg-primary focus:border-accent-blue outline-none cursor-pointer"
                >
                  <option value="500-1000">AED 500 – 1,000</option>
                  <option value="1000-2500">AED 1,000 – 2,500</option>
                  <option value="2500-5000">AED 2,500 – 5,000</option>
                  <option value="5000+">AED 5,000+</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-2">
                Description
              </label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-transparent border-b hairline py-2.5 text-sm text-fg-primary focus:border-accent-blue outline-none resize-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-2">
                Reference Image
              </label>
              <label className="inline-block border hairline px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-fg-primary cursor-pointer hover:bg-bg-soft transition-colors">
                <span>{fileName || 'Attach Reference'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')}
                />
              </label>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="px-8 py-3.5 bg-fg-primary text-fg-on-primary text-[11px] uppercase tracking-[0.22em] cursor-pointer hover:bg-accent-blue transition-colors"
              >
                Submit Request
              </button>
            </div>

            {submitted && (
              <p className="text-sm text-fg-primary pt-2 border-t hairline">
                Thank you. Your commission inquiry has been recorded for demonstration.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
