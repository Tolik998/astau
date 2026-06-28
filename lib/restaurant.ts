/**
 * Central configuration for the restaurant "Astau" (Семей).
 * Kazakh & Eastern national cuisine, modern ethno style, summer garden terrace.
 * Single source of truth for contacts, social links, geo, hours, rating.
 */

export const restaurant = {
  name: 'Astau',
  concept: 'Казахская и восточная кухня · этно-стиль · летний сад',
  city: 'Семей',
  region: 'Абайская область',
  country: 'KZ',
  address: 'ул. Севастопольская, 20/1',
  addressFull: 'ул. Севастопольская, 20/1, Семей',

  branchesCount: 2,

  phone: '+7 747 790 70 00',
  phoneRaw: '77477907000',

  // Hall (dining room + terrace) and kitchen close at different times — keep distinct.
  hoursHall: {
    open: '11:00',
    close: '01:00',
    label: 'Ежедневно 11:00–01:00',
  },
  hoursKitchen: {
    open: '11:00',
    close: '23:00',
    label: 'Ежедневно 11:00–23:00',
  },

  rating: {
    value: 4.4,
    count: 419,
    source: '2GIS',
  },

  // Semey, Sevastopolskaya St. 20/1 — placeholder coordinates for the map embed.
  geo: {
    lat: 50.4111,
    lng: 80.2275,
  },

  social: {
    instagram: 'https://www.instagram.com/astau_kuvshin_restaurant_semey',
    instagramHandle: '@astau_kuvshin_restaurant_semey',
    followers: 15500,
  },

  foundedYear: 2024,
} as const;

/** Build a WhatsApp deep link with an optional pre-filled message. */
export function whatsappLink(message?: string): string {
  const text = message ?? 'Здравствуйте! Хочу забронировать столик в «Astau».';
  return `https://wa.me/${restaurant.phoneRaw}?text=${encodeURIComponent(text)}`;
}

export const WHATSAPP_BOOKING = whatsappLink();
