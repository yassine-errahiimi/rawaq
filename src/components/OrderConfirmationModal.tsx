import { CheckCircle2, Plus, X, Truck, PhoneCall } from 'lucide-react';
import { POST_PURCHASE_UPSELLS, UpsellOffer, formatDH } from '../data/products';
import { OrderFormData } from './CheckoutPanel';

interface ConfirmedLineItem {
  id: string;
  title: string;
  meta: string;
  price: number;
}

interface OrderConfirmationModalProps {
  isOpen: boolean;
  orderNumber: string;
  customer: OrderFormData | null;
  items: ConfirmedLineItem[];
  totalAmount: number;
  addedPostUpsellIds: string[];
  onAddPostUpsell: (upsell: UpsellOffer) => void;
  onClose: () => void;
}

export function OrderConfirmationModal({
  isOpen,
  orderNumber,
  customer,
  items,
  totalAmount,
  addedPostUpsellIds,
  onAddPostUpsell,
  onClose,
}: OrderConfirmationModalProps) {
  if (!isOpen || !customer) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-confirm-title"
    >
      <div className="bg-[#FAFAF9] border border-[#E5E3DC] w-full max-w-2xl my-auto shadow-2xl overflow-hidden">
        {/* Confirmation Header */}
        <div className="bg-[#141413] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs tracking-wider uppercase text-white/70 tabular-nums">
                Commande {orderNumber} enregistrée
              </p>
              <h2 id="order-confirm-title" className="font-serif text-2xl font-semibold mt-0.5">
                Merci {customer.fullName}, votre œuvre est réservée
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre de confirmation"
            className="text-white/70 hover:text-white p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Delivery Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white border border-[#E5E3DC] p-4 text-sm">
            <div className="flex items-start gap-2.5">
              <PhoneCall className="w-4 h-4 text-[#162A5A] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#141413]">Confirmation sous 2h</p>
                <p className="text-xs text-[#5E5D59] mt-0.5 tabular-nums">
                  Notre équipe vous contactera au {customer.phone} avant l’expédition.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Truck className="w-4 h-4 text-[#162A5A] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#141413]">Livraison à {customer.city}</p>
                <p className="text-xs text-[#5E5D59] mt-0.5 truncate">{customer.address}</p>
              </div>
            </div>
          </div>

          {/* Itemized Receipt */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5E5D59] mb-2.5">
              Récapitulatif de votre commande
            </h3>
            <div className="bg-white border border-[#E5E3DC] divide-y divide-[#E5E3DC]">
              {items.map((item) => (
                <div key={item.id} className="px-4 py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#141413] truncate">{item.title}</p>
                    <p className="text-xs text-[#5E5D59]">{item.meta}</p>
                  </div>
                  <span className="text-sm font-semibold text-[#141413] tabular-nums shrink-0">
                    {formatDH(item.price)}
                  </span>
                </div>
              ))}
              <div className="px-4 py-3 bg-[#F4F3F0] flex items-center justify-between">
                <span className="text-sm font-semibold text-[#141413]">
                  Total à régler à la réception (Livraison offerte)
                </span>
                <span className="text-base font-bold text-[#141413] tabular-nums">
                  {formatDH(totalAmount)}
                </span>
              </div>
            </div>
          </div>

          {/* Post-Purchase One-Click Upsell */}
          <div className="border-t border-[#E5E3DC] pt-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#141413]">
                  Offre Privilège Post-Commande · Jusqu’à -30%
                </h3>
                <p className="text-xs text-[#5E5D59]">
                  Ajoutez une seconde pièce en 1 clic dans le même colis sécurisé sans frais supplémentaires.
                </p>
              </div>
            </div>

            <div
              className={`grid grid-cols-1 gap-3 ${
                POST_PURCHASE_UPSELLS.length > 1 ? 'sm:grid-cols-2' : ''
              }`}
            >
              {POST_PURCHASE_UPSELLS.map((upsell) => {
                const isAdded = addedPostUpsellIds.includes(upsell.id);
                return (
                  <div
                    key={upsell.id}
                    className={`border p-3 bg-white flex gap-3 items-center transition-colors ${
                      isAdded ? 'border-[#162A5A] bg-[#162A5A]/[0.03]' : 'border-[#E5E3DC]'
                    }`}
                  >
                    <img
                      src={upsell.image}
                      alt={upsell.title}
                      referrerPolicy="no-referrer"
                      className="w-14 h-16 object-cover shrink-0 border border-[#E5E3DC]"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[11px] font-medium text-[#162A5A]">
                        {upsell.discountLabel}
                      </span>
                      <p className="text-xs font-semibold text-[#141413] truncate">
                        {upsell.title}
                      </p>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-xs font-bold text-[#141413] tabular-nums">
                          {formatDH(upsell.upsellPrice)}
                        </span>
                        <span className="text-[11px] text-[#8C8A84] line-through tabular-nums">
                          {formatDH(upsell.originalPrice)}
                        </span>
                      </div>
                      <button
                        type="button"
                        disabled={isAdded}
                        onClick={() => onAddPostUpsell(upsell)}
                        className={`mt-2 w-full py-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-wide transition-colors cursor-pointer inline-flex items-center justify-center gap-1 ${
                          isAdded
                            ? 'bg-[#162A5A] text-white cursor-default'
                            : 'bg-[#141413] hover:bg-[#162A5A] text-white'
                        }`}
                      >
                        {isAdded ? (
                          <span>Ajouté au colis</span>
                        ) : (
                          <>
                            <Plus className="w-3 h-3" />
                            <span>Ajouter en 1 clic</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider border border-[#141413] text-[#141413] hover:bg-[#141413] hover:text-white transition-colors cursor-pointer"
            >
              Continuer sur RAWAQ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
