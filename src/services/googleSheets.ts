export interface SheetOrderItem {
  id: string;
  title: string;
  meta: string;
  price: number;
}

export interface SheetOrderPayload {
  action: 'new_order' | 'add_upsell';
  orderNumber: string;
  fullName: string;
  phone: string;
  city: string;
  address: string;
  products: string;
  details: string;
  totalDH: number;
  createdAt: string;
}

const DEFAULT_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbzABXOM_88wJHUaBW0VzirzdUSn5VXHqLEwmV-Kth4_phQfvDItEtalchz9wLmO0GSO/exec';

const WEBHOOK_URL =
  import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL?.trim() || DEFAULT_WEBHOOK_URL;

export async function sendOrderToGoogleSheet(
  action: 'new_order' | 'add_upsell',
  orderNumber: string,
  customer: { fullName: string; phone: string; city: string; address: string },
  items: SheetOrderItem[]
): Promise<boolean> {
  if (!WEBHOOK_URL) {
    return false;
  }

  const totalDH = items.reduce((sum, item) => sum + item.price, 0);
  const products = items.map((item) => item.title).join(' + ');
  const details = items.map((item) => `${item.title} (${item.meta})`).join(' | ');

  const payload: SheetOrderPayload = {
    action,
    orderNumber,
    fullName: customer.fullName,
    phone: customer.phone,
    city: customer.city,
    address: customer.address,
    products,
    details,
    totalDH,
    createdAt: new Date().toISOString(),
  };

  try {
    const res = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return false;
    }

    const result = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (result && result.ok === false) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}
