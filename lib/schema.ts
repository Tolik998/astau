import { restaurant } from './restaurant';

/**
 * JSON-LD structured data (schema.org Restaurant) for SEO / rich results.
 */
export function restaurantJsonLd(baseUrl = 'https://astau-semey.kz') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: restaurant.name,
    description:
      'Ресторан «Astau» в Семее: казахская и восточная национальная кухня в современном этно-стиле, летний сад-терраса. 2 филиала. Рейтинг 4.4 (419 оценок).',
    url: baseUrl,
    telephone: restaurant.phone,
    servesCuisine: ['Kazakh', 'Central Asian', 'Eastern'],
    priceRange: '₸₸',
    image: [
      'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=1600&q=80',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: restaurant.address,
      addressLocality: restaurant.city,
      addressRegion: restaurant.region,
      addressCountry: restaurant.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: restaurant.geo.lat,
      longitude: restaurant.geo.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: restaurant.hoursHall.open,
        closes: restaurant.hoursHall.close,
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: restaurant.rating.value,
      reviewCount: restaurant.rating.count,
      bestRating: 5,
    },
    sameAs: [restaurant.social.instagram],
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Летний сад — терраса', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Национальная казахская кухня', value: true },
      { '@type': 'LocationFeatureSpecification', name: '2 филиала', value: true },
    ],
  };
}
