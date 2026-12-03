import { useState, FormEvent } from 'react';
import {
  User,
  MapPin,
  Navigation,
  Phone,
  Check,
  ShieldCheck,
  Truck,
  Trash2,
} from 'lucide-react';
import {
  ArtworkProduct,
  FrameOption,
  MOROCCAN_CITIES,
  SizeOption,
  formatDH,
} from '../data/products';

export interface ExtraPackItem {
  id: string;
  title: string;
  dimensions: string;
  price: number;
  image: string;
}

export interface OrderFormData {
  fullName: string;
  city: string;
  address: string;
  phone: string;
}

interface CheckoutPanelProps {
  artwork: ArtworkProduct;
  frameOption: FrameOption;
  onFrameOptionChange: (opt: FrameOption) => void;
  sizeOption: SizeOption;
  onSizeOptionChange: (size: SizeOption) => void;
  extraPackItems: ExtraPackItem[];
  onRemovePackItem: (id: string) => void;
  totalPrice: number;
  onSubmitOrder: (formData: OrderFormData) => Promise<boolean>;
}

export function CheckoutPanel({
  artwork,
  frameOption,
  onFrameOptionChange,
  sizeOption,
  onSizeOptionChange,
  extraPackItems,
  onRemovePackItem,
  totalPrice,
  onSubmitOrder,
}: CheckoutPanelProps) {
  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof OrderFormData, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isHeroLeopard = artwork.id === 'leopard-royal';
  const sizeSurcharge = isHeroLeopard && sizeOption === '150x100' ? 450 : 0;
  const framedPrice = artwork.priceFramed + sizeSurcharge;
  const unframedPrice = artwork.priceUnframed + sizeSurcharge;
  const currentUnitPrice = frameOption === 'framed' ? framedPrice : unframedPrice;

  const validateAndSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const nextErrors: Partial<Record<keyof OrderFormData, string>> = {};

    if (fullName.trim().length < 3) {
      nextErrors.fullName = 'Veuillez saisir votre nom complet.';
    }
    if (city.trim().length < 2) {
      nextErrors.city = 'Veuillez indiquer votre ville de livraison.';
    }
    if (address.trim().length < 5) {
      nextErrors.address = 'Veuillez préciser votre adresse ou quartier.';
    }
    const cleanPhone = phone.replace(/[\s\-().]/g, '');
    if (!/^(\+?212|0)[5-7]\d{8}$/.test(cleanPhone) && cleanPhone.length < 9) {
      nextErrors.phone = 'Numéro marocain invalide (ex: 06 12 34 56 78).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const ok = await onSubmitOrder({
        fullName: fullName.trim(),
        city: city.trim(),
        address: address.trim(),
        phone: phone.trim(),
      });
      if (!ok) {
        setSubmitError(
          "Une erreur est survenue lors de l'envoi de votre commande. Veuillez réessayer."
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="checkout-form" className="space-y-6">
      {/* Product Identity & Price Header */}
      <div className="border-b border-[#E5E3DC] pb-5">
        <div className="flex items-center gap-2 text-xs text-[#5E5D59] tracking-wide mb-2">
          <span>{artwork.collection}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {isHeroLeopard && sizeOption === '150x100' ? '150 × 100 cm' : artwork.dimensions}
          </span>
          <span aria-hidden="true">·</span>
          <span>En stock atelier</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141413] tracking-tight leading-[1.12]">
          {artwork.title}
        </h1>
        <p className="text-sm text-[#5E5D59] mt-1.5">{artwork.subtitle}</p>

        <div className="mt-4 flex items-baseline gap-3">
          <span className="text-2xl font-semibold text-[#141413] tabular-nums">
            {formatDH(currentUnitPrice)}
          </span>
          {frameOption === 'unframed' && (
            <span className="text-sm text-[#8C8A84] line-through tabular-nums">
              {formatDH(framedPrice)}
            </span>
          )}
          {frameOption === 'framed' && (
            <span className="text-sm text-[#8C8A84] line-through tabular-nums">
              {formatDH(artwork.compareAtFramed + sizeSurcharge)}
            </span>
          )}
          <span className="text-xs text-[#162A5A] font-medium ml-auto">
            Livraison gratuite
          </span>
        </div>
      </div>

      {/* Format / Size selector (for hero piece) */}
      {isHeroLeopard && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold tracking-wider uppercase text-[#141413]">
              Format
            </span>
            <span className="text-xs text-[#5E5D59]">Épaisseur 3,5 cm</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onSizeOptionChange('120x80')}
              className={`px-3.5 py-2.5 text-left border transition-colors cursor-pointer ${
                sizeOption === '120x80'
                  ? 'border-[#141413] bg-white text-[#141413]'
                  : 'border-[#E5E3DC] bg-[#F4F3F0]/60 text-[#5E5D59] hover:border-[#141413]/40'
              }`}
            >
              <span className="block text-sm font-medium tabular-nums">120 × 80 cm</span>
              <span className="block text-[11px] text-[#5E5D59]">Format Signature</span>
            </button>
            <button
              type="button"
              onClick={() => onSizeOptionChange('150x100')}
              className={`px-3.5 py-2.5 text-left border transition-colors cursor-pointer ${
                sizeOption === '150x100'
                  ? 'border-[#141413] bg-white text-[#141413]'
                  : 'border-[#E5E3DC] bg-[#F4F3F0]/60 text-[#5E5D59] hover:border-[#141413]/40'
              }`}
            >
              <span className="block text-sm font-medium tabular-nums">150 × 100 cm</span>
              <span className="block text-[11px] text-[#5E5D59]">Grand Format (+450 DH)</span>
            </button>
          </div>
        </div>
      )}

      {/* Framing Variant Selector (AVEC CADRE / SANS CADRE) */}
      <div>
        <span className="block text-xs font-semibold tracking-wider uppercase text-[#141413] mb-2">
          Finition du tableau
        </span>
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => onFrameOptionChange('framed')}
            className={`w-full flex items-center justify-between gap-3 p-3 border transition-colors cursor-pointer text-left ${
              frameOption === 'framed'
                ? 'border-[#141413] bg-white shadow-[0_1px_4px_rgba(20,20,19,0.06)]'
                : 'border-[#E5E3DC] bg-[#F4F3F0]/50 hover:border-[#141413]/40'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={artwork.imageCanvas || artwork.imageInterior}
                alt="Avec cadre"
                referrerPolicy="no-referrer"
                className="w-11 h-12 object-cover border-2 border-[#141413] shrink-0"
              />
              <div className="min-w-0">
                <span className="block text-sm font-semibold text-[#141413]">
                  Avec Cadre Caisse Américaine
                </span>
                <span className="block text-xs text-[#5E5D59] truncate">
                  Encadrement architectural sur mesure prêt à poser
                </span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="block text-sm font-semibold text-[#141413] tabular-nums">
                {formatDH(framedPrice)}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onFrameOptionChange('unframed')}
            className={`w-full flex items-center justify-between gap-3 p-3 border transition-colors cursor-pointer text-left ${
              frameOption === 'unframed'
                ? 'border-[#141413] bg-white shadow-[0_1px_4px_rgba(20,20,19,0.06)]'
                : 'border-[#E5E3DC] bg-[#F4F3F0]/50 hover:border-[#141413]/40'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={artwork.imageCanvas || artwork.imageInterior}
                alt="Sans cadre"
                referrerPolicy="no-referrer"
                className="w-11 h-12 object-cover shrink-0"
              />
              <div className="min-w-0">
                <span className="block text-sm font-semibold text-[#141413]">
                  Sans Cadre · Toile Tendue
                </span>
                <span className="block text-xs text-[#5E5D59] truncate">
                  Châssis galerie épais en bois massif
                </span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="block text-xs text-[#8C8A84] line-through tabular-nums">
                {formatDH(framedPrice)}
              </span>
              <span className="block text-sm font-semibold text-[#141413] tabular-nums">
                {formatDH(unframedPrice)}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Extra pack items added from Collection Grid */}
      {extraPackItems.length > 0 && (
        <div className="space-y-2.5">
          {extraPackItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 p-3 border border-[#162A5A] bg-[#162A5A]/[0.03]"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-10 h-12 object-cover shrink-0 border border-[#E5E3DC]"
              />
              <div className="flex-1 min-w-0">
                <span className="block text-xs text-[#162A5A] font-medium">
                  Pack Collection (-15%) · {item.dimensions}
                </span>
                <p className="text-sm font-medium text-[#141413] truncate">{item.title}</p>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <span className="text-sm font-semibold text-[#141413] tabular-nums">
                  +{formatDH(item.price)}
                </span>
                <button
                  type="button"
                  onClick={() => onRemovePackItem(item.id)}
                  aria-label={`Retirer ${item.title}`}
                  className="p-1.5 text-[#5E5D59] hover:text-red-700 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Express COD Checkout Form */}
      <form
        onSubmit={validateAndSubmit}
        noValidate
        className="bg-white border border-[#E5E3DC] p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center justify-between border-b border-[#E5E3DC] pb-3">
          <div>
            <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-[#141413]">
              Commande Express · Paiement à la livraison
            </h2>
            <p className="text-xs text-[#5E5D59] mt-0.5">
              Aucune carte bancaire requise. Réglez à la réception.
            </p>
          </div>
        </div>

        {/* Full Name */}
        <div>
          <label htmlFor="cod-name" className="block text-xs font-semibold text-[#141413] mb-1.5">
            Nom Complet / الاسم الكامل <span className="text-red-700">*</span>
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-[#8C8A84] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="cod-name"
              type="text"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
              }}
              placeholder="Nom Complet / الاسم الكامل"
              className={`w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#FAFAF9] border transition-colors focus:outline-none focus:bg-white ${
                errors.fullName
                  ? 'border-red-700 focus:border-red-700'
                  : 'border-[#E5E3DC] focus:border-[#141413]'
              }`}
            />
          </div>
          {errors.fullName && (
            <p className="text-xs text-red-700 mt-1" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* City & Phone 2-col on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="cod-city" className="block text-xs font-semibold text-[#141413] mb-1.5">
              Ville / المدينة <span className="text-red-700">*</span>
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#8C8A84] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="cod-city"
                type="text"
                list="moroccan-cities"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
                }}
                placeholder="Casablanca, Rabat..."
                className={`w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#FAFAF9] border transition-colors focus:outline-none focus:bg-white ${
                  errors.city
                    ? 'border-red-700 focus:border-red-700'
                    : 'border-[#E5E3DC] focus:border-[#141413]'
                }`}
              />
              <datalist id="moroccan-cities">
                {MOROCCAN_CITIES.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>
            {errors.city && (
              <p className="text-xs text-red-700 mt-1" role="alert">
                {errors.city}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="cod-phone" className="block text-xs font-semibold text-[#141413] mb-1.5">
              Téléphone / رقم الهاتف <span className="text-red-700">*</span>
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#8C8A84] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="cod-phone"
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="06 XX XX XX XX"
                className={`w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#FAFAF9] border transition-colors focus:outline-none focus:bg-white tabular-nums ${
                  errors.phone
                    ? 'border-red-700 focus:border-red-700'
                    : 'border-[#E5E3DC] focus:border-[#141413]'
                }`}
              />
            </div>
            {errors.phone && (
              <p className="text-xs text-red-700 mt-1" role="alert">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        {/* Address */}
        <div>
          <label htmlFor="cod-address" className="block text-xs font-semibold text-[#141413] mb-1.5">
            Adresse de livraison / العنوان <span className="text-red-700">*</span>
          </label>
          <div className="relative">
            <Navigation className="w-4 h-4 text-[#8C8A84] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="cod-address"
              type="text"
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
              }}
              placeholder="Quartier, rue, résidence..."
              className={`w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#FAFAF9] border transition-colors focus:outline-none focus:bg-white ${
                errors.address
                  ? 'border-red-700 focus:border-red-700'
                  : 'border-[#E5E3DC] focus:border-[#141413]'
              }`}
            />
          </div>
          {errors.address && (
            <p className="text-xs text-red-700 mt-1" role="alert">
              {errors.address}
            </p>
          )}
        </div>

        {/* Order Totals Summary */}
        <div className="pt-3 border-t border-[#E5E3DC] space-y-1.5 text-sm">
          <div className="flex items-center justify-between text-[#5E5D59]">
            <span>Livraison nationale (24h–72h)</span>
            <span className="font-medium text-[#141413]">Gratuite</span>
          </div>
          <div className="flex items-center justify-between text-base font-semibold text-[#141413] pt-1">
            <span>Total à payer à la réception</span>
            <span className="tabular-nums text-lg">{formatDH(totalPrice)}</span>
          </div>
        </div>

        {submitError && (
          <p
            className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2"
            role="alert"
          >
            {submitError}
          </p>
        )}

        {/* Primary Conversion CTA */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 px-6 bg-[#141413] hover:bg-[#162A5A] disabled:opacity-70 text-white text-sm font-semibold tracking-wider uppercase transition-colors duration-150 cursor-pointer flex items-center justify-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162A5A]"
        >
          <span>
            {isSubmitting
              ? 'Validation en cours...'
              : `Commander Maintenant — ${formatDH(totalPrice)}`}
          </span>
        </button>

        {/* Compact Reassurance Strip */}
        <div className="grid grid-cols-3 gap-2 pt-2 text-[11px] text-[#5E5D59]">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#141413] shrink-0" />
            <span className="truncate">Paiement à la livraison</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-[#141413] shrink-0" />
            <span className="truncate">Expédition 24h–72h</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-[#141413] shrink-0" />
            <span className="truncate">Garantie atelier</span>
          </div>
        </div>
      </form>
    </div>
  );
}
