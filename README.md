# top spot

**Live app: [mellifluous-sunflower-c5b79f.netlify.app](https://mellifluous-sunflower-c5b79f.netlify.app)**

A mobile app for discovering exact spots in Greece (a chapel, a viewpoint, a cove) by swiping through full-screen photo cards. Every swipe teaches top spot what you like, and a content-based recommender re-ranks the next cards straight away.

University assignment (AUEB): an interactive mockup with a recommender system. It looks and behaves like a real app, installs on a phone as a PWA and has no backend. All data is sample data and is labelled as such in the app. The recommender runs for real in the browser.

<p>
  <img src="docs/screenshots/discover.png" alt="Discover: a full-screen spot card with the distance, regional unit and Greek name, and the swipe buttons on the right" width="200">
  <img src="docs/screenshots/top.png" alt="Top: the top rated leaderboard with distance, regional unit, name and star rating per spot" width="200">
  <img src="docs/screenshots/saved-map.png" alt="Saved: a map of Greece with pins for must-visit, liked and visited spots and the home city" width="200">
  <img src="docs/screenshots/you.png" alt="You: the spot passport with stamps and regional units, and the taste bars" width="200">
</p>

## Authors

- @sotirisI
- @GeorgosT
- @BasilisB
- @DimitrisG

## How it works

- **Swipe right** to like a spot, **left** for nope, **up** for must-visit. The buttons on the right do the same, and undo takes back the last swipe.
- **Onboarding:** 10 calibration cards that cover every vibe, then "this is your taste so far".
- **Distance first:** every card and list shows the km from your home city first and largest, then the regional unit, then the name.
- **Spot passport:** on a liked or must-visit spot, "i'm here" checks your location and stamps it into your passport. After a stamp you can rate the spot 1 to 5 stars, once.
- **Add a spot:** only with the in-app camera, only once GPS locks. The coordinates come from GPS and can't be edited. You become the spot's first explorer.
- **Leaderboards** come from the on-site star ratings: top rated, hidden gems and rising.
- **Saved** lists must-visit, liked and been, as a list or on a map of Greece.

Location checks are simulated in the mockup.

## Where the ML is

Content-based recommender, in pure functions with unit tests:

- **`src/lib/recommender.ts`**
  - **Vibe vectors:** every spot and the user share 8 vibe axes (sea, nature, city, view, sunset, calm, adventure, romantic), each 0 to 1. The user's taste starts neutral at 0.5.
  - **Learning:** each signal moves the taste toward the spot's vibes, t += rate × (v − t). The rates are like 0.25, must 0.5, nope −0.15 (pushes away), stamp 0.6, and stars (stars − 3) × 0.15.
  - **Match:** centered cosine similarity between taste and spot (both shifted by −0.5, so neutral means no opinion), shown as "87% match" with a "why we picked this" line on the spot details.
  - **Ranking:** score = match × season × freshness × proximity. Beaches rank lower in winter, less-viewed spots get a small boost, closer spots win close ties.
  - **Exploration:** every 10th card comes from the bottom half of the ranking, so the feed doesn't turn into a bubble.
- **`src/lib/leaderboard.ts`:** Bayesian average of the star ratings (20 ratings at the overall mean), so one 5-star rating can't beat 900 ratings at 4.8.

## Run it

```bash
npm install && npm run dev
```

Open the local URL in a desktop browser, or on your phone on the same Wi-Fi with `npm run dev -- --host`. On a phone, "Add to Home Screen" installs it as an app.

```bash
npx vitest run
```

```bash
npm run build
```

## Tech

Vite, React, TypeScript (strict), Tailwind CSS, Framer Motion, React Router, Phosphor icons, vite-plugin-pwa, Vitest. Fonts are self-hosted: Commissioner for the UI (it has Greek), Outfit for the logo. State lives in the browser (React context and localStorage). Hosted on Netlify (`netlify.toml`).

## Project docs

- `docs/core.md`: the first spec. `docs/HANDOFF.md`: the decisions made since.
- `DESIGN.md`, `docs/design-system/`, `docs/prototype/`: the design system and the interactive prototype.
- `docs/ai-usage.md`: the AI tools and prompts used to build the mockup.

## Photo credits

Spot photos come from Wikimedia Commons under open licences (CC0, CC BY, CC BY-SA). Each one was picked to show the exact spot, cropped to 9:16 portrait and resized; the app also shows the author and licence on the spot's details. Two spots (Stavros Niarchos Foundation Cultural Center and Schinias beach) have no suitable open photo yet and show an illustrated postcard instead. Rows marked "Viewfinder" are the photos the simulated in-app camera shows.

| spot | photo title | author | licence | link | cropped |
|---|---|---|---|---|---|
| Temple of Poseidon, Sounio | Sounion - Temple of Poseidon 2020 (50370950417) | Sanshiro KUBOTA from London, UK | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | [Commons](https://commons.wikimedia.org/wiki/File:Sounion_-_Temple_of_Poseidon_2020_(50370950417).jpg) | yes |
| St George chapel, Lycabettus summit | Exterior view of Saint George Chapel, Lycabettus 05 | John Samuel | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Exterior_view_of_Saint_George_Chapel,_Lycabettus_05.jpg) | yes |
| Lake Vouliagmeni | Sounio attiki athens nature greece 18 | Eleniath43 | [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.en) | [Commons](https://commons.wikimedia.org/wiki/File:Sounio_attiki_athens_nature_greece_18.jpg) | yes |
| Kaisariani Monastery | Η Μονή της Καισαριανής | Violeta Meleti | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Η_Μονή_της_Καισαριανής.jpg) | yes |
| Philopappos Monument | Filopappou Hill and monument in Athens | Wolfgang Moroder | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Filopappou_Hill_and_monument_in_Athens.jpg) | yes |
| Panathenaic Stadium, top row | A kerkis at the Panathenaic Stadium on March 21, 2022 | George E. Koronaios | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:A_kerkis_at_the_Panathenaic_Stadium_on_March_21,_2022.jpg) | yes |
| Hagia Sophia, Monemvasia upper town | Monemvasia Church of Hagia Sophia | Jeroenu | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Monemvasia_Church_of_Hagia_Sophia.jpg) | yes |
| Navagio Beach | Navagio Beach and wreck of the MV Panagiotis (31530077597) | dronepicr | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | [Commons](https://commons.wikimedia.org/wiki/File:Navagio_Beach_and_wreck_of_the_MV_Panagiotis_(31530077597).jpg) | yes |
| Oia Castle | Kastro of Oia on Santorini, 176682 | Zde | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Kastro_of_Oia_on_Santorini,_176682.jpg) | yes |
| Great Meteoron Monastery | Meteora monastery DSC1486 | Jolovema | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Meteora_monastery_DSC1486.jpg) | yes |
| Oxya viewpoint, Vikos Gorge | Χαράδρα Βίκου (Οξυά) | anas.dimitris | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Χαράδρα_Βίκου_(Οξυά).jpg) | yes |
| Balos Lagoon | Aerial view of Balos Lagoon on the island of Crete, Greece | dronepicr | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | [Commons](https://commons.wikimedia.org/wiki/File:Aerial_view_of_Balos_Lagoon_on_the_island_of_Crete,_Greece.jpg) | yes |
| Trigonion Tower, Ano Poli | Πύργος Τριγωνίου | Αννίτα Μπάνου | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Πύργος_Τριγωνίου.jpg) | yes |
| Palamidi Fortress | 20190511 006 palamidi | Jean Housen | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:20190511_006_palamidi.jpg) | yes |
| Lake Plastira dam | Φράγμα Πλαστήρα | Demetria pl | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Φράγμα_Πλαστήρα.jpg) | yes |
| Sarakiniko Beach | Moonscape next to Sarakiniko Beach on Milos, Greece | dronepicr | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | [Commons](https://commons.wikimedia.org/wiki/File:Moonscape_next_to_Sarakiniko_Beach_on_Milos,_Greece.jpg) | yes |
| Enipeas waterfall, Prionia | Ο καταρράκτης στον Ενιπέα, Πριόνια, Όλυμπος | PLAKLE | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Ο_καταρράκτης_στον_Ενιπέα,_Πριόνια,_Όλυμπος.jpg) | yes |
| Miaouli Square, Ermoupoli | 20221027 Syros 226 | Jean Housen | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:20221027_Syros_226.jpg) | yes |
| Porto Katsiki Beach | Porto Katsiki SF 0001 | Stefan Fussan | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Porto_Katsiki_SF_0001.jpg) | yes |
| Areopagus Rock | Athen BW 2017-10-09 12-59-57 | Berthold Werner | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Athen_BW_2017-10-09_12-59-57.jpg) | yes |
| Panagia church above Chora | Panagia of Folegandros, Church, 153248 | Zde | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Panagia_of_Folegandros,_Church,_153248.jpg) | yes |
| St George of the Rock, Anafiotika | Athens, Anafiotika, Agios Georgios of the Rock, 225838 | Zde | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Athens,_Anafiotika,_Agios_Georgios_of_the_Rock,_225838.jpg) | yes |
| Temple of Hephaestus, Ancient Agora | Athen BW 2017-10-09 16-27-42 | Berthold Werner | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Athen_BW_2017-10-09_16-27-42.jpg) | yes |
| Strefi Hill, Exarcheia | Mount Lycabettus in Athens (51832121125) | Radek Kucharski from Warsaw, Poland | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | [Commons](https://commons.wikimedia.org/wiki/File:Mount_Lycabettus_in_Athens_(51832121125).jpg) | yes |
| Kapnikarea church, Ermou Street | 20211115 388 athens | Jean Housen | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:20211115_388_athens.jpg) | yes |
| Penteli Monastery | Μονή Πεντέλης 1312 | C messier | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Μονή_Πεντέλης_1312.jpg) | yes |
| Cruiser Georgios Averof, Palaio Faliro | Funnel and side cannons of the warship Georgios Averoff on September 2, 2020 | George E. Koronaios | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Funnel_and_side_cannons_of_the_warship_Georgios_Averoff_on_September_2,_2020.jpg) | yes |
| Daphni Monastery | At the Byzantine Monastery of Daphni on October 31, 2019 | George E. Koronaios | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:At_the_Byzantine_Monastery_of_Daphni_on_October_31,_2019.jpg) | yes |
| Mikrolimano harbour, Piraeus | Μικρολίμανο νυχτερινή λήψη | Christina Karamolegkou | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Μικρολίμανο_νυχτερινή_λήψη.jpg) | yes |
| Marathon Dam | The Marathon Dam on July 22, 2020 | George E. Koronaios | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:The_Marathon_Dam_on_July_22,_2020.jpg) | yes |
| Rhamnous, sanctuary of Nemesis | Remains of the ancient city of Rhamnous on July 22, 2020 | George E. Koronaios | [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.en) | [Commons](https://commons.wikimedia.org/wiki/File:Remains_of_the_ancient_city_of_Rhamnous_on_July_22,_2020.jpg) | yes |
| Porto Germeno beach | View of Porto Germeno (Aigosthena) and the Corinthian Gulf on August 27, 2020 | George E. Koronaios | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:View_of_Porto_Germeno_(Aigosthena)_and_the_Corinthian_Gulf_on_August_27,_2020.jpg) | yes |
| Eleutherae fortress | View of the fortress of Eleutherae from the parking lot on August 30, 2020 | George E. Koronaios | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:View_of_the_fortress_of_Eleutherae_from_the_parking_lot_on_August_30,_2020.jpg) | yes |
| Temple of Aphaea, Aegina | Ναός της Αφαίας 1 | Meltedrainbow | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Ναός_της_Αφαίας_1.jpg) | yes |
| Davelis Cave, Penteli | Byzantine church - Daveli s cave | Stathis floros | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Byzantine_church_-_Daveli_s_cave.jpg) | yes |
| Elafonisi Beach | ELA - Pink sand beach at Elafonisi, Crete, Greece, 2015 | Josep M. Gracia | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:ELA_-_Pink_sand_beach_at_Elafonisi,_Crete,_Greece,_2015.jpg) | yes |
| Preveli Beach | Aerial view of palms at Paralia Preveli in Kourtaliotiko Gorge on Crete, Greece | dronepicr | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | [Commons](https://commons.wikimedia.org/wiki/File:Aerial_view_of_palms_at_Paralia_Preveli_in_Kourtaliotiko_Gorge_on_Crete,_Greece.jpg) | yes |
| Red Beach, Akrotiri | Red Beach, Santorini, 226476 | Zde | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Red_Beach,_Santorini,_226476.jpg) | yes |
| Myrtos Beach | ΜΥΡΤΟΣ - ΚΕΦΑΛΟΝΙΑ | YiorgosTr | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:ΜΥΡΤΟΣ_-_ΚΕΦΑΛΟΝΙΑ.jpg) | yes |
| Voidokilia Beach | Voidokilia-Beach-GMichalagas5 | Georgios Michalagas | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Voidokilia-Beach-GMichalagas5.jpg) | yes |
| Lalaria Beach, Skiathos | 2012-07-13. Λαλάρια, Σκιάθος (3) | VasilisGkitersos | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:2012-07-13._Λαλάρια,_Σκιάθος_(3).jpg) | yes |
| Kleftiko, Milos | Kleftiko, Milos, 152805 | Zde | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Kleftiko,_Milos,_152805.jpg) | yes |
| Portara, Temple of Apollo, Naxos | 20210713 Πορτάρα 6749 | C messier | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:20210713_Πορτάρα_6749.jpg) | yes |
| Hozoviotissa Monastery, Amorgos | Chozoviótissa Monastery and Megálo Viókastro | Redeemer | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Chozoviótissa_Monastery_and_Megálo_Viókastro.jpg) | yes |
| Tholos, Sanctuary of Athena Pronaia, Delphi | View of the Tholos in the Sanctuary of Athena Pronaia on October 4, 2020 | George E. Koronaios | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:View_of_the_Tholos_in_the_Sanctuary_of_Athena_Pronaia_on_October_4,_2020.jpg) | yes |
| Melissani Cave Lake | Lac Melissani | Praxinoa | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Lac_Melissani.JPG) | yes |
| Edessa Waterfalls | DSC 1161-01 | Zoemath | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:DSC_1161-01.jpg) | yes |
| Polylimnio waterfalls | Polilimnio Falls-Messinia | Georgios Karabelas | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Polilimnio_Falls-Messinia.jpg) | yes |
| Kalogeriko (Plakidas) bridge, Zagori | Old stone bridge 1(nearby Kipoi village) | DimitrisP67 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Old_stone_bridge_1(nearby_Kipoi_village).jpg) | yes |
| Chania Lighthouse | Chania lighthouse 2 | Theofanis Ampatzidis | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Chania_lighthouse_2.jpg) | yes |
| White Tower, Thessaloniki waterfront | IMG 3 Thessaloniki | EftichiaKosma | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:IMG_3_Thessaloniki.jpg) | yes |
| Liston, Corfu Town | Corfu, Greece - panoramio (72) | Максим Улитин | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Corfu,_Greece_-_panoramio_(72).jpg) | yes |
| Street of the Knights, Rhodes | Rhodos, Street of the Knights 03 | Georg Karl Ell | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Rhodos,_Street_of_the_Knights_03.jpg) | yes |
| Kato Mili windmills, Mykonos | Blades of Mykonos windmills in Greece (50662339337) | dronepicr | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) | [Commons](https://commons.wikimedia.org/wiki/File:Blades_of_Mykonos_windmills_in_Greece_(50662339337).jpg) | yes |
| Kamares aqueduct, Kavala | Kavala, Greece - panoramio (5) | Itto Ogami | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Kavala,_Greece_-_panoramio_(5).jpg) | yes |
| Simos Beach, Elafonisos | Elafonisos-GMichalagas19 | Georgios Michalagas | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Elafonisos-GMichalagas19.jpg) | yes |
| Bafi Refuge, Parnitha | Καταφυγιο Μπαφι | BeijingIrene | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Καταφυγιο_Μπαφι.jpg) | yes |
| Viewfinder: Tsangarada, Pelion | Tsangarada - panoramio | manfred matticka | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Tsangarada_-_panoramio.jpg) | yes |
| Viewfinder: Kalamata seafront | Kalamata - panoramio (2) | darkobajic | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Kalamata_-_panoramio_(2).jpg) | yes |
| Viewfinder: Agios Kirykos, Ikaria | Yellow mooring bollard with Fourni in the background, Agios Kirykos, Ikaria, Greece julesvernex2 | Jules Verne Times Two | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Yellow_mooring_bollard_with_Fourni_in_the_background,_Agios_Kirykos,_Ikaria,_Greece_julesvernex2.jpg) | yes |
| Viewfinder: Hydra harbour | Port of Hydra, Greece | Νικόλαος Κυριακάκης | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Port_of_Hydra,_Greece.jpg) | yes |
| Limanakia coves, Vouliagmeni | CESTA KU SKALNATEJ PLÁŽI -THE WAY TO THE ROCKY BEACH - panoramio | ANDREJ NEUHERZ | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:CESTA_KU_SKALNATEJ_PLÁŽI_-THE_WAY_TO_THE_ROCKY_BEACH_-_panoramio.jpg) | yes |
