import { AXES, type Axis, type Category, type Spot, type TimeOfDay, type Vibe } from './types';

// Every entry is one exact place you can stand at, never a whole town or island.
// Engagement numbers, ratings and first explorers are SAMPLE data for the prototype
// and are labelled as such in the UI.

const HANDLES = ['@eleni.k', '@nikos.ath', '@maria.p', '@kostas.v', '@dimitra.l', '@giorgos.m', '@anna.s', '@trail.runner'];
const MONTHS = ['Mar 2024', 'May 2024', 'Jul 2024', 'Sep 2024', 'Nov 2024', 'Feb 2025', 'Apr 2025', 'Jun 2025'];

type Row = [
  id: string, name: string, latin: string, unit: string, lat: number, lng: number,
  cat: Category, time: TimeOfDay, flag: '' | 'ruin' | 'water',
  vibe: number[], stats: [views: number, likes: number, musts: number, nopes: number, thisWeek: number, lastWeek: number],
  desc: string,
];

//                                                                                                                  sea  nat  city view sun  calm adv  rom
const ROWS: Row[] = [
  ['sounio', 'Ναός του Ποσειδώνα', 'Temple of Poseidon, Sounio', 'East Attica', 37.65, 24.024, 'view', 'golden', 'ruin', [0.7, 0.3, 0, 0.9, 1, 0.4, 0.2, 0.9], [18200, 4100, 1900, 600, 120, 140], 'Marble columns on the cliff edge. The sun drops into the Aegean right behind them.'],
  ['lycabettus', 'Άγιος Γεώργιος Λυκαβηττού', 'St George chapel, Lycabettus summit', 'Central Athens', 37.982, 23.743, 'view', 'dusk', '', [0.1, 0.3, 0.8, 1, 0.9, 0.3, 0.3, 0.8], [15400, 3300, 900, 900, 90, 110], 'The white chapel on the top of the hill. All of Athens, the Acropolis and the sea in one turn of the head.'],
  ['agsimeon', 'Άγιος Συμεών', 'St Simeon church, Anafiotika', 'Central Athens', 37.973, 23.727, 'city', 'day', '', [0, 0.1, 1, 0.3, 0.3, 0.6, 0.2, 0.7], [9800, 2600, 700, 500, 140, 70], 'A tiny church at the top of the Anafiotika steps, under the Acropolis rock.'],
  ['vouliagmeni', 'Λίμνη Βουλιαγμένης', 'Lake Vouliagmeni', 'East Attica', 37.807, 23.785, 'nature', 'day', 'water', [0.6, 0.6, 0.1, 0.2, 0.2, 0.7, 0.1, 0.5], [7600, 1700, 400, 600, 40, 45], 'A brackish lake under a limestone cliff, warm enough to swim in most of the year.'],
  ['kaisariani', 'Μονή Καισαριανής', 'Kaisariani Monastery', 'Central Athens', 37.96, 23.797, 'nature', 'day', 'ruin', [0, 0.9, 0.1, 0.4, 0.2, 0.9, 0.4, 0.4], [1200, 380, 120, 50, 30, 12], 'A Byzantine monastery in the pine forest on Hymettus, twenty minutes from Syntagma.'],
  ['philopappou', 'Μνημείο Φιλοπάππου', 'Philopappos Monument', 'Central Athens', 37.968, 23.719, 'view', 'golden', 'ruin', [0.1, 0.4, 0.6, 0.9, 0.8, 0.6, 0.2, 0.7], [5400, 1900, 600, 260, 95, 60], 'A Roman monument on the hilltop, with the Parthenon at eye level across the valley.'],
  ['legrena', 'Παραλία Λεγρενών', 'Legrena Beach', 'East Attica', 37.663, 24.0, 'beach', 'day', '', [1, 0.3, 0, 0.3, 0.5, 0.7, 0.3, 0.5], [900, 290, 80, 40, 22, 9], 'A small pebble cove past Sounio. Clear water and far fewer people than the beaches before it.'],
  ['bafi', 'Καταφύγιο Μπάφι', 'Bafi Refuge, Parnitha', 'East Attica', 38.17, 23.72, 'nature', 'blue', '', [0, 1, 0, 0.7, 0.4, 0.7, 0.8, 0.3], [2100, 520, 140, 230, 18, 20], 'A stone mountain hut in the fir forest, 1,160 m up. Deer cross the path at dusk.'],
  ['kallimarmaro', 'Παναθηναϊκό Στάδιο', 'Panathenaic Stadium, top row', 'Central Athens', 37.968, 23.741, 'city', 'dusk', '', [0, 0.1, 1, 0.4, 0.4, 0.4, 0.2, 0.5], [6200, 1200, 200, 900, 60, 75], 'The all-marble stadium of the 1896 Olympics. Sit on the top row as the lights come on.'],
  ['agiasofia', 'Αγία Σοφία Μονεμβασιάς', 'Hagia Sophia, Monemvasia upper town', 'Laconia', 36.689, 23.054, 'view', 'golden', 'ruin', [0.8, 0.3, 0.3, 1, 0.7, 0.8, 0.5, 0.9], [11200, 3400, 2100, 300, 160, 120], 'A Byzantine church on the edge of the rock, with the open sea straight below.'],
  ['navagio', 'Ναυάγιο', 'Navagio Beach', 'Zakynthos', 37.859, 20.625, 'beach', 'day', '', [1, 0.5, 0, 0.9, 0.4, 0.3, 0.7, 0.6], [21000, 4800, 2600, 1500, 110, 150], 'A shipwreck on white sand inside towering cliffs. Best seen from the platform on the edge above.'],
  ['oiacastle', 'Κάστρο της Οίας', 'Oia Castle', 'Thira', 36.461, 25.373, 'view', 'golden', 'ruin', [0.8, 0.1, 0.5, 1, 1, 0.2, 0.1, 1], [26000, 5200, 2900, 2200, 130, 160], 'The castle ruin at the tip of Oia, the classic caldera sunset point. Arrive an hour early.'],
  ['megalometeoro', 'Μονή Μεγάλου Μετεώρου', 'Great Meteoron Monastery', 'Trikala', 39.721, 21.626, 'view', 'golden', 'ruin', [0, 0.8, 0.1, 1, 0.6, 0.7, 0.7, 0.6], [19500, 5100, 3100, 500, 170, 140], 'The largest monastery on the rock pillars, reached by 300 steps cut into the stone.'],
  ['oxya', 'Θέα Οξιάς', 'Oxya viewpoint, Vikos Gorge', 'Ioannina', 39.9, 20.77, 'nature', 'day', '', [0, 1, 0, 1, 0.3, 0.8, 1, 0.3], [4300, 1500, 900, 200, 80, 35], 'A rock ledge over the deepest part of the Vikos Gorge, a short walk from the road above Monodendri.'],
  ['balos', 'Μπάλος', 'Balos Lagoon', 'Chania', 35.585, 23.586, 'beach', 'day', '', [1, 0.5, 0, 0.7, 0.4, 0.4, 0.5, 0.6], [14800, 3900, 2200, 700, 100, 110], 'A shallow turquoise lagoon with pink sand at the edges. Reached by boat or a dirt road and a steep path.'],
  ['trigonion', 'Πύργος Τριγωνίου', 'Trigonion Tower, Ano Poli', 'Thessaloniki', 40.643, 22.962, 'view', 'dusk', 'ruin', [0.4, 0.1, 0.8, 0.9, 0.7, 0.5, 0.2, 0.6], [3900, 1300, 300, 300, 75, 30], 'The round Byzantine tower at the top of the old walls, looking down over the whole gulf.'],
  ['palamidi', 'Παλαμήδι', 'Palamidi Fortress', 'Argolis', 37.561, 22.807, 'view', 'golden', 'ruin', [0.6, 0.2, 0.5, 0.9, 0.7, 0.4, 0.6, 0.6], [6100, 1800, 600, 400, 50, 55], 'A Venetian fortress 999 steps above Nafplio and the bay.'],
  ['plastiradam', 'Φράγμα Πλαστήρα', 'Lake Plastira dam', 'Karditsa', 39.24, 21.74, 'nature', 'blue', 'water', [0.1, 0.9, 0, 0.6, 0.6, 1, 0.3, 0.6], [1500, 520, 210, 80, 40, 15], 'The arched dam at the south end of the lake, still and silver in the early morning.'],
  ['sarakiniko', 'Σαρακήνικο', 'Sarakiniko Beach', 'Milos', 36.758, 24.428, 'beach', 'day', '', [0.9, 0.4, 0, 0.6, 0.4, 0.5, 0.6, 0.5], [12500, 3600, 1800, 600, 90, 100], 'White volcanic rock shaped by the wind. Swimming here feels like swimming off the moon.'],
  ['enipeas', 'Καταρράκτης Ενιπέα', 'Enipeas waterfall, Prionia', 'Pieria', 40.084, 22.383, 'nature', 'blue', 'water', [0.1, 1, 0, 0.5, 0.2, 0.7, 0.9, 0.3], [8800, 2400, 1500, 400, 60, 70], 'The waterfall next to the Prionia trailhead, where the main path up Olympus begins.'],
  ['miaouli', 'Πλατεία Μιαούλη', 'Miaouli Square, Ermoupoli', 'Syros', 37.444, 24.942, 'city', 'dusk', '', [0.5, 0, 0.9, 0.4, 0.4, 0.6, 0.1, 0.7], [2400, 900, 300, 120, 55, 20], 'A marble square in front of the neoclassical town hall. It fills up with families every evening.'],
  ['portokatsiki', 'Πόρτο Κατσίκι', 'Porto Katsiki Beach', 'Lefkada', 38.601, 20.546, 'beach', 'golden', '', [1, 0.4, 0, 0.9, 0.7, 0.3, 0.5, 0.6], [13400, 3500, 1700, 800, 70, 90], 'A strip of beach under steep white cliffs that glow in the late afternoon.'],
  ['areopagus', 'Άρειος Πάγος', 'Areopagus Rock', 'Central Athens', 37.972, 23.723, 'view', 'golden', 'ruin', [0, 0.1, 0.8, 0.8, 0.9, 0.3, 0.1, 0.7], [8100, 2100, 500, 600, 50, 65], 'Slippery marble rock right below the Acropolis. Locals climb up for the sunset.'],
  ['panagiafol', 'Παναγία Φολεγάνδρου', 'Panagia church above Chora', 'Thira', 36.624, 24.921, 'view', 'dusk', '', [0.7, 0.3, 0.2, 0.8, 0.7, 0.9, 0.4, 0.9], [1900, 760, 420, 70, 45, 18], 'The white church on the hill above Folegandros Chora, at the top of a zigzag path.'],
];

function toVibe(v: number[]): Vibe {
  const out = {} as Vibe;
  AXES.forEach((a, i) => { out[a] = v[i]; });
  return out;
}

export const SPOTS: Spot[] = ROWS.map((r, i) => {
  const [id, name, latin, unit, lat, lng, cat, time, flag, vibe, st, desc] = r;
  const [views, likes, musts, nopes, thisWeek, lastWeek] = st;
  const approval = (likes + musts) / (likes + musts + nopes);
  const n = Math.round((likes + musts) / 4);
  const avg = Math.round(Math.min(4.9, 1 + 4 * approval) * 10) / 10;
  return {
    id, name, latin, unit, lat, lng, cat, time, desc,
    ruin: flag === 'ruin', water: flag === 'water', vibe: toVibe(vibe),
    stats: { views, likes, musts, nopes },
    rating: { n, sum: avg * n, thisWeek: Math.round(thisWeek / 3), lastWeek: Math.round(lastWeek / 3) },
    explorer: { handle: HANDLES[i % HANDLES.length], when: MONTHS[(i * 3) % MONTHS.length] },
  };
});

export const BY_ID: Record<string, Spot> = Object.fromEntries(SPOTS.map((s) => [s.id, s]));

/** Ten spots that cover every vibe axis, shown in this order during onboarding. */
export const CALIBRATION = ['lycabettus', 'legrena', 'bafi', 'kallimarmaro', 'sounio', 'oxya', 'vouliagmeni', 'agiasofia', 'sarakiniko', 'trigonion'];

export const CITIES = {
  Athens: [37.9838, 23.7275],
  Thessaloniki: [40.6401, 22.9444],
  Patras: [38.2466, 21.7346],
  Heraklion: [35.3387, 25.1442],
} satisfies Record<string, [number, number]>;

export const DISTANCES = [
  { id: 'near', label: 'under 20 km', km: 20 },
  { id: 'day', label: 'day trip', km: 150 },
  { id: 'weekend', label: 'weekend', km: 400 },
  { id: 'all', label: 'all greece', km: Infinity },
] as const;
export type DistanceId = (typeof DISTANCES)[number]['id'];

export const CATEGORY_LABEL: Record<Category, string> = { view: 'views', beach: 'beaches', nature: 'nature', city: 'city' };

/** Name of each vibe axis in the taste bars and the vibe chips. */
export const AXIS_LABEL: Record<Axis, string> = {
  sea: 'sea', nature: 'nature', city: 'city', view: 'big views', sunset: 'sunsets', calm: 'quiet', adventure: 'adventure', romantic: 'romantic',
};

/** Adjective for each axis in the "why we picked this" line. */
export const AXIS_ADJ: Record<Axis, string> = {
  sea: 'seaside', nature: 'wild', city: 'city', view: 'high-up', sunset: 'sunset', calm: 'quiet', adventure: 'adventurous', romantic: 'romantic',
};

/** Simulated GPS fixes for the in-app camera (the prototype has no real location). */
export const GPS_FIXES = [
  { place: 'Hydra', unit: 'Islands', lat: 37.3489, lng: 23.4683 },
  { place: 'Pelion', unit: 'Magnesia', lat: 39.3921, lng: 23.1648 },
  { place: 'Kalamata', unit: 'Messenia', lat: 37.0255, lng: 22.1105 },
  { place: 'Ikaria', unit: 'Samos', lat: 37.616, lng: 26.29 },
];

/** What the simulated viewfinder shows for each new upload. */
export const VIEWFINDER: (Pick<Spot, 'cat' | 'time' | 'ruin' | 'water'> & { vibe: Partial<Vibe> })[] = [
  { cat: 'beach', time: 'golden', ruin: false, water: false, vibe: { sea: 1 } },
  { cat: 'view', time: 'golden', ruin: true, water: false, vibe: { sea: 0.7 } },
  { cat: 'nature', time: 'day', ruin: false, water: true, vibe: { sea: 0.2 } },
  { cat: 'city', time: 'dusk', ruin: false, water: false, vibe: { sea: 0.6 } },
];

/** Simulated GPS for the in-app camera. Set to 'no signal' to see the error state. */
export const GPS_SIMULATION: 'locks on' | 'no signal' = 'locks on';

export const REGIONAL_UNITS_TOTAL = 74;
