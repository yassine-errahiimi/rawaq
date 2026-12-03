import { useState } from 'react';
import { X, ShoppingBag } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  itemCount: number;
  onOrderClick: () => void;
}

export function Navbar({ itemCount, onOrderClick }: NavbarProps) {
  const [bannerVisible, setBannerVisible] = useState(true);

  return (
    <div className="relative md:sticky md:top-0 z-40 bg-[#FAFAF9]/95 backdrop-blur-sm border-b border-[#E5E3DC]">
      {bannerVisible && (
        <div className="bg-[#141413] text-[#FAFAF9] px-4 py-2 text-xs tracking-wide">
          <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-4">
            <span className="w-4 shrink-0 hidden sm:block" aria-hidden="true" />
            <p className="text-center truncate font-normal">
              Livraison offerte partout au Maroc · Paiement à la réception · Édition Atelier RAWAQ
            </p>
            <button
              type="button"
              onClick={() => setBannerVisible(false)}
              aria-label="Fermer l'annonce"
              className="text-[#FAFAF9]/70 hover:text-white transition-colors shrink-0 p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <header className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#162A5A]"
          aria-label="RAWAQ Accueil"
        >
          <BrandMark />
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E5D59]">
          <a
            href="#showcase"
            className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            L’Œuvre
          </a>
          <a
            href="#savoir-faire"
            className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            Savoir-Faire
          </a>
          <a
            href="#dimensions"
            className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            Dimensions
          </a>
          <a
            href="#collection"
            className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            Collection
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOrderClick}
            className="inline-flex items-center gap-2.5 bg-[#141413] hover:bg-[#162A5A] text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162A5A]"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Commander</span>
            {itemCount > 1 && (
              <span className="tabular-nums text-[11px] bg-white/15 px-1.5 py-0.5 rounded">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </header>
    </div>
  );
}
