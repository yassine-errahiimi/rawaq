import { useState } from 'react';
import { ChevronDown, Layers, Ruler, ShieldCheck, Truck } from 'lucide-react';
import { ArtworkProduct } from '../data/products';

interface CraftsmanshipSectionProps {
  artwork: ArtworkProduct;
}

export function CraftsmanshipSection({ artwork }: CraftsmanshipSectionProps) {
  const [descriptionOpen, setDescriptionOpen] = useState(true);

  return (
    <section id="savoir-faire" className="border-t border-[#E5E3DC] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 space-y-16">
        {/* Accordion: Description & Fiche Technique */}
        <div className="border border-[#E5E3DC] bg-[#FAFAF9]">
          <button
            type="button"
            onClick={() => setDescriptionOpen((prev) => !prev)}
            aria-expanded={descriptionOpen}
            className="w-full px-6 py-4 flex items-center justify-between text-left cursor-pointer hover:bg-[#F4F3F0] transition-colors"
          >
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#141413]">
              Description & Spécifications de l’Œuvre
            </span>
            <ChevronDown
              className={`w-4 h-4 text-[#141413] transition-transform duration-200 ${
                descriptionOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {descriptionOpen && (
            <div className="px-6 pb-6 pt-2 border-t border-[#E5E3DC] grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-[15px] leading-relaxed text-[#363532]">
                  {artwork.description}
                </p>
                <ul className="space-y-2.5 pt-1">
                  {artwork.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#141413]">
                      <span className="w-1.5 h-1.5 bg-[#162A5A] mt-2 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                id="dimensions"
                className="lg:col-span-5 bg-white border border-[#E5E3DC] p-5 space-y-3"
              >
                <h3 className="font-serif text-xl font-semibold text-[#141413]">
                  Fiche Technique Atelier
                </h3>
                <dl className="divide-y divide-[#E5E3DC] text-sm">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#5E5D59]">Dimensions standard</dt>
                    <dd className="font-medium text-[#141413] tabular-nums">{artwork.dimensions}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#5E5D59]">Support</dt>
                    <dd className="font-medium text-[#141413]">Toile coton 380 g/m²</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#5E5D59]">Châssis</dt>
                    <dd className="font-medium text-[#141413]">Pin massif 3,5 cm</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#5E5D59]">Emplacement conseillé</dt>
                    <dd className="font-medium text-[#141413]">Salon, suite, bureau</dd>
                  </div>
                </dl>
              </div>
            </div>
          )}
        </div>

        {/* Pourquoi RAWAQ */}
        <div>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#162A5A] mb-2">
              Standard Galerie RAWAQ
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141413]">
              Une exigence muséale conçue pour les intérieurs contemporains
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border border-[#E5E3DC] p-6 bg-[#FAFAF9]">
              <Layers className="w-5 h-5 text-[#141413] mb-4" />
              <h3 className="font-serif text-xl font-semibold text-[#141413] mb-2">
                Toile & Pigments Durables
              </h3>
              <p className="text-sm text-[#5E5D59] leading-relaxed">
                Impression 12 couleurs à haute densité pigmentaire sur toile coton épaisse, résistante à la lumière naturelle.
              </p>
            </div>

            <div className="border border-[#E5E3DC] p-6 bg-[#FAFAF9]">
              <Ruler className="w-5 h-5 text-[#141413] mb-4" />
              <h3 className="font-serif text-xl font-semibold text-[#141413] mb-2">
                Encadrement Sur Mesure
              </h3>
              <p className="text-sm text-[#5E5D59] leading-relaxed">
                Caisse américaine assemblée avec précision pour un effet flottant épuré, ou toile tendue bord à bord.
              </p>
            </div>

            <div className="border border-[#E5E3DC] p-6 bg-[#FAFAF9]">
              <Truck className="w-5 h-5 text-[#141413] mb-4" />
              <h3 className="font-serif text-xl font-semibold text-[#141413] mb-2">
                Livraison Sécurisée 24h–72h
              </h3>
              <p className="text-sm text-[#5E5D59] leading-relaxed">
                Expédition offerte dans toutes les villes du Maroc sous emballage double protection antichoc.
              </p>
            </div>

            <div className="border border-[#E5E3DC] p-6 bg-[#FAFAF9]">
              <ShieldCheck className="w-5 h-5 text-[#141413] mb-4" />
              <h3 className="font-serif text-xl font-semibold text-[#141413] mb-2">
                Paiement à la Réception
              </h3>
              <p className="text-sm text-[#5E5D59] leading-relaxed">
                Commandez sans risque en 30 secondes et réglez directement au livreur lors de la remise en main propre.
              </p>
            </div>
          </div>
        </div>

        {/* 3-Step Ordering Timeline */}
        <div className="border-t border-[#E5E3DC] pt-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <span className="text-xs font-semibold tracking-widest text-[#162A5A] tabular-nums">
                01. COMMANDE EXPRESS
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#141413] mt-1.5 mb-2">
                Validez votre format
              </h3>
              <p className="text-sm text-[#5E5D59]">
                Renseignez votre nom, ville et téléphone dans le formulaire sans paiement en ligne.
              </p>
            </div>

            <div>
              <span className="text-xs font-semibold tracking-widest text-[#162A5A] tabular-nums">
                02. PRÉPARATION ATELIER
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#141413] mt-1.5 mb-2">
                Confirmation téléphonique
              </h3>
              <p className="text-sm text-[#5E5D59]">
                Un conseiller RAWAQ confirme votre créneau sous 2 heures avant le départ de l’atelier.
              </p>
            </div>

            <div>
              <span className="text-xs font-semibold tracking-widest text-[#162A5A] tabular-nums">
                03. RÉCEPTION À DOMICILE
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#141413] mt-1.5 mb-2">
                Vérifiez et réglez
              </h3>
              <p className="text-sm text-[#5E5D59]">
                Recevez votre tableau prêt à accrocher partout au Maroc et réglez à la livraison.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
