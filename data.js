/* Patunela Pet Explorer: directory data.
   Entries with "verified": false are shown with a "Not yet verified" badge.
   Cities with "demo": true are hidden from visitors unless the page is opened with ?demo=1. */
window.PE_DATA = {
  "version": "2026-12-06-5",
  "updated": "2026-12-06",
  "cities": [
    {
      "id": "tilburg",
      "name": "Tilburg",
      "demo": false,
      "parks": [
        {
          "id": "oude-warande",
          "name": "Oude Warande",
          "map": "mapas/oude-warande-orientativo.webp",
          "address": "Access from Bredaseweg and Zwartvenseweg, Tilburg",
          "summary": "Large park with woodland and open fields.",
          "dogs": "The city's official map shows several off-leash zones in the north part of the park (woods and a meadow, towards Zwartvenseweg). Elsewhere dogs on a leash. Pick up dog waste.",
          "verified": true,
          "source": "https://tilburg.maps.arcgis.com/apps/instant/basic/index.html?appid=786eb69156474bb19dc6443136a75a21",
          "reviewed": "2026-12-06",
          "summary_nl": "Groot park met bos en open velden.",
          "dogs_nl": "Op de officiële kaart van de gemeente staan meerdere losloopzones in het noordelijke deel van het park (bos en een grasveld, richting de Zwartvenseweg). Elders honden aangelijnd. Ruim hondenpoep op.",
          "address_nl": "Ingang via de Bredaseweg en de Zwartvenseweg, Tilburg"
        },
        {
          "id": "spoorpark",
          "name": "Spoorpark",
          "map": "mapas/spoorpark-orientativo.webp",
          "address": "Spoorpark, 5038 LS Tilburg",
          "summary": "City park.",
          "dogs": "Inside the built-up area, so dogs on a leash and waste picked up. The city's official map shows no off-leash zone in the park; the nearest is just north, near Pieter Postplein. Local news has reported a dog ban in the park: check the signs at the entrance.",
          "verified": true,
          "source": "https://tilburg.maps.arcgis.com/apps/instant/basic/index.html?appid=786eb69156474bb19dc6443136a75a21",
          "reviewed": "2026-12-06",
          "summary_nl": "Stadspark.",
          "dogs_nl": "Binnen de bebouwde kom, dus honden aangelijnd en poep opruimen. Op de officiële kaart van de gemeente staat geen losloopzone in het park; de dichtstbijzijnde ligt net ten noorden, bij het Pieter Postplein. Lokaal nieuws meldde een hondenverbod in het park: let op de borden bij de ingang."
        },
        {
          "id": "het-wandelbos",
          "name": "Het Wandelbos (Stadsbos 013)",
          "map": "mapas/wandelbos-orientativo.webp",
          "address": "Stadsbos 013, Tilburg",
          "summary": "Forest park inside the Tilburg built-up area.",
          "dogs": "Dogs on a leash: the city's official map shows no off-leash zone in Het Wandelbos. Pick up dog waste. Reported: no dogs in the fenced playground.",
          "verified": true,
          "source": "https://tilburg.maps.arcgis.com/apps/instant/basic/index.html?appid=786eb69156474bb19dc6443136a75a21",
          "reviewed": "2026-12-06",
          "summary_nl": "Bospark binnen de bebouwde kom van Tilburg.",
          "dogs_nl": "Honden aangelijnd: op de officiële kaart van de gemeente staat geen losloopzone in Het Wandelbos. Ruim hondenpoep op. Gemeld: geen honden in de omheinde speeltuin."
        }
      ],
      "vets": [
        {
          "id": "anicura-tilburg",
          "name": "AniCura Dierenziekenhuis Tilburg",
          "address": "Koningsoordlaan 2, 5056 DA Berkel-Enschot",
          "phone": "+31 13 540 0215",
          "web": "",
          "hours": "Mon–Thu 08:30–19:00 · Fri 08:30–18:00 · Sat 09:30–12:30 · Sun closed (phone Mon–Fri until 18:00)",
          "emergency": "Emergencies 24/7: 013 540 0215.",
          "verified": true,
          "source": "https://www.anicura.nl/klinieken/noord-brabant/tilburg/contact/",
          "reviewed": "2026-12-06",
          "hours_nl": "ma–do 08:30–19:00 · vr 08:30–18:00 · za 09:30–12:30 · zo gesloten (telefonisch ma–vr tot 18:00)",
          "emergency_nl": "Spoed 24/7: 013 540 0215.",
          "sosPhone": "013 540 0215"
        }
      ],
      "rules": [
        {
          "id": "tilburg-leash",
          "title": "Leash and dog waste",
          "title_nl": "Aanlijnen en hondenpoep",
          "summary": "Inside the built-up area dogs must in principle be on a leash, except in off-leash zones chosen by the city (see the official map). Dog waste must be picked up everywhere in Tilburg.",
          "summary_nl": "Binnen de bebouwde kom moeten honden in principe aangelijnd zijn, behalve in losloopzones die de gemeente heeft aangewezen (zie de officiële kaart). In heel Tilburg moet hondenpoep worden opgeruimd.",
          "source": "https://www.tilburg.nl/inwoners/belastingen/hondenbelasting/",
          "reviewed": "2026-12-06",
          "verified": true
        }
      ],
      "officialMap": "https://tilburg.maps.arcgis.com/apps/instant/basic/index.html?appid=786eb69156474bb19dc6443136a75a21",
      "localTip": {
        "text": "Dogs may only run off-leash in the off-leash zones chosen by the city.",
        "text_nl": "Honden mogen alleen los in de losloopzones die de gemeente heeft aangewezen.",
        "source": "https://www.tilburg.nl/inwoners/belastingen/hondenbelasting/",
        "reviewed": "2026-12-06"
      }
    },
    {
      "id": "breda",
      "name": "Breda",
      "demo": false,
      "parks": [
        {
          "id": "mastbos",
          "name": "Mastbos (north part)",
          "map": "mapas/mastbos-orientativo.webp",
          "address": "Between Duivelsbruglaan, Bouvignedreef and Huisdreef, Breda",
          "summary": "Large historic forest with a castle next to it.",
          "dogs": "Off-leash area in the north part, between Duivelsbruglaan, Bouvignedreef and Huisdreef (about 82 ha, not fenced), with the Snuffelroute (4 km) and a dog pond. Your dog must come when called. Keep it on a leash at car parks and road crossings, and everywhere south of Bouvignedreef.",
          "verified": true,
          "source": "https://www.breda.nl/honden-uitlaten",
          "reviewed": "2026-12-06",
          "summary_nl": "Groot historisch bos met een kasteel ernaast.",
          "dogs_nl": "Losloopgebied in het noordelijke deel, tussen de Duivelsbruglaan, de Bouvignedreef en de Huisdreef (ongeveer 82 ha, niet omheind), met de Snuffelroute (4 km) en een hondenvijver. Je hond moet onder appel staan. Houd hem aangelijnd bij parkeerplaatsen en oversteken, en overal ten zuiden van de Bouvignedreef.",
          "address_nl": "Tussen de Duivelsbruglaan, de Bouvignedreef en de Huisdreef, Breda",
          "gmaps": "https://www.google.com/maps/search/?api=1&query=Snuffelroute+Mastbos+Breda"
        },
        {
          "id": "valkenberg",
          "name": "Stadspark Valkenberg",
          "map": "mapas/valkenberg-orientativo.webp",
          "address": "Near Breda station, Willemstraat and Kennedylaan, Breda",
          "summary": "Central city park with a large pond and the Valkenberg castle.",
          "dogs": "Dogs are welcome but must be on a leash (Breda's rule inside the built-up area). Pick up dog waste. No dogs in the playground. There are ducks and swans by the water: keep your dog close.",
          "verified": true,
          "source": "https://www.breda.nl/honden-uitlaten",
          "reviewed": "2026-12-06",
          "summary_nl": "Centraal stadspark met een grote vijver en het kasteel Valkenberg.",
          "dogs_nl": "Honden zijn welkom maar moeten aangelijnd zijn (regel van Breda binnen de bebouwde kom). Ruim hondenpoep op. Geen honden in de speeltuin. Bij het water zitten eenden en zwanen: houd je hond dichtbij.",
          "address_nl": "Bij station Breda, Willemstraat en Kennedylaan, Breda",
          "gmaps": "https://maps.app.goo.gl/AydGDKZorgM4sTWe7"
        },
        {
          "id": "asterdplas",
          "name": "Asterdplas (Rietdijk fenced area)",
          "map": "mapas/asterdplas-orientativo.webp",
          "address": "Rietdijk and Kesterenlaan, Breda",
          "summary": "Park around the Asterdplas lake.",
          "dogs": "Official off-leash area (about 1,700 m²) at Rietdijk, by the car park near the lake. Here dogs may run off-leash and picking up waste is not required. Reported: no dogs on the Dagstrand beach.",
          "verified": true,
          "source": "https://lokaleregelgeving.overheid.nl/CVDR762814",
          "reviewed": "2026-12-06",
          "summary_nl": "Park rond de Asterdplas.",
          "dogs_nl": "Officiële hondenlosloopplaats (ongeveer 1.700 m²) aan de Rietdijk, bij het parkeerterrein bij het meer. Hier mogen honden loslopen en is opruimen niet verplicht. Gemeld: geen honden op het Dagstrand.",
          "address_nl": "Rietdijk en Kesterenlaan, Breda"
        }
      ],
      "vets": [
        {
          "id": "anicura-breda",
          "name": "AniCura Dierenziekenhuis Breda",
          "address": "Asselbergsstraat 10, 4815 AA Breda",
          "phone": "+31 76 572 2999",
          "hours": "By appointment only · Sat 08:00–12:00 · Sun closed · weekday hours not confirmed, check the website",
          "hours_nl": "Alleen op afspraak · za 08:00–12:00 · zo gesloten · doordeweekse tijden niet bevestigd, kijk op de website",
          "emergency": "24/7 emergency line: 076 572 2999 (you are put through to the vet on duty).",
          "emergency_nl": "Spoedlijn 24/7: 076 572 2999 (je wordt doorverbonden met de dienstdoende dierenarts).",
          "verified": true,
          "source": "https://www.anicura.nl/klinieken/breda/dierenziekenhuisbreda/contact/",
          "reviewed": "2026-12-06",
          "sosPhone": "076 572 2999"
        }
      ],
      "rules": [
        {
          "id": "breda-leash",
          "title": "Leash and dog waste",
          "title_nl": "Aanlijnen en hondenpoep",
          "summary": "Dogs must be kept on a leash and dog waste must be picked up everywhere, except in officially designated off-leash areas (for example Rietdijk by the Asterdplas).",
          "summary_nl": "Honden moeten overal aangelijnd zijn en hondenpoep moet worden opgeruimd, behalve in officieel aangewezen losloopgebieden (bijvoorbeeld de Rietdijk bij de Asterdplas).",
          "source": "https://lokaleregelgeving.overheid.nl/CVDR762814",
          "reviewed": "2026-12-06",
          "verified": true
        }
      ],
      "officialMap": "https://experience.arcgis.com/experience/0f0cdd61ebe94e8fb5438438f8254fd4",
      "localTip": {
        "text": "Dogs may only run off-leash in designated areas, for example the Rietdijk by the Asterdplas.",
        "text_nl": "Honden mogen alleen los in aangewezen losloopgebieden, bijvoorbeeld de Rietdijk bij de Asterdplas.",
        "source": "https://lokaleregelgeving.overheid.nl/CVDR762814",
        "reviewed": "2026-12-06"
      }
    },
    {
      "id": "amsterdam",
      "name": "Amsterdam",
      "demo": false,
      "parks": [
        {
          "id": "vondelpark",
          "name": "Vondelpark",
          "map": "mapas/vondelpark-orientativo.webp",
          "address": "Between Stadhouderskade and Amstelveenseweg, Amsterdam",
          "summary": "Amsterdam's best-known city park, with ponds and long lawns.",
          "dogs": "City dog map: off-leash zones in parts of the park. One large area is off-leash from 1 October to 1 April and dog-free from 1 April to 1 October. Some areas are dog-free all year; follow the signs.",
          "verified": true,
          "source": "https://maps.amsterdam.nl/honden/",
          "reviewed": "2026-12-05",
          "summary_nl": "Het bekendste stadspark van Amsterdam, met vijvers en lange grasvelden.",
          "dogs_nl": "Hondenkaart van de gemeente: losloopzones in delen van het park. Eén groot gebied is van 1 oktober tot 1 april losloopgebied en van 1 april tot 1 oktober verboden voor honden. Sommige gebieden zijn het hele jaar hondvrij; volg de borden.",
          "address_nl": "Tussen de Stadhouderskade en de Amstelveenseweg, Amsterdam"
        },
        {
          "id": "rembrandtpark",
          "name": "Rembrandtpark",
          "map": "mapas/rembrandtpark-orientativo.webp",
          "address": "Rembrandtpark, Amsterdam-West",
          "summary": "Large park in Amsterdam-West with lawns, ponds and woodland strips.",
          "dogs": "City dog map: several off-leash areas (not the fenced picnic strip). One zone is on-leash from 1 May to 31 October and off-leash from 1 November to 30 April. One area is dog-free.",
          "verified": true,
          "source": "https://maps.amsterdam.nl/honden/",
          "reviewed": "2026-12-05",
          "summary_nl": "Groot park in Amsterdam-West met grasvelden, vijvers en bosstroken.",
          "dogs_nl": "Hondenkaart van de gemeente: meerdere losloopgebieden (niet de omheinde picknickstrook). Eén zone is van 1 mei tot 31 oktober aanlijngebied en van 1 november tot 30 april losloopgebied. Eén gebied is hondvrij."
        },
        {
          "id": "flevopark",
          "name": "Flevopark",
          "map": "mapas/flevopark-orientativo.webp",
          "address": "Flevopark, Amsterdam-Oost, next to the Nieuwe Diep",
          "summary": "Green park in Amsterdam-Oost with old trees and ponds, next to the Nieuwe Diep lake.",
          "dogs": "City dog map: several off-leash areas; two zones are off-leash only from 1 October to 1 May. Some small areas are dog-free.",
          "verified": true,
          "source": "https://maps.amsterdam.nl/honden/",
          "reviewed": "2026-12-05",
          "summary_nl": "Groen park in Amsterdam-Oost met oude bomen en vijvers, naast het Nieuwe Diep.",
          "dogs_nl": "Hondenkaart van de gemeente: meerdere losloopgebieden; twee zones zijn alleen van 1 oktober tot 1 mei losloopgebied. Enkele kleine gebieden zijn hondvrij.",
          "address_nl": "Flevopark, Amsterdam-Oost, naast het Nieuwe Diep"
        }
      ],
      "vets": [
        {
          "id": "mcd-amsterdam",
          "name": "Medisch Centrum voor Dieren (AniCura MCD)",
          "address": "Isolatorweg 45, 1014 AS Amsterdam",
          "phone": "+31 20 740 0600",
          "web": "https://www.anicura.nl/klinieken/noord-holland/mcd/",
          "hours": "Specialist referral clinic 09:00–18:00, appointments only with a referral from your own vet.",
          "emergency": "Emergency clinic open 24/7: 020 740 0600. During the day, emergencies only with a referral.",
          "verified": true,
          "source": "https://www.anicura.nl/klinieken/noord-holland/mcd/",
          "reviewed": "2026-12-06",
          "hours_nl": "Specialistische verwijskliniek 09:00–18:00, afspraak alleen met verwijzing van je eigen dierenarts.",
          "emergency_nl": "Spoedkliniek 24/7 open: 020 740 0600. Overdag spoed alleen op verwijzing.",
          "sosPhone": "020 740 0600"
        }
      ],
      "rules": [],
      "officialMap": "https://maps.amsterdam.nl/honden/"
    },
    {
      "id": "rotterdam",
      "name": "Rotterdam",
      "demo": false,
      "parks": [
        {
          "id": "kralingse-bos",
          "name": "Kralingse Bos",
          "map": "mapas/kralingse-bos-orientativo.webp",
          "address": "Around the Kralingse Plas lake, Rotterdam",
          "summary": "Rotterdam's largest city park: woods and fields around a lake.",
          "dogs": "Dogs on a leash unless signs say otherwise. Several off-leash zones are marked on the boards at the entrances; some are off-leash only from 1 October to 1 April. No dogs in the herb garden (heemtuin), on playgrounds or on the beach in summer. Pick up dog waste.",
          "verified": true,
          "source": "https://www.rotterdam.nl/kralingse-bos",
          "reviewed": "2026-12-05",
          "summary_nl": "Het grootste stadspark van Rotterdam: bos en velden rond een meer.",
          "dogs_nl": "Honden aangelijnd, tenzij de borden iets anders zeggen. Op de borden bij de ingangen staan meerdere losloopzones; sommige zijn alleen van 1 oktober tot 1 april losloopgebied. Geen honden in de heemtuin, op speelplaatsen of 's zomers op het strand. Ruim hondenpoep op.",
          "address_nl": "Rond de Kralingse Plas, Rotterdam"
        },
        {
          "id": "het-park-rotterdam",
          "name": "Het Park (Euromast)",
          "map": "mapas/het-park-rotterdam-orientativo.webp",
          "address": "Next to the Euromast, between Westzeedijk and Kievitslaan, Rotterdam",
          "summary": "Historic landscape park next to the Euromast and the river.",
          "dogs": "Dogs are allowed, but not everywhere. Off-leash zone on the Westzeedijk side (pick up waste). A dog-free area on the Kievitslaan side. Pick up dog waste everywhere.",
          "verified": true,
          "source": "https://www.rotterdam.nl/het-park",
          "reviewed": "2026-12-05",
          "summary_nl": "Historisch landschapspark naast de Euromast en de rivier.",
          "dogs_nl": "Honden zijn welkom, maar niet overal. Losloopzone aan de kant van de Westzeedijk (poep opruimen). Een hondvrij gebied aan de kant van de Kievitslaan. Ruim overal hondenpoep op.",
          "address_nl": "Naast de Euromast, tussen de Westzeedijk en de Kievitslaan, Rotterdam"
        },
        {
          "id": "zuiderpark-rotterdam",
          "name": "Zuiderpark",
          "map": "mapas/zuiderpark-rotterdam-orientativo.webp",
          "address": "Zuiderpark, Rotterdam-Zuid (around Ahoypad)",
          "summary": "One of the largest city parks in the Netherlands, in Rotterdam-Zuid.",
          "dogs": "City dog map: several off-leash zones (for example along Ahoypad and Valkeniersweg) where waste pick-up is not required, and a dog beach (off-leash, pick up waste). Some areas are dog-free.",
          "verified": true,
          "source": "https://kaartlaag.rotterdam.nl/hondenuitlaatzones",
          "reviewed": "2026-12-05",
          "summary_nl": "Een van de grootste stadsparken van Nederland, in Rotterdam-Zuid.",
          "dogs_nl": "Hondenkaart van de gemeente: meerdere losloopzones (bijvoorbeeld langs het Ahoypad en de Valkeniersweg) waar opruimen niet verplicht is, en een hondenstrand (loslopen, poep opruimen). Sommige gebieden zijn hondvrij.",
          "address_nl": "Zuiderpark, Rotterdam-Zuid (rond het Ahoypad)"
        }
      ],
      "vets": [
        {
          "id": "anicura-rotterdam-kralingen",
          "name": "AniCura Dierenkliniek Rotterdam - Kralingen",
          "address": "Oostzeedijk-beneden 95, 3061 VP Rotterdam",
          "phone": "+31 10 414 5049",
          "web": "https://www.anicura.nl/klinieken/rotterdam/rotterdam-kralingen/",
          "hours": "Mon 08:30–20:00 · Tue–Thu 08:30–17:00 · Fri 08:30–16:30 · by appointment",
          "emergency": "Outside opening hours: 010 420 6666 (AniCura Ommoord-Hillegersberg). From 22:00 to 08:30 calls go to the vet on duty.",
          "verified": true,
          "source": "https://www.anicura.nl/klinieken/rotterdam/rotterdam-kralingen/contact/",
          "reviewed": "2026-12-05",
          "hours_nl": "ma 08:30–20:00 · di–do 08:30–17:00 · vr 08:30–16:30 · op afspraak",
          "emergency_nl": "Buiten openingstijden: 010 420 6666 (AniCura Ommoord-Hillegersberg). Van 22:00 tot 08:30 gaan de gesprekken naar de dienstdoende dierenarts.",
          "sosPhone": "010 420 6666"
        }
      ],
      "rules": [
        {
          "id": "rotterdam-leash",
          "title": "Leash and dog waste",
          "title_nl": "Aanlijnen en hondenpoep",
          "summary": "Everywhere in Rotterdam dogs must be on a leash, except in off-leash zones marked with signs. Pick up dog waste straight away, except in zones with signs saying you don't have to. No dogs on playgrounds or in sandpits. Fines apply. The zones are on the official map.",
          "summary_nl": "Overal in Rotterdam moeten honden aangelijnd zijn, behalve in losloopzones met borden. Ruim hondenpoep meteen op, behalve in zones met borden dat het niet hoeft. Geen honden op speelplaatsen of in zandbakken. Er staan boetes op. De zones staan op de officiële kaart.",
          "verified": true,
          "source": "https://www.rotterdam.nl/honden",
          "reviewed": "2026-12-06"
        }
      ],
      "officialMap": "https://kaartlaag.rotterdam.nl/hondenuitlaatzones",
      "localTip": {
        "text": "No dogs on playgrounds or in sandpits. In some zones signs say you don't have to pick up dog waste. Fines apply.",
        "text_nl": "Geen honden op speelplaatsen of in zandbakken. In sommige zones staat op borden dat je poep niet hoeft op te ruimen. Er staan boetes op.",
        "source": "https://www.rotterdam.nl/honden",
        "reviewed": "2026-12-06"
      }
    },
    {
      "id": "den-haag",
      "name": "Den Haag (The Hague)",
      "demo": false,
      "parks": [
        {
          "id": "zuiderpark-den-haag",
          "name": "Zuiderpark",
          "map": "mapas/zuiderpark-den-haag-orientativo.webp",
          "address": "Zuiderpark, Den Haag (near Marie Heinenweg)",
          "summary": "Large city park in the south of The Hague.",
          "dogs": "City data: off-leash all year between the Doorenbosheuvel and Marie Heinenweg, in the Landengebied (Noord-Europa) and behind restaurant Parkoers. No dogs in the rosarium, the perennial garden, the water playground and sunbathing lawn, the western playground and Ot en Sien.",
          "verified": true,
          "source": "https://data.overheid.nl/dataset/hondengebieden",
          "reviewed": "2026-12-05",
          "summary_nl": "Groot stadspark in het zuiden van Den Haag.",
          "dogs_nl": "Gegevens van de gemeente: het hele jaar losloopgebied tussen de Doorenbosheuvel en de Marie Heinenweg, in het Landengebied (Noord-Europa) en achter restaurant Parkoers. Geen honden in het rosarium, de vasteplantentuin, de waterspeeltuin en ligweide, de westelijke speeltuin en Ot en Sien.",
          "address_nl": "Zuiderpark, Den Haag (bij de Marie Heinenweg)",
          "gmaps": "https://maps.app.goo.gl/idCMTJKKktWijv4u7"
        },
        {
          "id": "scheveningse-bosjes",
          "name": "Scheveningse Bosjes",
          "map": "mapas/scheveningse-bosjes-orientativo.webp",
          "address": "Between Koninginnegracht, Prof. B.M. Teldersweg and Scheveningseweg, Den Haag",
          "summary": "Woodland park between the city centre and Scheveningen.",
          "dogs": "City data: several off-leash zones all year, for example between Koninginnegracht and Aletta Jacobsweg, between Hogeweg and Prof. B.M. Teldersweg, at the Belvedère and between Duinweg and the Waterpartij. One area on the Teldersweg side is dog-free.",
          "verified": true,
          "source": "https://data.overheid.nl/dataset/hondengebieden",
          "reviewed": "2026-12-05",
          "summary_nl": "Bospark tussen het centrum en Scheveningen.",
          "dogs_nl": "Gegevens van de gemeente: meerdere losloopzones het hele jaar, bijvoorbeeld tussen de Koninginnegracht en de Aletta Jacobsweg, tussen de Hogeweg en de Prof. B.M. Teldersweg, bij de Belvedère en tussen de Duinweg en de Waterpartij. Eén gebied aan de kant van de Teldersweg is hondvrij.",
          "address_nl": "Tussen de Koninginnegracht, de Prof. B.M. Teldersweg en de Scheveningseweg, Den Haag",
          "gmaps": "https://maps.app.goo.gl/XKsoLyvHPuuvLd1CA"
        },
        {
          "id": "madestein",
          "name": "Stadspark Madestein",
          "map": "mapas/madestein-orientativo.webp",
          "address": "Madesteinweg, Den Haag (Loosduinen)",
          "summary": "Recreation park with woods, fields and water on the edge of Loosduinen.",
          "dogs": "City data: off-leash all year along Madesteinweg (between Madepolderweg and the sports fields), on the Lozerlaan side and along Madepolderweg. No dogs in the bird reserve De Witte Vlek, the butterfly garden near Kraayensteinpad and the day camping by the water.",
          "verified": true,
          "source": "https://data.overheid.nl/dataset/hondengebieden",
          "reviewed": "2026-12-05",
          "summary_nl": "Recreatiepark met bos, velden en water aan de rand van Loosduinen.",
          "dogs_nl": "Gegevens van de gemeente: het hele jaar losloopgebied langs de Madesteinweg (tussen de Madepolderweg en de sportvelden), aan de kant van de Lozerlaan en langs de Madepolderweg. Geen honden in vogelreservaat De Witte Vlek, de vlindertuin bij het Kraayensteinpad en de dagcamping aan het water."
        }
      ],
      "vets": [
        {
          "id": "anicura-haaglanden",
          "name": "AniCura Haaglanden (emergency clinic)",
          "address": "Frijdastraat 20a, 2288 EZ Rijswijk",
          "phone": "+31 85 483 1300",
          "web": "https://www.anicura.nl/klinieken/zuid-holland/haaglanden/",
          "hours": "Emergency clinic open 24/7 (call first) · Referral clinic Mon–Fri 08:00–17:00, by referral only",
          "emergency": "24/7 emergencies: 085 483 1300. Call before you go.",
          "verified": true,
          "source": "https://www.anicura.nl/klinieken/zuid-holland/haaglanden/contact/",
          "reviewed": "2026-12-05",
          "hours_nl": "Spoedkliniek 24/7 open (eerst bellen) · Verwijskliniek ma–vr 08:00–17:00, alleen op verwijzing",
          "emergency_nl": "Spoed 24/7: 085 483 1300. Bel voordat je gaat.",
          "sosPhone": "085 483 1300"
        }
      ],
      "rules": [
        {
          "title": "Leash and dog waste",
          "summary": "Dogs on a leash in almost the whole city, except in marked off-leash areas. Pick up dog waste everywhere, also in off-leash areas and on the beach. No dogs on playgrounds and sunbathing lawns.",
          "source": "https://www.denhaag.nl/en/nature-and-environment/rules-for-walking-dogs-and-cleaning-up-dog-poop/",
          "reviewed": "2026-12-05",
          "summary_nl": "Honden aangelijnd in bijna de hele stad, behalve in aangegeven losloopgebieden. Ruim overal hondenpoep op, ook in losloopgebieden en op het strand. Geen honden op speelplaatsen en ligweiden.",
          "title_nl": "Aanlijnen en hondenpoep"
        }
      ],
      "officialMap": "https://experience.arcgis.com/experience/f46891b3d56a48968854395e1f16a85a",
      "localTip": {
        "text": "Pick up dog waste also in off-leash areas and on the beach. No dogs on playgrounds or sunbathing lawns.",
        "text_nl": "Ruim poep ook op in losloopgebieden en op het strand. Geen honden op speelplaatsen en ligweiden.",
        "source": "https://www.denhaag.nl/en/nature-and-environment/rules-for-walking-dogs-and-cleaning-up-dog-poop/",
        "reviewed": "2026-12-05"
      }
    },
    {
      "id": "utrecht",
      "name": "Utrecht",
      "demo": false,
      "parks": [
        {
          "id": "maximapark",
          "name": "Máximapark",
          "map": "mapas/maximapark-orientativo.webp",
          "address": "Máximapark, Leidsche Rijn / Vleuten-De Meern, Utrecht",
          "summary": "Large new city park between Leidsche Rijn and Vleuten-De Meern.",
          "dogs": "City rule: dogs must be on a leash in the park. Off-leash only on the signed dog play meadows (hondenspeelweiden).",
          "verified": true,
          "source": "https://www.utrecht.nl/hondenuitlaten/",
          "reviewed": "2026-12-05",
          "summary_nl": "Groot nieuw stadspark tussen Leidsche Rijn en Vleuten-De Meern.",
          "dogs_nl": "Regel van de gemeente: honden moeten in het park aangelijnd zijn. Loslopen alleen op de aangegeven hondenspeelweiden.",
          "gmaps": "https://maps.app.goo.gl/K1mWYcURdEM5EMSa8"
        },
        {
          "id": "amelisweerd",
          "name": "Amelisweerd",
          "map": "mapas/amelisweerd-orientativo.webp",
          "address": "Amelisweerd estate, east of Utrecht, along the Kromme Rijn",
          "summary": "Historic estate with old woodland along the Kromme Rijn river.",
          "dogs": "City rule: dogs must be on a leash in this nature area, because badgers, foxes, squirrels and hares live there.",
          "verified": true,
          "source": "https://www.utrecht.nl/hondenuitlaten/",
          "reviewed": "2026-12-05",
          "summary_nl": "Historisch landgoed met oud bos langs de Kromme Rijn.",
          "dogs_nl": "Regel van de gemeente: honden moeten in dit natuurgebied aangelijnd zijn, omdat er dassen, vossen, eekhoorns en hazen leven.",
          "address_nl": "Landgoed Amelisweerd, ten oosten van Utrecht, langs de Kromme Rijn",
          "gmaps": "https://maps.app.goo.gl/GqoPvixYJ43WPkkd7"
        },
        {
          "id": "griftpark",
          "name": "Griftpark",
          "map": "mapas/griftpark-orientativo.webp",
          "address": "Van Swindenstraat 129, Utrecht",
          "summary": "City park in Utrecht-Noordoost.",
          "dogs": "Dogs on a leash in the park (Utrecht rule for parks). Off-leash only on the signed dog play meadow (hondenspeelweide) on the north-west side, by Stieltjesstraat, if your dog listens well. No dogs on playgrounds or in sandpits. Pick up dog waste, except in signed dog toilets.",
          "verified": true,
          "source": "https://www.utrecht.nl/wonen-en-leven/parken-en-groen/dieren/huisdieren/honden-uitlaten",
          "reviewed": "2026-12-06",
          "summary_nl": "Stadspark in Utrecht-Noordoost.",
          "dogs_nl": "Honden aangelijnd in het park (regel van Utrecht voor parken). Loslopen alleen op de aangegeven hondenspeelweide aan de noordwestkant, bij de Stieltjesstraat, als je hond goed luistert. Geen honden op speelplaatsen of in zandbakken. Ruim hondenpoep op, behalve in aangegeven hondentoiletten."
        }
      ],
      "vets": [
        {
          "id": "ukg-utrecht",
          "name": "Universiteitskliniek voor Gezelschapsdieren (UKG)",
          "address": "Yalelaan 108, 3584 CM Utrecht",
          "phone": "+31 30 253 9411",
          "web": "https://www.uu.nl/organisatie/faculteit-diergeneeskunde/contact-0",
          "hours": "Mon–Fri 08:00–18:00 · Sat–Sun closed",
          "emergency": "24/7 emergency service for dogs and cats through your own vet (your vet calls the clinic). Exotic pets: call 030 253 9411.",
          "verified": true,
          "source": "https://diergeneeskunde.nl/wp-content/uploads/2026/03/Patienteninformatiefolder-UKG-2026.pdf",
          "reviewed": "2026-12-05",
          "hours_nl": "ma–vr 08:00–18:00 · za–zo gesloten",
          "emergency_nl": "24/7 spoeddienst voor honden en katten via je eigen dierenarts (je dierenarts belt de kliniek). Exotische dieren: bel 030 253 9411."
        }
      ],
      "rules": [
        {
          "title": "Leash rule",
          "summary": "Dogs on a leash in built-up areas and in municipal parks and recreation areas. Off-leash only on signed dog play meadows or off-leash areas. No dogs on playgrounds, in sandpits, on play lawns, in cemeteries or in Julianapark. Pick up dog waste.",
          "source": "https://www.utrecht.nl/hondenuitlaten/",
          "reviewed": "2026-12-05",
          "summary_nl": "Honden aangelijnd in de bebouwde kom en in gemeentelijke parken en recreatiegebieden. Loslopen alleen op aangegeven hondenspeelweiden of losloopgebieden. Geen honden op speelplaatsen, in zandbakken, op speelweiden, op begraafplaatsen of in het Julianapark. Ruim hondenpoep op.",
          "title_nl": "Aanlijnplicht"
        }
      ],
      "officialMap": "https://gu-geo.maps.arcgis.com/apps/instant/sidebar/index.html?appid=b596ed8e5efb49ceaf0dda5559f0a082",
      "localTip": {
        "text": "Also on a leash in municipal parks. No dogs on playgrounds, in sandpits, on play lawns, in cemeteries or in Julianapark.",
        "text_nl": "Ook in gemeentelijke parken aanlijnen. Geen honden op speelplaatsen, in zandbakken, op speelweiden, op begraafplaatsen of in het Julianapark.",
        "source": "https://www.utrecht.nl/hondenuitlaten/",
        "reviewed": "2026-12-05"
      }
    },
    {
      "id": "eindhoven",
      "name": "Eindhoven",
      "demo": false,
      "parks": [
        {
          "id": "park-meerland",
          "name": "Park Meerland",
          "map": "mapas/park-meerland-orientativo.webp",
          "address": "Park Meerland, Meerhoven (Meerrijk), Eindhoven",
          "summary": "Park around a lake in the Meerhoven district.",
          "dogs": "City open data lists several off-leash fields (hondenlosloopterreinen) in the park. Follow the signs on site.",
          "verified": true,
          "source": "https://data.overheid.nl/dataset/22470-hondenlosloopterreinen",
          "reviewed": "2026-12-05",
          "summary_nl": "Park rond een meer in de wijk Meerhoven.",
          "dogs_nl": "Volgens open data van de gemeente zijn er meerdere hondenlosloopterreinen in het park. Volg de borden ter plaatse.",
          "gmaps": "https://maps.app.goo.gl/F1xZ8HcGtwKT2uj16"
        },
        {
          "id": "henri-dunantpark",
          "name": "Henri Dunantpark",
          "map": "mapas/henri-dunantpark-orientativo.webp",
          "address": "Henri Dunantpark, Woensel (Tempel), Eindhoven",
          "summary": "Neighbourhood park in Woensel.",
          "dogs": "City open data lists an off-leash field (about 3,400 m²) in the park. Follow the signs on site.",
          "verified": true,
          "source": "https://data.overheid.nl/dataset/22470-hondenlosloopterreinen",
          "reviewed": "2026-12-05",
          "summary_nl": "Buurtpark in Woensel.",
          "dogs_nl": "Volgens open data van de gemeente is er een hondenlosloopterrein (ongeveer 3.400 m²) in het park. Volg de borden ter plaatse.",
          "gmaps": "https://maps.app.goo.gl/UPjU5p3T8YomYPBp8"
        },
        {
          "id": "philips-van-lenneppark",
          "name": "Park Philips van Lennep",
          "map": "mapas/philips-van-lenneppark-orientativo.webp",
          "address": "Philips van Lenneppark, Strijp (Lievendaal), Eindhoven",
          "summary": "Park in the Strijp district.",
          "dogs": "City open data lists two off-leash fields (about 2,800 m² and 400 m²) in the park. Follow the signs on site.",
          "verified": true,
          "source": "https://data.overheid.nl/dataset/22470-hondenlosloopterreinen",
          "reviewed": "2026-12-05",
          "summary_nl": "Park in de wijk Strijp.",
          "dogs_nl": "Volgens open data van de gemeente zijn er twee hondenlosloopterreinen (ongeveer 2.800 m² en 400 m²) in het park. Volg de borden ter plaatse."
        }
      ],
      "vets": [
        {
          "id": "dierenziekenhuis-eindhoven",
          "name": "Dierenziekenhuis Eindhoven",
          "address": "Marconilaan 26, 5621 AA Eindhoven",
          "phone": "+31 40 304 0054",
          "web": "https://www.dierenziekenhuiseindhoven.nl",
          "hours": "Mon–Fri 08:30–19:30 · weekend hours vary, check the website",
          "emergency": "Outside opening hours (clients): Kring Dierenartsen 0900 445 5555. Not a client: call your own vet first.",
          "verified": true,
          "source": "https://www.dierenziekenhuiseindhoven.nl/?p=18676",
          "reviewed": "2026-12-05",
          "hours_nl": "ma–vr 08:30–19:30 · weekendtijden wisselen, kijk op de website",
          "emergency_nl": "Buiten openingstijden (klanten): Kring Dierenartsen 0900 445 5555. Geen klant: bel eerst je eigen dierenarts.",
          "sosPhone": "0900 445 5555"
        }
      ],
      "rules": [],
      "officialMap": "https://data.eindhoven.nl/explore/dataset/hondenlosloopterreinen/map/"
    },
    {
      "id": "demo-city",
      "name": "Demo City (sample)",
      "demo": true,
      "parks": [
        {
          "id": "demo-park",
          "name": "DEMO Park",
          "address": "DEMO address",
          "summary": "Sample entry for testing only.",
          "dogs": "Sample",
          "verified": false,
          "source": "",
          "reviewed": ""
        }
      ],
      "vets": [
        {
          "id": "demo-vet",
          "name": "DEMO Vet",
          "address": "DEMO",
          "phone": "",
          "web": "",
          "hours": "DEMO",
          "emergency": "DEMO",
          "verified": false,
          "source": "",
          "reviewed": ""
        }
      ],
      "rules": []
    }
  ],
  "tips": [
    {
      "title": "Chip and register your dog",
      "title_nl": "Chip en registreer je hond",
      "text": "Every dog in the Netherlands must be chipped and registered. A new owner registers the dog within 2 weeks. Report a move, a lost dog or a death to the portal where your dog is registered.",
      "text_nl": "Elke hond in Nederland moet gechipt en geregistreerd zijn. Een nieuwe eigenaar registreert de hond binnen 2 weken. Geef een verhuizing, vermissing of overlijden door bij het portaal waar je hond geregistreerd is.",
      "source": "https://www.rvo.nl/onderwerpen/identificatie-en-registratie-honden/houders-van-honden"
    },
    {
      "title": "Fireworks on New Year's Eve",
      "title_nl": "Vuurwerk met oud en nieuw",
      "text": "Dogs: walk them before 22:00 or after 02:00, in a place without fireworks, with a well-fitting harness and an up-to-date chip registration. Cats: bring them in early and close the cat flap. For both: close the curtains, play the radio softly and leave doors open so they can hide. Do not give calming pills without asking your vet.",
      "text_nl": "Honden: laat ze uit voor 22:00 of na 02:00, op een plek zonder vuurwerk, met een goed passend tuig en een actuele chipregistratie. Katten: haal ze op tijd binnen en doe het kattenluik dicht. Voor allebei: gordijnen dicht, zachtjes de radio aan en deuren open zodat ze zich kunnen verstoppen. Geef geen kalmeringspillen zonder je dierenarts te vragen.",
      "source": "https://www.nhnieuws.nl/nieuws/344286/tips-voor-huisdieren-tijdens-oudejaarsavond-kattenluik-dicht-radio-aan-en-geen-pilletjes"
    },
    {
      "title": "In an emergency, call first",
      "title_nl": "Bij spoed: eerst bellen",
      "text": "Call your own vet first, also at night: outside opening hours most clinics put you through to the vet on duty. Phone numbers in this app can be tapped to call.",
      "text_nl": "Bel eerst je eigen dierenarts, ook 's nachts: buiten openingstijden verbinden de meeste klinieken je door met de dienstdoende dierenarts. Telefoonnummers in deze app kun je aantikken om te bellen.",
      "source": ""
    }
  ],
  "sos": {
    "redEenDier": {
      "phone": "144",
      "source": "https://www.rijksoverheid.nl/onderwerpen/dierenwelzijn/regels-dierenmishandeling"
    },
    "lost": {
      "sources": [
        "https://www.rvo.nl/onderwerpen/identificatie-en-registratie-honden/houders-van-honden",
        "https://www.amivedi.nl/"
      ]
    },
    "reviewed": "2026-12-06"
  }
};
