import { CNAE_NICHES } from '../data/prospectingData';
import { GeoLocationPoint, ProspectLead } from '../types';
import { calculateHaversineDistanceKm } from './geoService';

/**
 * Google Places (New) integration for the prospecting engine.
 *
 * The API key is read from, in order:
 *  1. VITE_GOOGLE_PLACES_API_KEY (build time)
 *  2. localStorage ("foco_places_api_key"), configured in the UI
 *  3. a "places_key" URL parameter / hash (saved and removed from the URL)
 *
 * Keeping the key out of the repository lets the same build work for any
 * deployment: each owner configures their own Places key once.
 */
const STORAGE_KEY = 'foco_places_api_key';
const PLACES_NEARBY_URL = 'https://places.googleapis.com/v1/places:searchNearby';
const PLACES_TEXT_URL = 'https://places.googleapis.com/v1/places:searchText';
const FIELD_MASK = [
  'places.id',
  'places.displayName',
  'places.formattedAddress',
  'places.location',
  'places.nationalPhoneNumber',
  'places.internationalPhoneNumber',
  'places.websiteUri',
  'places.rating',
  'places.userRatingCount',
  'places.primaryTypeDisplayName',
  'places.types',
  'places.addressComponents',
].join(',');

interface PlacesAddressComponent {
  longText?: string;
  shortText?: string;
  types?: string[];
}

interface PlacesPlace {
  id: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  location?: { latitude?: number; longitude?: number };
  nationalPhoneNumber?: string;
  internationalPhoneNumber?: string;
  websiteUri?: string;
  rating?: number;
  userRatingCount?: number;
  primaryTypeDisplayName?: { text?: string };
  types?: string[];
  addressComponents?: PlacesAddressComponent[];
}

interface PlacesGroup {
  types?: string[];
  textQuery?: string;
  /** Niche used when the place types do not map to a known niche. */
  defaultNiche?: string;
}

export class PlacesKeyMissingError extends Error {
  constructor() {
    super('PLACES_KEY_MISSING');
    this.name = 'PlacesKeyMissingError';
  }
}

export function getPlacesApiKey(): string {
  try {
    const envKey = (import.meta as any).env?.VITE_GOOGLE_PLACES_API_KEY as string | undefined;
    if (envKey && envKey.trim() && !envKey.includes('MY_') && envKey !== 'undefined') {
      return envKey.trim();
    }
  } catch {
    // import.meta.env is not available in some test runners
  }
  try {
    return (localStorage.getItem(STORAGE_KEY) || '').trim();
  } catch {
    return '';
  }
}

export function savePlacesApiKey(key: string): void {
  const clean = key.trim();
  try {
    if (clean) localStorage.setItem(STORAGE_KEY, clean);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // localStorage can be blocked in private mode; the UI still reports the state
  }
}

export function clearPlacesApiKey(): void {
  savePlacesApiKey('');
}

/**
 * Reads a "places_key" parameter from the URL (query or hash), stores it and
 * removes it from the address bar so it is not left in the browser history.
 */
export function capturePlacesKeyFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const url = new URL(window.location.href);
    const hashParams = new URLSearchParams(url.hash.replace(/^#/, ''));
    const fromHash = hashParams.get('places_key');
    const fromQuery = url.searchParams.get('places_key');
    const key = (fromHash || fromQuery || '').trim();
    if (!key) return null;

    savePlacesApiKey(key);
    url.searchParams.delete('places_key');
    url.hash = '';
    const next = `${url.pathname}${url.search}`;
    window.history.replaceState({}, '', next || '/');
    return key;
  } catch {
    return null;
  }
}

const NICHE_GROUPS: Record<string, PlacesGroup[]> = {
  todos: [
    { types: ['restaurant', 'cafe', 'bar', 'bakery', 'meal_takeaway', 'meal_delivery'] },
    { types: ['dentist', 'doctor', 'physiotherapist', 'veterinary_care', 'beauty_salon', 'hair_salon', 'nail_salon', 'spa', 'gym'] },
    { types: ['clothing_store', 'shoe_store', 'furniture_store', 'electronics_store', 'hardware_store', 'jewelry_store', 'pet_store', 'florist', 'car_repair', 'car_wash', 'auto_parts_store'] },
    { types: ['real_estate_agency', 'accounting', 'lawyer', 'insurance_agency', 'travel_agency', 'painter', 'roofing_contractor', 'electrician', 'plumber', 'locksmith'] },
    { types: ['storage', 'moving_company', 'courier_service', 'supermarket', 'department_store', 'convenience_store'] },
    { textQuery: 'centro de distribuição', defaultNiche: 'pallets_atacado' },
    { textQuery: 'transportadora', defaultNiche: 'pallets_atacado' },
  ],
  saude: [{ types: ['dentist', 'doctor', 'physiotherapist', 'hospital', 'medical_lab', 'pharmacy'] }],
  advocacia: [{ types: ['lawyer'] }],
  gastronomia: [{ types: ['restaurant', 'cafe', 'bar', 'bakery', 'meal_takeaway', 'meal_delivery'] }],
  estetica: [{ types: ['beauty_salon', 'hair_salon', 'nail_salon', 'spa'] }],
  comercio: [{ types: ['clothing_store', 'shoe_store', 'furniture_store', 'electronics_store', 'hardware_store', 'jewelry_store', 'florist', 'book_store', 'supermarket', 'department_store'] }],
  automotivo: [{ types: ['car_repair', 'car_wash', 'auto_parts_store', 'car_dealer'] }],
  construcao: [{ types: ['painter', 'roofing_contractor', 'electrician', 'plumber', 'locksmith'] }],
  imoveis: [{ types: ['real_estate_agency'] }],
  contabilidade: [{ types: ['accounting'] }],
  pets: [{ types: ['veterinary_care', 'pet_store'] }],
  fitness: [{ types: ['gym'] }],
  pallets: [
    { textQuery: 'centro de distribuição' },
    { textQuery: 'transportadora' },
    { textQuery: 'indústria' },
    { textQuery: 'atacadista' },
  ],
  pallets_industria: [
    { textQuery: 'indústria' },
    { textQuery: 'fábrica' },
    { textQuery: 'metalúrgica' },
  ],
  pallets_atacado: [
    { textQuery: 'atacadista' },
    { textQuery: 'distribuidora' },
    { textQuery: 'transportadora' },
    { textQuery: 'armazém' },
  ],
};

// Text Search is fuzzy: a query like "atacadista" also returns restaurants and
// bakeries. For pallet-buyer niches, drop clearly consumer-facing places.
const LOGISTICS_NICHES = new Set(['pallets', 'pallets_industria', 'pallets_atacado']);
const CONSUMER_TYPES = new Set([
  'restaurant', 'cafe', 'bar', 'bakery', 'meal_takeaway', 'meal_delivery', 'food',
  'dentist', 'doctor', 'physiotherapist', 'hospital', 'pharmacy', 'beauty_salon',
  'hair_salon', 'nail_salon', 'spa', 'gym', 'clothing_store', 'shoe_store',
  'jewelry_store', 'florist', 'book_store', 'pet_store', 'veterinary_care',
  'lodging', 'hotel', 'night_club', 'movie_theater', 'park', 'museum',
]);

function isRelevantForNiche(place: PlacesPlace, requestedNiche: string): boolean {
  if (!LOGISTICS_NICHES.has(requestedNiche)) return true;
  const types = place.types || [];
  return !types.some((type) => CONSUMER_TYPES.has(type));
}

const TYPE_TO_NICHE: Record<string, string> = {
  restaurant: 'gastronomia',
  cafe: 'gastronomia',
  bar: 'gastronomia',
  bakery: 'gastronomia',
  meal_takeaway: 'gastronomia',
  meal_delivery: 'gastronomia',
  dentist: 'saude',
  doctor: 'saude',
  physiotherapist: 'saude',
  hospital: 'saude',
  medical_lab: 'saude',
  pharmacy: 'saude',
  veterinary_care: 'pets',
  pet_store: 'pets',
  beauty_salon: 'estetica',
  hair_salon: 'estetica',
  nail_salon: 'estetica',
  spa: 'estetica',
  gym: 'fitness',
  clothing_store: 'comercio',
  shoe_store: 'comercio',
  furniture_store: 'comercio',
  electronics_store: 'comercio',
  hardware_store: 'comercio',
  jewelry_store: 'comercio',
  florist: 'comercio',
  book_store: 'comercio',
  supermarket: 'comercio',
  department_store: 'comercio',
  convenience_store: 'comercio',
  car_repair: 'automotivo',
  car_wash: 'automotivo',
  auto_parts_store: 'automotivo',
  car_dealer: 'automotivo',
  real_estate_agency: 'imoveis',
  accounting: 'contabilidade',
  lawyer: 'advocacia',
  insurance_agency: 'contabilidade',
  travel_agency: 'comercio',
  painter: 'construcao',
  roofing_contractor: 'construcao',
  electrician: 'construcao',
  plumber: 'construcao',
  locksmith: 'construcao',
  storage: 'pallets_atacado',
  moving_company: 'pallets_atacado',
  courier_service: 'pallets_atacado',
};

const LOSS_BY_NICHE: Record<string, number> = {
  saude: 8500,
  advocacia: 14000,
  gastronomia: 16000,
  estetica: 8200,
  comercio: 11000,
  automotivo: 15000,
  construcao: 25000,
  imoveis: 32000,
  contabilidade: 17500,
  pets: 10500,
  fitness: 13000,
  pallets: 28000,
  pallets_industria: 32000,
  pallets_atacado: 22000,
  todos: 12000,
};

const WHATSAPP_MOBILE_REGEX = /^55\d{2}9\d{8}$/;

function toWhatsAppNumber(rawPhone?: string): string {
  if (!rawPhone) return '';
  let digits = rawPhone.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = digits.replace(/^0+/, '');
  if (digits.length === 11) digits = `55${digits}`;
  if (digits.length === 13 && digits.startsWith('55')) {
    return WHATSAPP_MOBILE_REGEX.test(digits) ? digits : '';
  }
  return '';
}

function firstComponent(place: PlacesPlace, types: string[]): string | undefined {
  const components = place.addressComponents || [];
  for (const type of types) {
    const found = components.find((c) => (c.types || []).includes(type));
    const value = found?.longText || found?.shortText;
    if (value) return value;
  }
  return undefined;
}

function stateCode(place: PlacesPlace, fallback: string): string {
  const components = place.addressComponents || [];
  const found = components.find((c) => (c.types || []).includes('administrative_area_level_1'));
  const value = found?.shortText || found?.longText;
  if (!value) return fallback;
  return value.length <= 2 ? value.toUpperCase() : value.slice(0, 2).toUpperCase();
}

function inferNiche(place: PlacesPlace, fallback: string): string {
  const types = place.types || [];
  for (const type of types) {
    const niche = TYPE_TO_NICHE[type];
    if (niche) return niche;
  }
  return fallback;
}

function normalizePlace(
  place: PlacesPlace,
  center: GeoLocationPoint,
  fallbackNiche: string,
  requestedNiche: string
): ProspectLead | null {
  const lat = place.location?.latitude;
  const lng = place.location?.longitude;
  const name = place.displayName?.text?.trim();
  if (!name || typeof lat !== 'number' || typeof lng !== 'number') return null;

  // When the owner scans a specific niche, every returned company belongs to
  // that scan. For "todos" we infer the niche from Google's place types so the
  // dropdown can filter the list afterwards.
  const niche = requestedNiche !== 'todos' ? requestedNiche : inferNiche(place, fallbackNiche);
  const nicheInfo = CNAE_NICHES.find((n) => n.id === niche);
  const isPalletNiche = niche.startsWith('pallet');
  const hasWebsite = Boolean(place.websiteUri);
  const distanceKm = calculateHaversineDistanceKm(center.lat, center.lng, lat, lng);
  const phone = place.nationalPhoneNumber || place.internationalPhoneNumber || '';
  const whatsappDirect = toWhatsAppNumber(phone);
  const loss = Math.round((LOSS_BY_NICHE[niche] || LOSS_BY_NICHE.todos) * (hasWebsite ? 0.6 : 1));
  const websiteHost = hasWebsite ? place.websiteUri!.replace(/^https?:\/\//, '').replace(/\/.*$/, '') : '';

  const keyWeakness = hasWebsite
    ? `Ficha no Google com site (${websiteHost}), mas sem canal de WhatsApp/agendamento em destaque. ${nicheInfo?.recommendedPitchHint || ''}`.trim()
    : `Sem site oficial localizado no Google. Quem pesquisa por ${nicheInfo?.name || 'esse serviço'} na região encontra os concorrentes primeiro. ${nicheInfo?.recommendedPitchHint || ''}`.trim();

  const customPitch = isPalletNiche
    ? `Olá, setor de Compras e Logística da ${name}! Somos fornecedores de pallets de madeira (PBR novo e reformado com certificado) e plástico na região de ${center.city}. Entregamos por lote com prazo ágil para a sua operação. Vocês têm cotação aberta ou previsão de reposição de pallets esta semana?`
    : `Olá, equipe da ${name}! Encontrei sua empresa no Google em ${center.city} e notei uma oportunidade de ${nicheInfo?.serviceToOffer || 'presença digital'}. Posso enviar um modelo demonstrativo sem compromisso pelo WhatsApp?`;

  return {
    id: `gm-${place.id}`,
    companyName: name,
    tradeName: name,
    cnpj: '',
    cnae: nicheInfo?.cnaeCode || 'NÃO INFORMADO',
    cnaeDescription: nicheInfo?.name || place.primaryTypeDisplayName?.text || 'Empresa local',
    niche,
    distanceKm,
    address: place.formattedAddress || `${center.city}, ${center.state}`,
    neighborhood: firstComponent(place, ['sublocality_level_1', 'neighborhood', 'sublocality']) || 'Centro',
    city: firstComponent(place, ['locality', 'administrative_area_level_2']) || center.city,
    state: stateCode(place, center.state),
    phone,
    whatsappDirect,
    hasWebsite,
    websiteUrl: place.websiteUri,
    urgencyLevel: hasWebsite ? 'media' : 'alta',
    leadStatus: 'novo',
    opportunityType: isPalletNiche ? 'automacao_expansao' : hasWebsite ? 'modernizar_site' : 'criar_site',
    googleRating: place.rating,
    reviewCount: place.userRatingCount,
    estimatedMonthlyLoss: loss,
    responsiblePerson: isPalletNiche ? 'Setor de Compras / Almoxarifado' : undefined,
    department: isPalletNiche ? 'Compras & Logística' : undefined,
    situacaoCadastral: 'ATIVA (Google Places)',
    verifiedSource: 'google_maps',
    lat,
    lng,
    customPitch,
    auditDetails: {
      mobileFriendly: hasWebsite,
      sslActive: hasWebsite && (place.websiteUri || '').startsWith('https://'),
      loadSpeedSeconds: 0,
      hasWhatsAppButton: false,
      googleLighthouseScore: 0,
      modernityIssues: hasWebsite
        ? ['Site pode não estar otimizado para celular', 'Sem botão de WhatsApp em destaque']
        : ['Sem site oficial indexado no Google', 'Sem botão de WhatsApp/agendamento direto'],
      keyWeakness,
      conversionOpportunity: nicheInfo?.serviceToOffer || 'Criação de presença digital e modernização web',
    },
  };
}

async function postPlaces(url: string, key: string, body: Record<string, unknown>): Promise<PlacesPlace[]> {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': key,
      'X-Goog-FieldMask': FIELD_MASK,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    let message = `Google Places HTTP ${response.status}`;
    try {
      const errorBody = await response.json();
      message = errorBody?.error?.message || message;
    } catch {
      // keep the generic message
    }
    throw new Error(message);
  }

  const data = await response.json();
  return Array.isArray(data?.places) ? data.places : [];
}

async function searchNearby(
  key: string,
  center: GeoLocationPoint,
  radiusKm: number,
  types: string[]
): Promise<PlacesPlace[]> {
  return postPlaces(PLACES_NEARBY_URL, key, {
    includedTypes: types,
    maxResultCount: 20,
    rankPreference: 'DISTANCE',
    languageCode: 'pt-BR',
    regionCode: 'BR',
    locationRestriction: {
      circle: {
        center: { latitude: center.lat, longitude: center.lng },
        radius: Math.min(radiusKm, 50) * 1000,
      },
    },
  });
}

async function searchText(
  key: string,
  center: GeoLocationPoint,
  radiusKm: number,
  textQuery: string
): Promise<PlacesPlace[]> {
  return postPlaces(PLACES_TEXT_URL, key, {
    textQuery,
    pageSize: 20,
    rankPreference: 'DISTANCE',
    languageCode: 'pt-BR',
    regionCode: 'BR',
    locationBias: {
      circle: {
        center: { latitude: center.lat, longitude: center.lng },
        radius: Math.min(radiusKm, 50) * 1000,
      },
    },
  });
}

export interface FetchPlacesLeadsOptions {
  center: GeoLocationPoint;
  radiusKm: number;
  nicheId: string;
}

/**
 * Returns real businesses from Google Places inside the requested radius.
 * Every returned lead already carries the exact Haversine distance, so the
 * UI filter and the CSV export agree with what the API returned.
 */
export async function fetchPlacesLeads({ center, radiusKm, nicheId }: FetchPlacesLeadsOptions): Promise<ProspectLead[]> {
  const key = getPlacesApiKey();
  if (!key) throw new PlacesKeyMissingError();

  const groups = NICHE_GROUPS[nicheId] || NICHE_GROUPS.todos;
  const settled = await Promise.allSettled(
    groups.map((group) =>
      group.textQuery
        ? searchText(key, center, radiusKm, group.textQuery)
        : searchNearby(key, center, radiusKm, group.types || [])
    )
  );

  const raw: Array<{ place: PlacesPlace; defaultNiche: string }> = [];
  let firstError: unknown = null;
  settled.forEach((result, index) => {
    if (result.status !== 'fulfilled') {
      if (!firstError) firstError = result.reason;
      return;
    }
    const fallback = groups[index].defaultNiche || (nicheId === 'todos' ? 'comercio' : nicheId);
    result.value.forEach((place) => raw.push({ place, defaultNiche: fallback }));
  });

  if (raw.length === 0 && firstError) {
    throw firstError instanceof Error ? firstError : new Error(String(firstError));
  }

  const byId = new Map<string, ProspectLead>();
  for (const { place, defaultNiche } of raw) {
    if (!isRelevantForNiche(place, nicheId)) continue;
    const lead = normalizePlace(place, center, defaultNiche, nicheId);
    if (!lead) continue;
    if (lead.distanceKm > radiusKm) continue;
    if (!byId.has(lead.id)) byId.set(lead.id, lead);
  }

  return Array.from(byId.values())
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, 160);
}
