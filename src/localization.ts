import { placeContentEn, songContentEn } from './content.en';
import type { CultureRoute, PhotoCredit, Place, PlaceStory, Song } from './data';

export type Language = 'tr' | 'en';

const categoryTitlesEn: Record<Place['category'], string> = {
  DOG: 'Natural geography',
  BES: 'Built environment',
  KUL: 'Cultural geography',
  DUY: 'Spatial emotion',
  BEL: 'Uncertain / representative',
};

const routeContentEn: Record<string, Pick<CultureRoute, 'title' | 'description' | 'durationHint'>> = {
  'turku-kapilari': {
    title: 'From the Gates to the Walled City',
    description: 'A short cultural route connecting gate names and city streets through the memory of folk songs.',
    durationHint: 'Approximate walking time · excludes time at stops',
  },
  'dicle-turku-izleri': {
    title: 'Folk-song traces along the Tigris',
    description: 'Explore the oral legend associated with Suzan Suzi and the folk-song connections to the Tigris, with sources.',
    durationHint: 'Approximate walking time · excludes hills and time at stops',
  },
  'surdan-dicleye-drive': {
    title: 'From Mardin Gate to the Ten-Arched Bridge',
    description: 'An approximate access route from the walled city to the riverside bridge, calculated on the OSM road network.',
    durationHint: 'Approximate driving route · not live traffic or navigation',
  },
};

function localizePhoto(photo: PhotoCredit, photos?: Record<string, { alt: string; note?: string; license?: string; sourceLabel?: string }>): PhotoCredit {
  const translated = photos?.[photo.src];
  return translated ? { ...photo, ...translated } : photo;
}

export function localizePlace(place: Place, language: Language): Place {
  if (language === 'tr') return place;
  const translation = placeContentEn[place.id];
  if (!translation) return place;
  const localizeStory = (story: PlaceStory, translated: { heading: string; body: string; kind?: string }): PlaceStory => ({
    ...story,
    ...translated,
  });
  return {
    ...place,
    name: translation.name,
    shortName: translation.shortName,
    district: translation.district,
    tags: translation.tags,
    summary: translation.summary,
    coordinateNote: translation.coordinateNote,
    story: localizeStory(place.story, translation.story),
    folkStory: place.folkStory && translation.folkStory
      ? localizeStory(place.folkStory, translation.folkStory)
      : place.folkStory,
    photo: place.photo ? localizePhoto(place.photo, translation.photos) : undefined,
    photos: place.photos?.map((photo) => localizePhoto(photo, translation.photos)),
    visualReference: place.visualReference && translation.visualReference
      ? { ...place.visualReference, ...translation.visualReference }
      : place.visualReference,
  };
}

export function localizeSong(song: Song, language: Language): Song {
  if (language === 'tr') return song;
  const translation = songContentEn[song.id];
  if (!translation) return song;
  return {
    ...song,
    ...translation,
    placeLinkEvidence: translation.placeLinkEvidence,
    storyVariants: song.storyVariants?.map((variant, index) => {
      const translatedVariant = translation.storyVariants[index];
      return translatedVariant ? { ...variant, ...translatedVariant } : variant;
    }),
  };
}

export function localizeRoute(route: CultureRoute, language: Language, places: Place[]): CultureRoute {
  if (language === 'tr') return route;
  const translated = routeContentEn[route.id];
  const subtitle = route.stops
    .map((id) => places.find((place) => place.id === id)?.shortName)
    .filter((name): name is string => Boolean(name))
    .join(' · ');
  if (translated) return { ...route, ...translated, subtitle };
  if (route.id.startsWith('custom-')) {
    return {
      ...route,
      title: 'My custom Diyarbakır route',
      subtitle,
      description: 'You chose the stop order. The route is calculated using the local OSM walking network or the OSRM road network.',
      durationHint: 'Approximate travel time · not live navigation',
    };
  }
  return route;
}

export function categoryTitle(place: Place, language: Language): string {
  return language === 'en' ? categoryTitlesEn[place.category] : '';
}

const routeErrorsEn: Record<string, string> = {
  'Bu durak yaya ağı kapsamının dışında; burada güvenilir bir sokak rotası çizilemiyor.': 'This stop is outside the walking network; a reliable street route cannot be drawn here.',
  'Rota noktası bulunamadı.': 'A route point could not be found.',
  'Yaya ağı üzerinde bu iki durak arasında bağlantı bulunamadı.': 'No connection was found between these stops on the walking network.',
  'Yürüyüş rotası için en az iki durak seçin.': 'Choose at least two stops for a walking route.',
  'Yürüyüş rotasına en fazla 10 durak eklenebilir.': 'A walking route can include no more than 10 stops.',
  'Yaya ağı verisi kullanılamıyor.': 'Walking-network data is unavailable.',
  'Bu duraklar arasında çizilebilir bir yol bulunamadı.': 'No drawable route was found between these stops.',
  'Yaya rota servisine ulaşılamadı. Biraz sonra yeniden deneyin.': 'The walking-route service could not be reached. Try again shortly.',
  'routing.openstreetmap.de routed-foot üzerinde bu duraklar arasında yaya rotası bulunamadı.': 'No walking route was found between these stops on routing.openstreetmap.de routed-foot.',
  'Bir durak yaya ağından 250 metreden fazla uzakta; yanlış bağlantı çizmemek için rota oluşturulmadı.': 'A stop is more than 250 metres from the walking network; no route was drawn to avoid an incorrect connection.',
  'Otomobil rotası için en az iki durak seçin.': 'Choose at least two stops for a driving route.',
  'Otomobil rotasına en fazla 10 durak eklenebilir.': 'A driving route can include no more than 10 stops.',
  'Otomobil yol servisine ulaşılamadı. Biraz sonra yeniden deneyin.': 'The road-routing service could not be reached. Try again shortly.',
  'Seçilen duraklar arasında OpenStreetMap yol ağı üzerinde otomobil rotası bulunamadı.': 'No driving route was found between the selected stops on the OpenStreetMap road network.',
  'Bir durak araç yolundan 150 metreden daha uzakta kalıyor. Yanlış güzergâh çizmemek için rota oluşturulmadı.': 'A stop is more than 150 metres from a drivable road. No route was drawn to avoid an incorrect connection.',
  'Bu rotayı çizmek için önce tarayıcı konum izni vermelisin.': 'Allow location access in your browser before drawing this route.',
  'Rota hesaplanırken bir sorun oluştu.': 'A problem occurred while calculating the route.',
  'Bu tarayıcı konum paylaşımını desteklemiyor.': 'This browser does not support location sharing.',
  'Konum izni verilmedi; atlası konumsuz kullanabilirsin.': 'Location permission was denied; you can still use the atlas without it.',
  'Konum alınamadı; biraz sonra yeniden dene.': 'Could not get your location; try again shortly.',
};

export function localizeRouteError(message: string, language: Language): string {
  if (language === 'tr' || !message) return message;
  const exact = routeErrorsEn[message];
  if (exact) return exact;
  const serviceResponse = message.match(/^(Yaya|Otomobil) rota servisi yanıt vermedi \((\d+)\)\.$/);
  if (serviceResponse) {
    return `${serviceResponse[1] === 'Yaya' ? 'Walking' : 'Driving'} route service returned an error (${serviceResponse[2]}).`;
  }
  return message;
}
