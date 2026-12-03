import { useEffect, useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ProductGallery } from './components/ProductGallery';
import {
  CheckoutPanel,
  ExtraPackItem,
  OrderFormData,
} from './components/CheckoutPanel';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { CollectionGrid } from './components/CollectionGrid';
import { Footer } from './components/Footer';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import {
  ArtworkProduct,
  FrameOption,
  HERO_ARTWORK,
  SizeOption,
  UpsellOffer,
  formatDH,
} from './data/products';
import { sendOrderToGoogleSheet } from './services/googleSheets';
import { trackPixelEvent } from './services/metaPixel';

interface ConfirmedOrderState {
  orderNumber: string;
  customer: OrderFormData;
  items: { id: string; title: string; meta: string; price: number }[];
  addedPostUpsellIds: string[];
}

export default function App() {
  const [activeArtwork, setActiveArtwork] = useState<ArtworkProduct>(HERO_ARTWORK);
  const [frameOption, setFrameOption] = useState<FrameOption>('framed');
  const [sizeOption, setSizeOption] = useState<SizeOption>('120x80');
  const [extraPackItems, setExtraPackItems] = useState<ExtraPackItem[]>([]);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrderState | null>(null);

  const isHeroLeopard = activeArtwork.id === 'leopard-royal';
  const sizeSurcharge = isHeroLeopard && sizeOption === '150x100' ? 450 : 0;

  const baseUnitPrice =
    (frameOption === 'framed'
      ? activeArtwork.priceFramed
      : activeArtwork.priceUnframed) + sizeSurcharge;

  const totalPrice = useMemo(() => {
    let sum = baseUnitPrice;
    for (const item of extraPackItems) {
      sum += item.price;
    }
    return sum;
  }, [baseUnitPrice, extraPackItems]);

  const totalItemCount = 1 + extraPackItems.length;

  useEffect(() => {
    trackPixelEvent('ViewContent', {
      content_ids: [activeArtwork.id],
      content_name: activeArtwork.title,
      content_type: 'product',
      value: baseUnitPrice,
      currency: 'MAD',
    });
  }, [activeArtwork.id, activeArtwork.title, baseUnitPrice]);

  const scrollToCheckout = () => {
    trackPixelEvent('InitiateCheckout', {
      content_ids: [activeArtwork.id, ...extraPackItems.map((i) => i.id)],
      content_type: 'product',
      num_items: totalItemCount,
      value: totalPrice,
      currency: 'MAD',
    });
    const el = document.getElementById('checkout-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInspectArtwork = (product: ArtworkProduct) => {
    setActiveArtwork(product);
    const el = document.getElementById('showcase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddPackUpsell = (product: ArtworkProduct) => {
    const packPrice = Math.round(product.priceFramed * 0.85);
    const alreadyAdded = extraPackItems.some((p) => p.id === product.id);
    if (!alreadyAdded) {
      trackPixelEvent('AddToCart', {
        content_ids: [product.id],
        content_name: product.title,
        content_type: 'product',
        value: packPrice,
        currency: 'MAD',
      });
    }
    setExtraPackItems((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          dimensions: product.dimensions,
          price: packPrice,
          image: product.imageInterior,
        },
      ];
    });
  };

  const handleRemovePackItem = (id: string) => {
    setExtraPackItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmitOrder = async (customer: OrderFormData): Promise<boolean> => {
    const dims =
      isHeroLeopard && sizeOption === '150x100'
        ? '150 × 100 cm'
        : activeArtwork.dimensions;
    const variantMeta =
      frameOption === 'framed'
        ? `Avec cadre · ${dims}`
        : `Sans cadre toile tendue · ${dims}`;

    const lineItems: { id: string; title: string; meta: string; price: number }[] = [
      {
        id: activeArtwork.id,
        title: activeArtwork.title,
        meta: variantMeta,
        price: baseUnitPrice,
      },
    ];

    for (const packItem of extraPackItems) {
      lineItems.push({
        id: packItem.id,
        title: packItem.title,
        meta: `${packItem.dimensions} · Pack -15%`,
        price: packItem.price,
      });
    }

    const orderNum = `#RW-${Math.floor(1000 + Math.random() * 9000)}`;
    const sent = await sendOrderToGoogleSheet('new_order', orderNum, customer, lineItems);
    if (!sent) {
      return false;
    }

    trackPixelEvent('Purchase', {
      content_ids: lineItems.map((item) => item.id),
      content_type: 'product',
      num_items: lineItems.length,
      value: lineItems.reduce((sum, item) => sum + item.price, 0),
      currency: 'MAD',
    });

    setConfirmedOrder({
      orderNumber: orderNum,
      customer,
      items: lineItems,
      addedPostUpsellIds: [],
    });

    return true;
  };

  const handleAddPostUpsell = async (upsell: UpsellOffer) => {
    if (!confirmedOrder || confirmedOrder.addedPostUpsellIds.includes(upsell.id)) {
      return;
    }

    const updatedItems = [
      ...confirmedOrder.items,
      {
        id: upsell.id,
        title: upsell.title,
        meta: `${upsell.dimensions} · ${upsell.discountLabel}`,
        price: upsell.upsellPrice,
      },
    ];

    const sent = await sendOrderToGoogleSheet(
      'add_upsell',
      confirmedOrder.orderNumber,
      confirmedOrder.customer,
      updatedItems
    );

    if (!sent) {
      return;
    }

    trackPixelEvent('Purchase', {
      content_ids: [upsell.id],
      content_name: upsell.title,
      content_type: 'product',
      num_items: 1,
      value: upsell.upsellPrice,
      currency: 'MAD',
    });

    setConfirmedOrder({
      ...confirmedOrder,
      items: updatedItems,
      addedPostUpsellIds: [...confirmedOrder.addedPostUpsellIds, upsell.id],
    });
  };

  const confirmedTotal = confirmedOrder
    ? confirmedOrder.items.reduce((acc, item) => acc + item.price, 0)
    : 0;

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAFAF9] text-[#141413]">
      <Navbar itemCount={totalItemCount} onOrderClick={scrollToCheckout} />

      <main className="flex-1">
        {/* Primary Product Showcase + COD Checkout Split */}
        <section
          id="showcase"
          className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-6 pb-16 sm:pt-10 sm:pb-20"
        >
          {/* Breadcrumb / Collection Switch Back */}
          <div className="flex items-center justify-between gap-4 mb-6 text-xs text-[#5E5D59]">
            <div className="flex items-center gap-2 truncate">
              <button
                type="button"
                onClick={() => setActiveArtwork(HERO_ARTWORK)}
                className="hover:text-[#141413] transition-colors cursor-pointer"
              >
                RAWAQ
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#141413] font-medium truncate">
                {activeArtwork.title}
              </span>
            </div>
            {activeArtwork.id !== HERO_ARTWORK.id && (
              <button
                type="button"
                onClick={() => setActiveArtwork(HERO_ARTWORK)}
                className="text-xs font-medium text-[#162A5A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Revenir au Léopard Royal
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Sticky Gallery */}
            <div className="lg:col-span-7 lg:sticky lg:top-28">
              <ProductGallery
                artwork={activeArtwork}
                frameOption={frameOption}
                frameFinish="noir-mat"
                sizeOption={sizeOption}
              />
            </div>

            {/* Right Column: Contiguous Variant, Upsell & COD Form */}
            <div className="lg:col-span-5">
              <CheckoutPanel
                artwork={activeArtwork}
                frameOption={frameOption}
                onFrameOptionChange={setFrameOption}
                sizeOption={sizeOption}
                onSizeOptionChange={setSizeOption}
                extraPackItems={extraPackItems}
                onRemovePackItem={handleRemovePackItem}
                totalPrice={totalPrice}
                onSubmitOrder={handleSubmitOrder}
              />
            </div>
          </div>
        </section>

        {/* Craftsmanship, Specs & 3-Step Ordering */}
        <CraftsmanshipSection artwork={activeArtwork} />

        {/* Cross-Sell Collection Grid */}
        <CollectionGrid
          activeArtworkId={activeArtwork.id}
          addedPackIds={extraPackItems.map((i) => i.id)}
          onInspectArtwork={handleInspectArtwork}
          onAddPackUpsell={handleAddPackUpsell}
        />
      </main>

      <Footer />

      {/* Mobile Bottom Conversion Bar (56px height, well under 15% mobile viewport height) */}
      <div className="md:hidden sticky bottom-0 z-30 bg-white/95 backdrop-blur-sm border-t border-[#E5E3DC] px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] text-[#5E5D59] truncate">{activeArtwork.title}</p>
          <p className="text-sm font-bold text-[#141413] tabular-nums">
            {formatDH(totalPrice)}
          </p>
        </div>
        <button
          type="button"
          onClick={scrollToCheckout}
          className="bg-[#141413] active:bg-[#162A5A] text-white text-xs font-semibold uppercase tracking-wider px-5 py-2.5 shrink-0 whitespace-nowrap cursor-pointer"
        >
          Commander
        </button>
      </div>

      {/* Post-Purchase Confirmation & 1-Click Upsell Modal */}
      <OrderConfirmationModal
        isOpen={Boolean(confirmedOrder)}
        orderNumber={confirmedOrder?.orderNumber ?? ''}
        customer={confirmedOrder?.customer ?? null}
        items={confirmedOrder?.items ?? []}
        totalAmount={confirmedTotal}
        addedPostUpsellIds={confirmedOrder?.addedPostUpsellIds ?? []}
        onAddPostUpsell={handleAddPostUpsell}
        onClose={() => setConfirmedOrder(null)}
      />
    </div>
  );
}
