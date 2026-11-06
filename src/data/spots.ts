import { AXES, type Axis, type Category, type Spot, type TimeOfDay, type Vibe } from './types';

// Every entry is one exact place you can stand at, never a whole town or island. Names, regional
// units, coordinates and descriptions were checked against Wikipedia and Wikidata.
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
  ["sounio", "Ναός του Ποσειδώνα", "Temple of Poseidon, Sounio", "East Attica", 37.6502, 24.0245, "view", "golden", "ruin", [0.7, 0.3, 0, 0.9, 1, 0.4, 0.2, 0.9], [18200, 4100, 1900, 600, 120, 140], "Marble columns of a temple from the 5th century BC on the cliff edge of Cape Sounion. The sun sets into the Aegean right behind them."],
  ["lycabettus", "Άγιος Γεώργιος Λυκαβηττού", "St George chapel, Lycabettus summit", "Central Athens", 37.9819, 23.7433, "view", "dusk", "", [0.1, 0.3, 0.8, 1, 0.9, 0.3, 0.3, 0.8], [15400, 3300, 900, 900, 90, 110], "The white 19th-century chapel on the 277 m summit, the highest point in central Athens. The Acropolis and the sea in one turn of the head."],
  ["vouliagmeni", "Λίμνη Βουλιαγμένης", "Lake Vouliagmeni", "East Attica", 37.8075, 23.7856, "nature", "day", "water", [0.6, 0.6, 0.1, 0.2, 0.2, 0.7, 0.1, 0.5], [7600, 1700, 400, 600, 40, 45], "A brackish lake under a limestone cliff, fed by warm water through flooded caves, so it never drops below 18 °C."],
  ["kaisariani", "Μονή Καισαριανής", "Kaisariani Monastery", "Central Athens", 37.9607, 23.7981, "nature", "day", "ruin", [0, 0.9, 0.1, 0.4, 0.2, 0.9, 0.4, 0.4], [1200, 380, 120, 50, 30, 12], "A Byzantine monastery among the pines on the north side of Mount Hymettus, right at the edge of the city."],
  ["philopappou", "Μνημείο Φιλοπάππου", "Philopappos Monument", "Central Athens", 37.9672, 23.7214, "view", "golden", "ruin", [0.1, 0.4, 0.6, 0.9, 0.8, 0.6, 0.2, 0.7], [5400, 1900, 600, 260, 95, 60], "A Roman tomb monument of the 2nd century AD on top of Mouseion Hill, with the Parthenon across the valley."],
  ["bafi", "Καταφύγιο Μπάφι", "Bafi Refuge, Parnitha", "East Attica", 38.1675, 23.7272, "nature", "blue", "", [0, 1, 0, 0.7, 0.4, 0.7, 0.8, 0.3], [2100, 520, 140, 230, 18, 20], "A stone mountain hut from 1939 at 1,160 m inside Parnitha National Park. Marked paths leave from it in every direction."],
  ["kallimarmaro", "Παναθηναϊκό Στάδιο", "Panathenaic Stadium, top row", "Central Athens", 37.9683, 23.7411, "city", "dusk", "", [0, 0.1, 1, 0.4, 0.4, 0.4, 0.2, 0.5], [6200, 1200, 200, 900, 60, 75], "The only stadium in the world built entirely of marble, home of the first modern Olympics in 1896. Sit on the top row as the lights come on."],
  ["agiasofia", "Αγία Σοφία Μονεμβασιάς", "Hagia Sophia, Monemvasia upper town", "Laconia", 36.6897, 23.0546, "view", "golden", "ruin", [0.8, 0.3, 0.3, 1, 0.7, 0.8, 0.5, 0.9], [11200, 3400, 2100, 300, 160, 120], "A Byzantine church in the upper town of Monemvasia, on the edge of the rock with the open sea straight below."],
  ["navagio", "Ναυάγιο", "Navagio Beach", "Zakynthos", 37.8596, 20.6249, "beach", "day", "", [1, 0.5, 0, 0.9, 0.4, 0.3, 0.7, 0.6], [21000, 4800, 2600, 1500, 110, 150], "A shipwreck on white sand inside towering cliffs, one of the most photographed beaches in the world."],
  ["oiacastle", "Κάστρο της Οίας", "Oia Castle", "Thira", 36.4614, 25.3726, "view", "golden", "ruin", [0.8, 0.1, 0.5, 1, 1, 0.2, 0.1, 1], [26000, 5200, 2900, 2200, 130, 160], "The ruined Venetian castle at the tip of Oia, a lookout with a full 360 degree view and the classic caldera sunset point."],
  ["megalometeoro", "Μονή Μεγάλου Μετεώρου", "Great Meteoron Monastery", "Trikala", 39.7263, 21.6263, "view", "golden", "ruin", [0, 0.8, 0.1, 1, 0.6, 0.7, 0.7, 0.6], [19500, 5100, 3100, 500, 170, 140], "One of the oldest of the Meteora monasteries, on top of a rock pillar more than 400 m above the Pineios valley."],
  ["oxya", "Θέα Οξιάς", "Oxya viewpoint, Vikos Gorge", "Ioannina", 39.9066, 20.7517, "nature", "day", "", [0, 1, 0, 1, 0.3, 0.8, 1, 0.3], [4300, 1500, 900, 200, 80, 35], "A rock ledge at the end of the road above Monodendri, looking straight down into the Vikos Gorge."],
  ["balos", "Μπάλος", "Balos Lagoon", "Chania", 35.5838, 23.5892, "beach", "day", "", [1, 0.5, 0, 0.7, 0.4, 0.4, 0.5, 0.6], [14800, 3900, 2200, 700, 100, 110], "A shallow turquoise lagoon between Cape Tigani and the coast of the Gramvousa peninsula. Reached by boat, or a dirt road and a steep path."],
  ["trigonion", "Πύργος Τριγωνίου", "Trigonion Tower, Ano Poli", "Thessaloniki", 40.6409, 22.9596, "view", "dusk", "ruin", [0.4, 0.1, 0.8, 0.9, 0.7, 0.5, 0.2, 0.6], [3900, 1300, 300, 300, 75, 30], "A round 15th-century Ottoman tower at the north-east corner of the old walls, looking down over the whole city and the gulf."],
  ["palamidi", "Παλαμήδι", "Palamidi Fortress", "Argolis", 37.5619, 22.8042, "view", "golden", "ruin", [0.6, 0.2, 0.5, 0.9, 0.7, 0.4, 0.6, 0.6], [6100, 1800, 600, 400, 50, 55], "A Venetian fortress built from 1711 to 1714 on a 216 m hill above Nafplio and the bay."],
  ["plastiradam", "Φράγμα Πλαστήρα", "Lake Plastira dam", "Karditsa", 39.2356, 21.7464, "nature", "blue", "water", [0.1, 0.9, 0, 0.6, 0.6, 1, 0.3, 0.6], [1500, 520, 210, 80, 40, 15], "The arched dam at the south end of the lake, finished in 1960. The water behind it is still and silver in the early morning."],
  ["sarakiniko", "Σαρακήνικο", "Sarakiniko Beach", "Milos", 36.7434, 24.459, "beach", "day", "", [0.9, 0.4, 0, 0.6, 0.4, 0.5, 0.6, 0.5], [12500, 3600, 1800, 600, 90, 100], "White volcanic rock on the north shore of Milos, shaped by wind and waves. Swimming here feels like swimming off the moon."],
  ["enipeas", "Καταρράκτης Ενιπέα", "Enipeas waterfall, Prionia", "Pieria", 40.085, 22.407, "nature", "blue", "water", [0.1, 1, 0, 0.5, 0.2, 0.7, 0.9, 0.3], [8800, 2400, 1500, 400, 60, 70], "The waterfall at Prionia, 1,100 m up, where the Enipeas springs and the main path up Olympus begins."],
  ["miaouli", "Πλατεία Μιαούλη", "Miaouli Square, Ermoupoli", "Syros", 37.4447, 24.9428, "city", "dusk", "", [0.5, 0, 0.9, 0.4, 0.4, 0.6, 0.1, 0.7], [2400, 900, 300, 120, 55, 20], "The marble main square of Ermoupoli, in front of the neoclassical town hall."],
  ["portokatsiki", "Πόρτο Κατσίκι", "Porto Katsiki Beach", "Lefkada", 38.6025, 20.5494, "beach", "golden", "", [1, 0.4, 0, 0.9, 0.7, 0.3, 0.5, 0.6], [13400, 3500, 1700, 800, 70, 90], "A strip of beach under a steep pale cliff, reached by a stairway from the clifftop. The name means goat port."],
  ["areopagus", "Άρειος Πάγος", "Areopagus Rock", "Central Athens", 37.9722, 23.7236, "view", "golden", "ruin", [0, 0.1, 0.8, 0.8, 0.9, 0.3, 0.1, 0.7], [8100, 2100, 500, 600, 50, 65], "The bare rock northwest of the Acropolis where the council of ancient Athens met. Locals climb up for the sunset."],
  ["panagiafol", "Παναγία Φολεγάνδρου", "Panagia church above Chora", "Thira", 36.6303, 24.9255, "view", "dusk", "", [0.7, 0.3, 0.2, 0.8, 0.7, 0.9, 0.4, 0.9], [1900, 760, 420, 70, 45, 18], "The white church of the Dormition on the hill above Folegandros Chora, at the top of a zigzag path."],
  ["agvrachou", "Άγιος Γεώργιος του Βράχου", "St George of the Rock, Anafiotika", "Central Athens", 37.9721, 23.7286, "city", "day", "", [0, 0.1, 1, 0.4, 0.3, 0.6, 0.2, 0.7], [3100, 980, 260, 170, 70, 40], "A small whitewashed church in Anafiotika, the island-style lanes on the north-east side of the Acropolis hill."],
  ["hephaestus", "Ναός Ηφαίστου", "Temple of Hephaestus, Ancient Agora", "Central Athens", 37.9756, 23.7214, "city", "golden", "ruin", [0, 0.3, 0.8, 0.5, 0.6, 0.6, 0.1, 0.6], [12600, 3000, 1100, 500, 110, 95], "One of the best-preserved Greek temples anywhere, a Doric temple on the hill above the Ancient Agora. It served as a church until 1834."],
  ["strefi", "Λόφος Στρέφη", "Strefi Hill, Exarcheia", "Central Athens", 37.9881, 23.7389, "nature", "dusk", "", [0, 0.6, 0.7, 0.7, 0.6, 0.6, 0.2, 0.5], [640, 230, 70, 40, 26, 9], "An old quarry turned pine park between Exarcheia and Neapoli, with terraces looking at Lycabettus and the Acropolis."],
  ["kapnikarea", "Παναγία Καπνικαρέα", "Kapnikarea church, Ermou Street", "Central Athens", 37.9764, 23.7286, "city", "day", "", [0, 0, 1, 0.1, 0.1, 0.3, 0, 0.5], [7300, 1300, 260, 700, 45, 55], "One of the oldest churches in Athens still in use, a small Byzantine church sitting in the middle of Ermou Street."],
  ["penteli", "Μονή Πεντέλης", "Penteli Monastery", "North Athens", 38.0524, 23.8665, "nature", "day", "", [0, 0.8, 0.2, 0.3, 0.2, 0.9, 0.2, 0.4], [1100, 330, 80, 70, 14, 16], "A monastery founded in 1578 on the southern side of Mount Penteli."],
  ["snfcc", "Κέντρο Πολιτισμού Ίδρυμα Σταύρος Νιάρχος", "Stavros Niarchos Foundation Cultural Center", "South Athens", 37.9397, 23.6917, "city", "dusk", "", [0.4, 0.4, 0.9, 0.7, 0.8, 0.5, 0.1, 0.6], [9400, 2500, 700, 600, 130, 90], "Renzo Piano's home for the National Library and the National Opera, opened in 2016 inside a 21 hectare park in Kallithea."],
  ["averof", "Θωρηκτό Αβέρωφ", "Cruiser Georgios Averof, Palaio Faliro", "South Athens", 37.9337, 23.6838, "city", "day", "", [0.8, 0, 0.6, 0.3, 0.3, 0.4, 0.3, 0.2], [2700, 620, 130, 330, 30, 34], "The Greek flagship of the Balkan Wars, launched in 1910 and now a museum ship at Palaio Faliro. It is the only armoured cruiser of its kind still in existence."],
  ["daphni", "Μονή Δαφνίου", "Daphni Monastery", "West Athens", 38.0131, 23.6358, "city", "day", "ruin", [0, 0.5, 0.5, 0.2, 0.2, 0.8, 0.1, 0.4], [1500, 470, 160, 60, 20, 18], "An 11th-century Byzantine monastery on the old Sacred Way to Eleusis, a UNESCO World Heritage Site known for its gold mosaics."],
  ["mikrolimano", "Μικρολίμανο", "Mikrolimano harbour, Piraeus", "Piraeus", 37.9365, 23.6605, "city", "dusk", "", [0.9, 0, 0.8, 0.3, 0.6, 0.4, 0.1, 0.8], [5600, 1500, 380, 450, 85, 60], "A small round harbour in Kastella, the ancient port of Mounichia, now lined with cafes and restaurants on the water."],
  ["marathondam", "Φράγμα Μαραθώνα", "Marathon Dam", "East Attica", 38.1669, 23.9053, "nature", "blue", "water", [0.1, 0.8, 0.1, 0.5, 0.4, 0.9, 0.2, 0.4], [900, 260, 60, 60, 12, 14], "A dam faced in white marble, built from 1926 to 1929. Its lake was the only water supply of Athens until 1959."],
  ["ramnous", "Ραμνούς", "Rhamnous, sanctuary of Nemesis", "East Attica", 38.2194, 24.0268, "nature", "golden", "ruin", [0.6, 0.8, 0, 0.6, 0.6, 1, 0.4, 0.5], [580, 210, 90, 25, 21, 8], "The best-preserved ancient deme of Attica, on the coast above the Euboean Strait, with the ruins of the sanctuary of Nemesis."],
  ["limanakia", "Λιμανάκια Βουλιαγμένης", "Limanakia coves, Vouliagmeni", "East Attica", 37.7997, 23.7891, "beach", "golden", "", [1, 0.4, 0.1, 0.4, 0.7, 0.5, 0.7, 0.5], [3300, 1100, 380, 210, 60, 52], "Small rocky coves under the coast road south of Vouliagmeni, where people swim off the rocks."],
  ["portogermeno", "Πόρτο Γερμενό", "Porto Germeno beach", "West Attica", 38.1517, 23.2253, "beach", "golden", "ruin", [0.9, 0.5, 0, 0.3, 0.6, 0.8, 0.2, 0.5], [760, 260, 70, 50, 15, 13], "A beach on the east side of the Gulf of Corinth, at the foot of the ancient walls of Aigosthena with some of the tallest surviving towers of ancient Greece."],
  ["eleutherae", "Φρούριο Ελευθερών", "Eleutherae fortress", "West Attica", 38.1765, 23.3821, "view", "golden", "ruin", [0, 0.8, 0, 0.8, 0.6, 0.9, 0.6, 0.4], [320, 120, 60, 12, 11, 4], "One of the best-preserved fortresses of ancient Greece, built around 370 BC on the border of Attica and Boeotia. Six towers still stand along its northern wall."],
  ["aphaea", "Ναός Αφαίας", "Temple of Aphaea, Aegina", "Islands", 37.7543, 23.5333, "view", "golden", "ruin", [0.6, 0.5, 0, 0.8, 0.7, 0.8, 0.2, 0.7], [3800, 1200, 450, 150, 50, 47], "A Doric temple from around 500 BC on a 160 m peak on the east side of Aegina, with the Saronic Gulf all around."],
  ["schinias", "Παραλία Σχινιά", "Schinias Beach, Marathon", "East Attica", 38.1486, 24.0367, "beach", "day", "", [1, 0.7, 0, 0.2, 0.3, 0.6, 0.2, 0.3], [4200, 950, 180, 420, 52, 63], "One of the longest beaches in Attica, backed by a stone pine forest and wetlands inside a national park."],
  ["davelis", "Σπηλιά Νταβέλη", "Davelis Cave, Penteli", "North Athens", 38.0708, 23.8769, "nature", "day", "ruin", [0, 0.9, 0, 0.5, 0.2, 0.7, 0.8, 0.2], [480, 150, 60, 30, 18, 7], "A cave in the ancient quarry at 700 m on Mount Penteli where marble for the Parthenon was cut. Chisel marks are still on the rock."],
  ["elafonisi", "Ελαφονήσι", "Elafonisi Beach", "Chania", 35.2692, 23.5325, "beach", "day", "", [1, 0.6, 0, 0.5, 0.5, 0.5, 0.3, 0.7], [17600, 4300, 2300, 800, 105, 120], "Pink sand and water shallow enough to wade across to the islet of Elafonisi, a protected nature reserve."],
  ["preveli", "Παραλία Πρέβελη", "Preveli Beach", "Rethymno", 35.1522, 24.4739, "beach", "day", "water", [0.9, 0.9, 0, 0.5, 0.3, 0.5, 0.7, 0.6], [6900, 2100, 900, 300, 75, 50], "A sandy beach where a river comes out of a gorge lined with palm trees, below the Preveli monastery on the south coast of Crete."],
  ["redbeach", "Κόκκινη Παραλία", "Red Beach, Akrotiri", "Thira", 36.3473, 25.3946, "beach", "golden", "", [1, 0.4, 0, 0.6, 0.6, 0.3, 0.4, 0.6], [11800, 2400, 900, 1300, 70, 85], "A beach of red volcanic sand under cliffs coloured by oxidised iron, on the south coast of Santorini."],
  ["myrtos", "Παραλία Μύρτου", "Myrtos Beach", "Kefalonia", 38.3436, 20.5361, "beach", "golden", "", [1, 0.6, 0, 0.9, 0.7, 0.4, 0.3, 0.7], [10200, 2900, 1300, 400, 80, 70], "A white beach between the feet of two mountains, Agia Dynati and Kalon Oros, in the north-west of Kefalonia."],
  ["voidokilia", "Παραλία Βοϊδοκοιλιά", "Voidokilia Beach", "Messenia", 36.9639, 21.6628, "beach", "golden", "", [1, 0.8, 0, 0.6, 0.7, 0.8, 0.4, 0.8], [5200, 1900, 1000, 150, 90, 45], "A sand beach shaped like the letter omega, with dunes and the Gialova Lagoon behind it."],
  ["lalaria", "Παραλία Λαλάρια", "Lalaria Beach, Skiathos", "Sporades", 39.2065, 23.4789, "beach", "day", "", [1, 0.6, 0, 0.5, 0.3, 0.6, 0.6, 0.6], [3600, 1300, 520, 140, 40, 42], "A pebble beach on the north side of Skiathos, reached by boat from the old harbour, with a rock arch swimmers dive through."],
  ["kleftiko", "Κλέφτικο", "Kleftiko, Milos", "Milos", 36.651, 24.3335, "beach", "day", "", [1, 0.6, 0, 0.6, 0.3, 0.6, 0.9, 0.6], [4700, 1800, 1100, 160, 95, 50], "White volcanic cliffs, sea caves and rock islets in three small bays on the south-west of Milos. The coves were once a pirate hideout."],
  ["portara", "Πορτάρα", "Portara, Temple of Apollo, Naxos", "Naxos", 37.1102, 25.3724, "view", "golden", "ruin", [0.8, 0.1, 0.4, 0.7, 1, 0.4, 0.1, 0.9], [9900, 2600, 1100, 500, 85, 90], "The marble doorway of a 6th-century BC temple of Apollo on the Palatia islet, joined to Naxos town by a causeway."],
  ["hozoviotissa", "Μονή Χοζοβιώτισσας", "Hozoviotissa Monastery, Amorgos", "Naxos", 36.8346, 25.9095, "view", "day", "", [0.9, 0.5, 0, 1, 0.3, 0.9, 0.6, 0.6], [4100, 1700, 900, 150, 70, 40], "A white monastery built into the steep south cliff of Amorgos, 300 m above the sea."],
  ["tholos", "Θόλος των Δελφών", "Tholos, Sanctuary of Athena Pronaia, Delphi", "Phocis", 38.4802, 22.5079, "view", "day", "ruin", [0, 0.7, 0, 0.7, 0.3, 0.7, 0.2, 0.6], [8700, 2300, 900, 400, 60, 66], "The round temple of the Sanctuary of Athena Pronaia, a little east of the main ruins of Delphi, under the cliffs of Parnassus."],
  ["melissani", "Λιμνοσπήλαιο Μελισσάνης", "Melissani Cave Lake", "Kefalonia", 38.257, 20.6236, "nature", "day", "water", [0.6, 0.9, 0, 0.2, 0.1, 0.6, 0.5, 0.7], [7400, 1900, 700, 500, 55, 60], "An underground lake near Sami whose cave roof collapsed, so sunlight falls on the water. Boats take visitors across."],
  ["edessa", "Καταρράκτες Έδεσσας", "Edessa Waterfalls", "Pella", 40.8035, 22.0553, "nature", "day", "water", [0, 0.9, 0.5, 0.5, 0.2, 0.5, 0.4, 0.5], [5300, 1400, 420, 300, 45, 48], "Waterfalls that drop off the edge of the town of Edessa, with a path along the rock. Twelve falls, four of them easy to see."],
  ["polylimnio", "Πολυλίμνιο", "Polylimnio waterfalls", "Messenia", 36.9836, 21.8538, "nature", "day", "water", [0, 1, 0, 0.3, 0.1, 0.8, 0.8, 0.5], [900, 380, 190, 34, 33, 11], "A chain of small lakes in a ravine near Charavgi, linked by waterfalls that the uneven ground creates."],
  ["kalogeriko", "Καλογερικό Γεφύρι", "Kalogeriko (Plakidas) bridge, Zagori", "Ioannina", 39.8617, 20.7863, "nature", "day", "water", [0, 1, 0, 0.3, 0.2, 0.9, 0.5, 0.7], [1300, 520, 230, 44, 30, 21], "A stone bridge from 1814 with three almost identical arches, near the villages of Kipoi and Koukouli."],
  ["chanialight", "Φάρος Χανίων", "Chania Lighthouse", "Chania", 35.5195, 24.0167, "city", "dusk", "", [0.8, 0, 0.7, 0.4, 0.8, 0.4, 0.2, 0.9], [9100, 2400, 800, 400, 70, 80], "The stone lighthouse at the entrance of the old harbour of Chania, on the site of the Venetian one. Walk out along the breakwater at sunset."],
  ["whitetower", "Λευκός Πύργος", "White Tower, Thessaloniki waterfront", "Thessaloniki", 40.6264, 22.9483, "city", "dusk", "", [0.6, 0, 1, 0.4, 0.6, 0.3, 0.1, 0.5], [14100, 2700, 600, 1500, 85, 100], "The tower on the waterfront that became the symbol of Thessaloniki. It was whitewashed in 1912 and is now a museum."],
  ["liston", "Λιστόν", "Liston, Corfu Town", "Corfu", 39.6242, 19.9236, "city", "dusk", "", [0.1, 0.2, 1, 0.2, 0.3, 0.4, 0, 0.7], [6600, 1700, 400, 500, 60, 58], "An arcaded street built under French rule in 1807, along one side of the Spianada square."],
  ["knights", "Οδός Ιπποτών", "Street of the Knights, Rhodes", "Rhodes", 36.4451, 28.2262, "city", "day", "ruin", [0, 0, 1, 0.2, 0.2, 0.5, 0.2, 0.6], [8000, 2000, 600, 500, 55, 62], "A cobbled medieval street in the old town of Rhodes from the time of the Knights Hospitaller, leading up to the Palace of the Grand Master."],
  ["katomili", "Κάτω Μύλοι", "Kato Mili windmills, Mykonos", "Mykonos", 37.4445, 25.3256, "city", "golden", "", [0.7, 0, 0.6, 0.6, 0.9, 0.2, 0.1, 0.8], [15800, 3100, 900, 1600, 95, 120], "The row of old windmills on the low hill above Mykonos town, built from the 16th century to mill flour."],
  ["kamares", "Καμάρες Καβάλας", "Kamares aqueduct, Kavala", "Kavala", 40.9368, 24.4155, "city", "dusk", "ruin", [0.2, 0, 0.9, 0.3, 0.4, 0.4, 0.1, 0.4], [1900, 520, 110, 160, 40, 24], "An arched stone aqueduct built by the Ottomans in the 16th century, crossing the centre of Kavala. One of the city's landmarks."],
  ["simos", "Παραλία Σίμου", "Simos Beach, Elafonisos", "Laconia", 36.468, 22.978, "beach", "day", "", [1, 0.6, 0, 0.4, 0.4, 0.6, 0.3, 0.6], [6400, 2200, 1100, 250, 120, 70], "One of the best-known beaches of Elafonisos, a long sweep of sand with blue-green water."],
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
export const CALIBRATION = ['lycabettus', 'limanakia', 'bafi', 'kallimarmaro', 'sounio', 'oxya', 'vouliagmeni', 'agiasofia', 'sarakiniko', 'trigonion'];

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
