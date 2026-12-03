import { useState, FormEvent } from 'react';
import { Check } from 'lucide-react';
import { BrandMark } from './BrandMark';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-[#E5E3DC] bg-[#F4F3F0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 space-y-12">
        {/* Minimalist Newsletter Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end border-b border-[#E5E3DC] pb-10">
          <div className="md:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5E5D59] mb-2">
              Lettre d’Atelier
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[#141413]">
              Accès prioritaire aux nouvelles éditions RAWAQ
            </h3>
          </div>

          <div className="md:col-span-6">
            {subscribed ? (
              <div className="flex items-center gap-2 text-sm text-[#162A5A] font-medium py-2.5">
                <Check className="w-4 h-4" />
                <span>Merci, votre adresse est inscrite aux prochaines sorties d’atelier.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-center border-b border-[#141413]/40 focus-within:border-[#141413] pb-1.5 gap-3"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Adresse e-mail
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre adresse e-mail"
                  className="flex-1 bg-transparent text-sm text-[#141413] placeholder:text-[#8C8A84] focus:outline-none py-1.5"
                />
                <button
                  type="submit"
                  className="text-xs font-semibold uppercase tracking-widest text-[#141413] hover:text-[#162A5A] transition-colors cursor-pointer whitespace-nowrap py-1.5"
                >
                  S’inscrire
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Brand & Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 items-start">
          <div className="space-y-3">
            <BrandMark />
            <p className="text-xs text-[#5E5D59] leading-relaxed max-w-xs">
              Éditeur d’art mural contemporain grand format. Conception et encadrement artisanal avec livraison partout au Maroc.
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#141413] mb-3">
              Navigation
            </p>
            <ul className="space-y-2 text-[#5E5D59]">
              <li>
                <a href="#showcase" className="hover:text-[#141413] transition-colors">
                  Tableau Léopard Royal
                </a>
              </li>
              <li>
                <a href="#savoir-faire" className="hover:text-[#141413] transition-colors">
                  Qualité & Matériaux
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-[#141413] transition-colors">
                  Autres Œuvres
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#141413] mb-3">
              Service Client Maroc
            </p>
            <p className="text-[#5E5D59]">Atelier Casablanca · Livraison Nationale</p>
            <p className="text-[#5E5D59]">Paiement à la livraison (COD)</p>
            <p className="text-[#5E5D59]">Lun – Sam · 09:00 – 20:00</p>
          </div>
        </div>

        <div className="pt-6 border-t border-[#E5E3DC] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5E5D59]">
          <p>© {new Date().getFullYear()} RAWAQ. Tous droits réservés.</p>
          <p>L’art mural contemporain, livré chez vous.</p>
        </div>
      </div>
    </footer>
  );
}
