import { Plus, Check, ArrowUpRight } from 'lucide-react';
import { ArtworkProduct, COMPANION_PRODUCTS, formatDH } from '../data/products';

interface CollectionGridProps {
  activeArtworkId: string;
  addedPackIds: string[];
  onInspectArtwork: (product: ArtworkProduct) => void;
  onAddPackUpsell: (product: ArtworkProduct) => void;
}

export function CollectionGrid({
  activeArtworkId,
  addedPackIds,
  onInspectArtwork,
  onAddPackUpsell,
}: CollectionGridProps) {
  return (
    <section id="collection" className="border-t border-[#E5E3DC] bg-[#FAFAF9]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#162A5A] mb-2">
              Associations Murales
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141413]">
              Complétez votre espace · -15% en Pack
            </h2>
          </div>
          <p className="text-sm text-[#5E5D59] max-w-md">
            Sélectionnez une œuvre pour l’inspecter en détail ou ajoutez-la directement à votre commande avec remise pack immédiate.
          </p>
        </div>

        <div className="space-y-6">
          {COMPANION_PRODUCTS.map((product) => {
            const isPackAdded = addedPackIds.includes(product.id);
            const isCurrentlyInspected = activeArtworkId === product.id;
            const packPrice = Math.round(product.priceFramed * 0.85);

            return (
              <article
                key={product.id}
                className="group bg-white border border-[#E5E3DC] grid grid-cols-1 md:grid-cols-12 overflow-hidden transition-shadow duration-200 hover:shadow-[0_12px_28px_-10px_rgba(20,20,19,0.1)]"
              >
                <button
                  type="button"
                  onClick={() => onInspectArtwork(product)}
                  className="md:col-span-5 aspect-[4/5] md:aspect-auto md:h-full bg-[#F1EFEA] overflow-hidden text-left cursor-pointer"
                >
                  <img
                    src={product.imageInterior}
                    alt={product.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#5E5D59]">
                      <span>{product.collection}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{product.dimensions}</span>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => onInspectArtwork(product)}
                        className="text-left cursor-pointer group-hover:text-[#162A5A] transition-colors"
                      >
                        <h3 className="font-serif text-3xl font-semibold text-[#141413] leading-tight">
                          {product.title}
                        </h3>
                      </button>
                      <p className="text-sm text-[#5E5D59] mt-1">{product.subtitle}</p>
                    </div>

                    <p className="text-sm text-[#363532] leading-relaxed max-w-xl">
                      {product.description}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {product.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#141413]">
                          <span className="w-1.5 h-1.5 bg-[#162A5A] mt-2 shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-[#E5E3DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-xl font-semibold text-[#141413] tabular-nums">
                          {formatDH(packPrice)}
                        </span>
                        <span className="text-sm text-[#8C8A84] line-through tabular-nums">
                          {formatDH(product.priceFramed)}
                        </span>
                      </div>
                      <span className="text-xs text-[#162A5A] font-medium">
                        Tarif préférentiel en pack -15%
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onInspectArtwork(product)}
                        className={`py-2.5 px-4 text-xs font-medium border transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap ${
                          isCurrentlyInspected
                            ? 'border-[#141413] bg-[#F4F3F0] text-[#141413]'
                            : 'border-[#E5E3DC] text-[#141413] hover:border-[#141413]'
                        }`}
                      >
                        <span>{isCurrentlyInspected ? 'Affichée' : 'Voir l’œuvre'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onAddPackUpsell(product)}
                        className={`py-2.5 px-5 text-xs font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap ${
                          isPackAdded
                            ? 'bg-[#162A5A] text-white'
                            : 'bg-[#141413] hover:bg-[#162A5A] text-white'
                        }`}
                      >
                        {isPackAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Ajouté au pack</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Ajouter en Pack -15%</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
