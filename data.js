/* Patunela Pet Explorer: directory data.
   Entries with "verified": false are shown with a "Not yet verified" badge.
   Cities with "demo": true are hidden from visitors unless the page is opened with ?demo=1. */
window.PE_DATA = {
  "version": "2026-12-22-5",
  "updated": "2026-12-22",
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
          "mapH": 589,
          "address": "Access from Bredaseweg and Zwartvenseweg, Tilburg",
          "summary": "Large park with woodland and open fields.",
          "dogs": "The city's official map shows several off-leash zones in the north part of the park (woods and a meadow, towards Zwartvenseweg). Elsewhere dogs on a leash. Pick up dog waste.",
          "verified": true,
          "source": "https://tilburg.maps.arcgis.com/apps/instant/basic/index.html?appid=786eb69156474bb19dc6443136a75a21",
          "reviewed": "2026-12-06",
          "summary_nl": "Groot park met bos en open velden.",
          "dogs_nl": "Op de officiële kaart van de gemeente staan meerdere losloopzones in het noordelijke deel van het park (bos en een grasveld, richting de Zwartvenseweg). Elders honden aangelijnd. Ruim hondenpoep op.",
          "address_nl": "Ingang via de Bredaseweg en de Zwartvenseweg, Tilburg",
          "lat": 51.5635,
          "lng": 5.0325,
          "leash": "off"
        },
        {
          "id": "spoorpark",
          "name": "Spoorpark",
          "map": "mapas/spoorpark-orientativo.webp",
          "mapH": 603,
          "address": "Spoorpark, 5038 LS Tilburg",
          "summary": "City park.",
          "dogs": "Inside the built-up area, so dogs on a leash and waste picked up. The city's official map shows no off-leash zone in the park; the nearest is just north, near Pieter Postplein. Local news has reported a dog ban in the park: check the signs at the entrance.",
          "verified": true,
          "source": "https://tilburg.maps.arcgis.com/apps/instant/basic/index.html?appid=786eb69156474bb19dc6443136a75a21",
          "reviewed": "2026-12-06",
          "summary_nl": "Stadspark.",
          "dogs_nl": "Binnen de bebouwde kom, dus honden aangelijnd en poep opruimen. Op de officiële kaart van de gemeente staat geen losloopzone in het park; de dichtstbijzijnde ligt net ten noorden, bij het Pieter Postplein. Lokaal nieuws meldde een hondenverbod in het park: let op de borden bij de ingang.",
          "lat": 51.562,
          "lng": 5.0688,
          "leash": "on"
        },
        {
          "id": "het-wandelbos",
          "name": "Het Wandelbos (Stadsbos 013)",
          "map": "mapas/wandelbos-orientativo.webp",
          "mapH": 589,
          "address": "Stadsbos 013, Tilburg",
          "summary": "Forest park inside the Tilburg built-up area.",
          "dogs": "Dogs on a leash: the city's official map shows no off-leash zone in Het Wandelbos. Pick up dog waste. Reported: no dogs in the fenced playground.",
          "verified": true,
          "source": "https://tilburg.maps.arcgis.com/apps/instant/basic/index.html?appid=786eb69156474bb19dc6443136a75a21",
          "reviewed": "2026-12-06",
          "summary_nl": "Bospark binnen de bebouwde kom van Tilburg.",
          "dogs_nl": "Honden aangelijnd: op de officiële kaart van de gemeente staat geen losloopzone in Het Wandelbos. Ruim hondenpoep op. Gemeld: geen honden in de omheinde speeltuin.",
          "lat": 51.5702,
          "lng": 5.0378,
          "leash": "on"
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
          "reviewed": "2026-12-19",
          "hours_nl": "ma–do 08:30–19:00 · vr 08:30–18:00 · za 09:30–12:30 · zo gesloten (telefonisch ma–vr tot 18:00)",
          "emergency_nl": "Spoed 24/7: 013 540 0215.",
          "sosPhone": "013 540 0215",
          "lat": 51.5874,
          "lng": 5.133,
          "open": {
            "mo": [
              [
                "08:30",
                "19:00"
              ]
            ],
            "tu": [
              [
                "08:30",
                "19:00"
              ]
            ],
            "we": [
              [
                "08:30",
                "19:00"
              ]
            ],
            "th": [
              [
                "08:30",
                "19:00"
              ]
            ],
            "fr": [
              [
                "08:30",
                "18:00"
              ]
            ],
            "sa": [
              [
                "09:30",
                "12:30"
              ]
            ],
            "su": [],
            "closed": [
              "12-25",
              "12-26",
              "01-01",
              "04-27"
            ]
          }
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
          "name_nl": "Mastbos (noordelijk deel)",
          "map": "mapas/mastbos-orientativo.webp",
          "mapH": 603,
          "address": "Between Duivelsbruglaan, Bouvignedreef and Huisdreef, Breda",
          "summary": "Large historic forest with a castle next to it.",
          "dogs": "Off-leash area in the north part, between Duivelsbruglaan, Bouvignedreef and Huisdreef (about 82 ha, not fenced), with the Snuffelroute (4 km) and a dog pond. Your dog must come when called. Keep it on a leash at car parks and road crossings, and everywhere south of Bouvignedreef.",
          "verified": true,
          "source": "https://www.breda.nl/honden-uitlaten",
          "reviewed": "2026-12-06",
          "summary_nl": "Groot historisch bos met een kasteel ernaast.",
          "dogs_nl": "Losloopgebied in het noordelijke deel, tussen de Duivelsbruglaan, de Bouvignedreef en de Huisdreef (ongeveer 82 ha, niet omheind), met de Snuffelroute (4 km) en een hondenvijver. Je hond moet onder appel staan. Houd hem aangelijnd bij parkeerplaatsen en oversteken, en overal ten zuiden van de Bouvignedreef.",
          "address_nl": "Tussen de Duivelsbruglaan, de Bouvignedreef en de Huisdreef, Breda",
          "gmaps": "https://www.google.com/maps/search/?api=1&query=Snuffelroute+Mastbos+Breda",
          "lat": 51.5599,
          "lng": 4.7705,
          "leash": "off",
          "fenced": false
        },
        {
          "id": "valkenberg",
          "name": "Stadspark Valkenberg",
          "map": "mapas/valkenberg-orientativo.webp",
          "mapH": 603,
          "address": "Near Breda station, Willemstraat and Kennedylaan, Breda",
          "summary": "Central city park with a large pond and the Valkenberg castle.",
          "dogs": "Dogs are welcome but must be on a leash (Breda's rule inside the built-up area). Pick up dog waste. No dogs in the playground. There are ducks and swans by the water: keep your dog close.",
          "verified": true,
          "source": "https://www.breda.nl/honden-uitlaten",
          "reviewed": "2026-12-06",
          "summary_nl": "Centraal stadspark met een grote vijver en het kasteel Valkenberg.",
          "dogs_nl": "Honden zijn welkom maar moeten aangelijnd zijn (regel van Breda binnen de bebouwde kom). Ruim hondenpoep op. Geen honden in de speeltuin. Bij het water zitten eenden en zwanen: houd je hond dichtbij.",
          "address_nl": "Bij station Breda, Willemstraat en Kennedylaan, Breda",
          "gmaps": "https://maps.app.goo.gl/AydGDKZorgM4sTWe7",
          "lat": 51.5914,
          "lng": 4.7789,
          "leash": "on"
        },
        {
          "id": "asterdplas",
          "name": "Asterdplas (Rietdijk fenced area)",
          "name_nl": "Asterdplas (omheind gebied Rietdijk)",
          "map": "mapas/asterdplas-orientativo.webp",
          "mapH": 603,
          "address": "Rietdijk and Kesterenlaan, Breda",
          "summary": "Park around the Asterdplas lake.",
          "dogs": "Official off-leash area (about 1,700 m²) at Rietdijk, by the car park near the lake. Here dogs may run off-leash and picking up waste is not required. Reported: no dogs on the Dagstrand beach.",
          "verified": true,
          "source": "https://lokaleregelgeving.overheid.nl/CVDR762814",
          "reviewed": "2026-12-06",
          "summary_nl": "Park rond de Asterdplas.",
          "dogs_nl": "Officiële hondenlosloopplaats (ongeveer 1.700 m²) aan de Rietdijk, bij het parkeerterrein bij het meer. Hier mogen honden loslopen en is opruimen niet verplicht. Gemeld: geen honden op het Dagstrand.",
          "address_nl": "Rietdijk en Kesterenlaan, Breda",
          "lat": 51.6285,
          "lng": 4.7446,
          "leash": "off",
          "fenced": true
        }
      ],
      "vets": [
        {
          "id": "anicura-breda",
          "name": "AniCura Dierenziekenhuis Breda",
          "address": "Asselbergsstraat 10, 4815 AA Breda",
          "phone": "+31 76 572 2999",
          "hours": "Mon–Fri 08:00–20:30 (break 13:00–13:30) · Sat 08:00–12:00 · Sun closed · by appointment",
          "hours_nl": "ma–vr 08:00–20:30 (pauze 13:00–13:30) · za 08:00–12:00 · zo gesloten · op afspraak",
          "emergency": "24/7 emergency line: 076 572 2999 (you are put through to the vet on duty).",
          "emergency_nl": "Spoedlijn 24/7: 076 572 2999 (je wordt doorverbonden met de dienstdoende dierenarts).",
          "verified": true,
          "source": "https://www.anicura.nl/klinieken/breda/dierenziekenhuisbreda/contact/",
          "reviewed": "2026-12-19",
          "sosPhone": "076 572 2999",
          "lat": 51.6011,
          "lng": 4.7726,
          "open": {
            "mo": [
              [
                "08:00",
                "13:00"
              ],
              [
                "13:30",
                "20:30"
              ]
            ],
            "tu": [
              [
                "08:00",
                "13:00"
              ],
              [
                "13:30",
                "20:30"
              ]
            ],
            "we": [
              [
                "08:00",
                "13:00"
              ],
              [
                "13:30",
                "20:30"
              ]
            ],
            "th": [
              [
                "08:00",
                "13:00"
              ],
              [
                "13:30",
                "20:30"
              ]
            ],
            "fr": [
              [
                "08:00",
                "13:00"
              ],
              [
                "13:30",
                "20:30"
              ]
            ],
            "sa": [
              [
                "08:00",
                "12:00"
              ]
            ],
            "su": [],
            "closed": [
              "12-25",
              "12-26",
              "01-01",
              "04-27"
            ]
          }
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
          "mapH": 725,
          "address": "Between Stadhouderskade and Amstelveenseweg, Amsterdam",
          "summary": "Amsterdam's best-known city park, with ponds and long lawns.",
          "dogs": "City dog map: off-leash zones in parts of the park. One large area is off-leash from 1 October to 1 April and dog-free from 1 April to 1 October. Some areas are dog-free all year; follow the signs.",
          "verified": true,
          "source": "https://maps.amsterdam.nl/honden/",
          "reviewed": "2026-12-05",
          "summary_nl": "Het bekendste stadspark van Amsterdam, met vijvers en lange grasvelden.",
          "dogs_nl": "Hondenkaart van de gemeente: losloopzones in delen van het park. Eén groot gebied is van 1 oktober tot 1 april losloopgebied en van 1 april tot 1 oktober verboden voor honden. Sommige gebieden zijn het hele jaar hondvrij; volg de borden.",
          "address_nl": "Tussen de Stadhouderskade en de Amstelveenseweg, Amsterdam",
          "lat": 52.3594,
          "lng": 4.8706,
          "leash": "off"
        },
        {
          "id": "rembrandtpark",
          "name": "Rembrandtpark",
          "map": "mapas/rembrandtpark-orientativo.webp",
          "mapH": 725,
          "address": "Rembrandtpark, Amsterdam-West",
          "summary": "Large park in Amsterdam-West with lawns, ponds and woodland strips.",
          "dogs": "City dog map: several off-leash areas (not the fenced picnic strip). One zone is on-leash from 1 May to 31 October and off-leash from 1 November to 30 April. One area is dog-free.",
          "verified": true,
          "source": "https://maps.amsterdam.nl/honden/",
          "reviewed": "2026-12-05",
          "summary_nl": "Groot park in Amsterdam-West met grasvelden, vijvers en bosstroken.",
          "dogs_nl": "Hondenkaart van de gemeente: meerdere losloopgebieden (niet de omheinde picknickstrook). Eén zone is van 1 mei tot 31 oktober aanlijngebied en van 1 november tot 30 april losloopgebied. Eén gebied is hondvrij.",
          "lat": 52.3632,
          "lng": 4.8476,
          "leash": "off"
        },
        {
          "id": "flevopark",
          "name": "Flevopark",
          "map": "mapas/flevopark-orientativo.webp",
          "mapH": 725,
          "address": "Flevopark, Amsterdam-Oost, next to the Nieuwe Diep",
          "summary": "Green park in Amsterdam-Oost with old trees and ponds, next to the Nieuwe Diep lake.",
          "dogs": "City dog map: several off-leash areas; two zones are off-leash only from 1 October to 1 May. Some small areas are dog-free.",
          "verified": true,
          "source": "https://maps.amsterdam.nl/honden/",
          "reviewed": "2026-12-05",
          "summary_nl": "Groen park in Amsterdam-Oost met oude bomen en vijvers, naast het Nieuwe Diep.",
          "dogs_nl": "Hondenkaart van de gemeente: meerdere losloopgebieden; twee zones zijn alleen van 1 oktober tot 1 mei losloopgebied. Enkele kleine gebieden zijn hondvrij.",
          "address_nl": "Flevopark, Amsterdam-Oost, naast het Nieuwe Diep",
          "lat": 52.3616,
          "lng": 4.9501,
          "leash": "off"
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
          "sosPhone": "020 740 0600",
          "lat": 52.3941,
          "lng": 4.8501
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
          "mapH": 725,
          "address": "Around the Kralingse Plas lake, Rotterdam",
          "summary": "Rotterdam's largest city park: woods and fields around a lake.",
          "dogs": "Dogs on a leash unless signs say otherwise. Several off-leash zones are marked on the boards at the entrances; some are off-leash only from 1 October to 1 April. No dogs in the herb garden (heemtuin), on playgrounds or on the beach in summer. Pick up dog waste.",
          "verified": true,
          "source": "https://www.rotterdam.nl/kralingse-bos",
          "reviewed": "2026-12-05",
          "summary_nl": "Het grootste stadspark van Rotterdam: bos en velden rond een meer.",
          "dogs_nl": "Honden aangelijnd, tenzij de borden iets anders zeggen. Op de borden bij de ingangen staan meerdere losloopzones; sommige zijn alleen van 1 oktober tot 1 april losloopgebied. Geen honden in de heemtuin, op speelplaatsen of 's zomers op het strand. Ruim hondenpoep op.",
          "address_nl": "Rond de Kralingse Plas, Rotterdam",
          "lat": 51.9369,
          "lng": 4.5206,
          "leash": "off"
        },
        {
          "id": "het-park-rotterdam",
          "name": "Het Park (Euromast)",
          "map": "mapas/het-park-rotterdam-orientativo.webp",
          "mapH": 725,
          "address": "Next to the Euromast, between Westzeedijk and Kievitslaan, Rotterdam",
          "summary": "Historic landscape park next to the Euromast and the river.",
          "dogs": "Dogs are allowed, but not everywhere. Off-leash zone on the Westzeedijk side (pick up waste). A dog-free area on the Kievitslaan side. Pick up dog waste everywhere.",
          "verified": true,
          "source": "https://www.rotterdam.nl/het-park",
          "reviewed": "2026-12-05",
          "summary_nl": "Historisch landschapspark naast de Euromast en de rivier.",
          "dogs_nl": "Honden zijn welkom, maar niet overal. Losloopzone aan de kant van de Westzeedijk (poep opruimen). Een hondvrij gebied aan de kant van de Kievitslaan. Ruim overal hondenpoep op.",
          "address_nl": "Naast de Euromast, tussen de Westzeedijk en de Kievitslaan, Rotterdam",
          "lat": 51.906,
          "lng": 4.4675,
          "leash": "off"
        },
        {
          "id": "zuiderpark-rotterdam",
          "name": "Zuiderpark",
          "map": "mapas/zuiderpark-rotterdam-orientativo.webp",
          "mapH": 725,
          "address": "Zuiderpark, Rotterdam-Zuid (around Ahoypad)",
          "summary": "One of the largest city parks in the Netherlands, in Rotterdam-Zuid.",
          "dogs": "City dog map: several off-leash zones (for example along Ahoypad and Valkeniersweg) where waste pick-up is not required, and a dog beach (off-leash, pick up waste). Some areas are dog-free.",
          "verified": true,
          "source": "https://kaartlaag.rotterdam.nl/hondenuitlaatzones",
          "reviewed": "2026-12-05",
          "summary_nl": "Een van de grootste stadsparken van Nederland, in Rotterdam-Zuid.",
          "dogs_nl": "Hondenkaart van de gemeente: meerdere losloopzones (bijvoorbeeld langs het Ahoypad en de Valkeniersweg) waar opruimen niet verplicht is, en een hondenstrand (loslopen, poep opruimen). Sommige gebieden zijn hondvrij.",
          "address_nl": "Zuiderpark, Rotterdam-Zuid (rond het Ahoypad)",
          "lat": 51.8785,
          "lng": 4.4918,
          "leash": "off"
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
          "reviewed": "2026-12-19",
          "hours_nl": "ma 08:30–20:00 · di–do 08:30–17:00 · vr 08:30–16:30 · op afspraak",
          "emergency_nl": "Buiten openingstijden: 010 420 6666 (AniCura Ommoord-Hillegersberg). Van 22:00 tot 08:30 gaan de gesprekken naar de dienstdoende dierenarts.",
          "sosPhone": "010 420 6666",
          "lat": 51.9214,
          "lng": 4.5085,
          "open": {
            "mo": [
              [
                "08:30",
                "20:00"
              ]
            ],
            "tu": [
              [
                "08:30",
                "17:00"
              ]
            ],
            "we": [
              [
                "08:30",
                "17:00"
              ]
            ],
            "th": [
              [
                "08:30",
                "17:00"
              ]
            ],
            "fr": [
              [
                "08:30",
                "16:30"
              ]
            ],
            "sa": [],
            "su": [],
            "special": {
              "2026-12-25": [],
              "2026-12-26": [],
              "2027-01-01": []
            }
          },
          "sosName": "AniCura Ommoord-Hillegersberg, outside opening hours",
          "sosName_nl": "AniCura Ommoord-Hillegersberg, buiten openingstijden"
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
          "mapH": 725,
          "address": "Zuiderpark, Den Haag (near Marie Heinenweg)",
          "summary": "Large city park in the south of The Hague.",
          "dogs": "City data: off-leash all year between the Doorenbosheuvel and Marie Heinenweg, in the Landengebied (Noord-Europa) and behind restaurant Parkoers. No dogs in the rosarium, the perennial garden, the water playground and sunbathing lawn, the western playground and Ot en Sien.",
          "verified": true,
          "source": "https://data.overheid.nl/dataset/hondengebieden",
          "reviewed": "2026-12-05",
          "summary_nl": "Groot stadspark in het zuiden van Den Haag.",
          "dogs_nl": "Gegevens van de gemeente: het hele jaar losloopgebied tussen de Doorenbosheuvel en de Marie Heinenweg, in het Landengebied (Noord-Europa) en achter restaurant Parkoers. Geen honden in het rosarium, de vasteplantentuin, de waterspeeltuin en ligweide, de westelijke speeltuin en Ot en Sien.",
          "address_nl": "Zuiderpark, Den Haag (bij de Marie Heinenweg)",
          "gmaps": "https://maps.app.goo.gl/idCMTJKKktWijv4u7",
          "lat": 52.0561,
          "lng": 4.2855,
          "leash": "off"
        },
        {
          "id": "scheveningse-bosjes",
          "name": "Scheveningse Bosjes",
          "map": "mapas/scheveningse-bosjes-orientativo.webp",
          "mapH": 725,
          "address": "Between Koninginnegracht, Prof. B.M. Teldersweg and Scheveningseweg, Den Haag",
          "summary": "Woodland park between the city centre and Scheveningen.",
          "dogs": "City data: several off-leash zones all year, for example between Koninginnegracht and Aletta Jacobsweg, between Hogeweg and Prof. B.M. Teldersweg, at the Belvedère and between Duinweg and the Waterpartij. One area on the Teldersweg side is dog-free.",
          "verified": true,
          "source": "https://data.overheid.nl/dataset/hondengebieden",
          "reviewed": "2026-12-05",
          "summary_nl": "Bospark tussen het centrum en Scheveningen.",
          "dogs_nl": "Gegevens van de gemeente: meerdere losloopzones het hele jaar, bijvoorbeeld tussen de Koninginnegracht en de Aletta Jacobsweg, tussen de Hogeweg en de Prof. B.M. Teldersweg, bij de Belvedère en tussen de Duinweg en de Waterpartij. Eén gebied aan de kant van de Teldersweg is hondvrij.",
          "address_nl": "Tussen de Koninginnegracht, de Prof. B.M. Teldersweg en de Scheveningseweg, Den Haag",
          "gmaps": "https://maps.app.goo.gl/XKsoLyvHPuuvLd1CA",
          "lat": 52.0973,
          "lng": 4.2923,
          "leash": "off"
        },
        {
          "id": "madestein",
          "name": "Stadspark Madestein",
          "map": "mapas/madestein-orientativo.webp",
          "mapH": 725,
          "address": "Madesteinweg, Den Haag (Loosduinen)",
          "summary": "Recreation park with woods, fields and water on the edge of Loosduinen.",
          "dogs": "City data: off-leash all year along Madesteinweg (between Madepolderweg and the sports fields), on the Lozerlaan side and along Madepolderweg. No dogs in the bird reserve De Witte Vlek, the butterfly garden near Kraayensteinpad and the day camping by the water.",
          "verified": true,
          "source": "https://data.overheid.nl/dataset/hondengebieden",
          "reviewed": "2026-12-05",
          "summary_nl": "Recreatiepark met bos, velden en water aan de rand van Loosduinen.",
          "dogs_nl": "Gegevens van de gemeente: het hele jaar losloopgebied langs de Madesteinweg (tussen de Madepolderweg en de sportvelden), aan de kant van de Lozerlaan en langs de Madepolderweg. Geen honden in vogelreservaat De Witte Vlek, de vlindertuin bij het Kraayensteinpad en de dagcamping aan het water.",
          "lat": 52.0451,
          "lng": 4.2286,
          "leash": "off"
        }
      ],
      "vets": [
        {
          "id": "anicura-haaglanden",
          "name": "AniCura Haaglanden (emergency clinic)",
          "name_nl": "AniCura Haaglanden (spoedkliniek)",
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
          "sosPhone": "085 483 1300",
          "lat": 52.0388,
          "lng": 4.3319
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
          "mapH": 725,
          "address": "Máximapark, Leidsche Rijn / Vleuten-De Meern, Utrecht",
          "summary": "Large new city park between Leidsche Rijn and Vleuten-De Meern.",
          "dogs": "City rule: dogs must be on a leash in the park. Off-leash only on the signed dog play meadows (hondenspeelweiden).",
          "verified": true,
          "source": "https://www.utrecht.nl/hondenuitlaten/",
          "reviewed": "2026-12-05",
          "summary_nl": "Groot nieuw stadspark tussen Leidsche Rijn en Vleuten-De Meern.",
          "dogs_nl": "Regel van de gemeente: honden moeten in het park aangelijnd zijn. Loslopen alleen op de aangegeven hondenspeelweiden.",
          "gmaps": "https://maps.app.goo.gl/K1mWYcURdEM5EMSa8",
          "lat": 52.1106,
          "lng": 5.0328,
          "leash": "off"
        },
        {
          "id": "amelisweerd",
          "name": "Amelisweerd",
          "map": "mapas/amelisweerd-orientativo.webp",
          "mapH": 725,
          "address": "Amelisweerd estate, east of Utrecht, along the Kromme Rijn",
          "summary": "Historic estate with old woodland along the Kromme Rijn river.",
          "dogs": "City rule: dogs must be on a leash in this nature area, because badgers, foxes, squirrels and hares live there.",
          "verified": true,
          "source": "https://www.utrecht.nl/hondenuitlaten/",
          "reviewed": "2026-12-05",
          "summary_nl": "Historisch landgoed met oud bos langs de Kromme Rijn.",
          "dogs_nl": "Regel van de gemeente: honden moeten in dit natuurgebied aangelijnd zijn, omdat er dassen, vossen, eekhoorns en hazen leven.",
          "address_nl": "Landgoed Amelisweerd, ten oosten van Utrecht, langs de Kromme Rijn",
          "gmaps": "https://maps.app.goo.gl/GqoPvixYJ43WPkkd7",
          "lat": 52.0748,
          "lng": 5.1597,
          "leash": "on"
        },
        {
          "id": "griftpark",
          "name": "Griftpark",
          "map": "mapas/griftpark-orientativo.webp",
          "mapH": 725,
          "address": "Van Swindenstraat 129, Utrecht",
          "summary": "City park in Utrecht-Noordoost.",
          "dogs": "Dogs on a leash in the park (Utrecht rule for parks). Off-leash only on the signed dog play meadow (hondenspeelweide) on the north-west side, by Stieltjesstraat, if your dog listens well. No dogs on playgrounds or in sandpits. Pick up dog waste, except in signed dog toilets.",
          "verified": true,
          "source": "https://www.utrecht.nl/wonen-en-leven/parken-en-groen/dieren/huisdieren/honden-uitlaten",
          "reviewed": "2026-12-06",
          "summary_nl": "Stadspark in Utrecht-Noordoost.",
          "dogs_nl": "Honden aangelijnd in het park (regel van Utrecht voor parken). Loslopen alleen op de aangegeven hondenspeelweide aan de noordwestkant, bij de Stieltjesstraat, als je hond goed luistert. Geen honden op speelplaatsen of in zandbakken. Ruim hondenpoep op, behalve in aangegeven hondentoiletten.",
          "lat": 52.1016,
          "lng": 5.1288,
          "leash": "off"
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
          "emergency_nl": "24/7 spoeddienst voor honden en katten via je eigen dierenarts (je dierenarts belt de kliniek). Exotische dieren: bel 030 253 9411.",
          "lat": 52.0838,
          "lng": 5.1821,
          "open": {
            "mo": [
              [
                "08:00",
                "18:00"
              ]
            ],
            "tu": [
              [
                "08:00",
                "18:00"
              ]
            ],
            "we": [
              [
                "08:00",
                "18:00"
              ]
            ],
            "th": [
              [
                "08:00",
                "18:00"
              ]
            ],
            "fr": [
              [
                "08:00",
                "18:00"
              ]
            ],
            "sa": [],
            "su": []
          }
        },
        {
          "id": "evidensia-nieuwegein",
          "name": "Evidensia Dierenziekenhuis Nieuwegein",
          "address": "Nijverheidsweg 1b, 3433 NP Nieuwegein",
          "phone": "+31 30 202 70 70",
          "web": "https://evidensiadierenziekenhuis.nl/dierenziekenhuizen/nieuwegein/",
          "hours": "Emergency hospital, open 24/7 · in Nieuwegein, next to Utrecht",
          "hours_nl": "Spoedkliniek, 24/7 open · in Nieuwegein, naast Utrecht",
          "emergency": "24/7 emergency line: 030 202 70 70, if your own vet is closed. Always call before you go.",
          "emergency_nl": "Spoedlijn 24/7: 030 202 70 70, als je eigen dierenarts gesloten is. Bel altijd eerst voordat je gaat.",
          "verified": true,
          "source": "https://evidensiadierenziekenhuis.nl/dierenziekenhuizen/nieuwegein/huisdiereigenaren/",
          "reviewed": "2026-12-22",
          "sosPhone": "030 202 70 70",
          "lat": 52.0134,
          "lng": 5.1005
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
          "mapH": 725,
          "address": "Park Meerland, Meerhoven (Meerrijk), Eindhoven",
          "summary": "Park around a lake in the Meerhoven district.",
          "dogs": "City open data lists several off-leash fields (hondenlosloopterreinen) in the park. Follow the signs on site.",
          "verified": true,
          "source": "https://data.overheid.nl/dataset/22470-hondenlosloopterreinen",
          "reviewed": "2026-12-05",
          "summary_nl": "Park rond een meer in de wijk Meerhoven.",
          "dogs_nl": "Volgens open data van de gemeente zijn er meerdere hondenlosloopterreinen in het park. Volg de borden ter plaatse.",
          "gmaps": "https://maps.app.goo.gl/F1xZ8HcGtwKT2uj16",
          "lat": 51.4414,
          "lng": 5.4053,
          "leash": "off"
        },
        {
          "id": "henri-dunantpark",
          "name": "Henri Dunantpark",
          "map": "mapas/henri-dunantpark-orientativo.webp",
          "mapH": 725,
          "address": "Henri Dunantpark, Woensel (Tempel), Eindhoven",
          "summary": "Neighbourhood park in Woensel.",
          "dogs": "City open data lists an off-leash field (about 3,400 m²) in the park. Follow the signs on site.",
          "verified": true,
          "source": "https://data.overheid.nl/dataset/22470-hondenlosloopterreinen",
          "reviewed": "2026-12-05",
          "summary_nl": "Buurtpark in Woensel.",
          "dogs_nl": "Volgens open data van de gemeente is er een hondenlosloopterrein (ongeveer 3.400 m²) in het park. Volg de borden ter plaatse.",
          "gmaps": "https://maps.app.goo.gl/UPjU5p3T8YomYPBp8",
          "lat": 51.4803,
          "lng": 5.4799,
          "leash": "off"
        },
        {
          "id": "philips-van-lenneppark",
          "name": "Park Philips van Lennep",
          "map": "mapas/philips-van-lenneppark-orientativo.webp",
          "mapH": 725,
          "address": "Philips van Lenneppark, Strijp (Lievendaal), Eindhoven",
          "summary": "Park in the Strijp district.",
          "dogs": "City open data lists two off-leash fields (about 2,800 m² and 400 m²) in the park. Follow the signs on site.",
          "verified": true,
          "source": "https://data.overheid.nl/dataset/22470-hondenlosloopterreinen",
          "reviewed": "2026-12-05",
          "summary_nl": "Park in de wijk Strijp.",
          "dogs_nl": "Volgens open data van de gemeente zijn er twee hondenlosloopterreinen (ongeveer 2.800 m² en 400 m²) in het park. Volg de borden ter plaatse.",
          "lat": 51.4435,
          "lng": 5.4322,
          "leash": "off"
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
          "reviewed": "2026-12-19",
          "hours_nl": "ma–vr 08:30–19:30 · weekendtijden wisselen, kijk op de website",
          "emergency_nl": "Buiten openingstijden (klanten): Kring Dierenartsen 0900 445 5555. Geen klant: bel eerst je eigen dierenarts.",
          "sosPhone": "0900 445 5555",
          "lat": 51.4516,
          "lng": 5.4628,
          "open": {
            "mo": [
              [
                "08:30",
                "19:30"
              ]
            ],
            "tu": [
              [
                "08:30",
                "19:30"
              ]
            ],
            "we": [
              [
                "08:30",
                "19:30"
              ]
            ],
            "th": [
              [
                "08:30",
                "19:30"
              ]
            ],
            "fr": [
              [
                "08:30",
                "19:30"
              ]
            ],
            "sa": null,
            "su": null,
            "special": {
              "2026-12-23": [
                [
                  "08:30",
                  "12:00"
                ],
                [
                  "15:00",
                  "19:30"
                ]
              ],
              "2026-12-24": [
                [
                  "08:30",
                  "15:00"
                ]
              ],
              "2026-12-25": [],
              "2026-12-26": [],
              "2026-12-27": []
            }
          },
          "sosName": "Kring Dierenartsen, clients only, outside opening hours",
          "sosName_nl": "Kring Dierenartsen, alleen klanten, buiten openingstijden"
        }
      ],
      "rules": [],
      "officialMap": "https://data.eindhoven.nl/explore/dataset/hondenlosloopterreinen/map/",
      "localTip": {
        "text": "Since August 2025 dogs must always be on a leash in eight nature areas, to protect wildlife: De Klotputten, Landgoed de Wielewaal, the Ekkersrijt ecological zone, De Boktse Beemden, part of Wandelpark Eckart, the area between the Eisenhowerlaan and the railway, Urkhoven and the meadow-bird area Gijzenrooi.",
        "text_nl": "Sinds augustus 2025 moeten honden in acht natuurgebieden altijd aan de lijn, om de natuur te beschermen: De Klotputten, Landgoed de Wielewaal, de ecologische verbindingszone Ekkersrijt, De Boktse Beemden, een deel van Wandelpark Eckart, het gebied tussen de Eisenhowerlaan en het spoor, Urkhoven en weidevogelgebied Gijzenrooi.",
        "source": "https://lokaleregelgeving.overheid.nl/CVDR743197/1",
        "reviewed": "2026-12-22"
      }
    },
    {
      "id": "den-bosch",
      "name": "Den Bosch",
      "demo": false,
      "parks": [
        {
          "id": "zuiderpark-den-bosch",
          "name": "Zuiderpark",
          "map": "mapas/zuiderpark-denbosch-orientativo.webp",
          "mapH": 725,
          "address": "Limietlaan, 's-Hertogenbosch (Zuidoost)",
          "summary": "City park in the south-east of Den Bosch, with a small animal park.",
          "summary_nl": "Stadspark in Den Bosch-Zuidoost, met een klein dierenpark.",
          "dogs": "Keep your dog on a leash. In 's-Hertogenbosch dogs must be on a leash everywhere, except in designated off-leash areas (see the official dog map). Dogs are not allowed on children's playgrounds. The animal park itself is not a place for dogs.",
          "dogs_nl": "Houd je hond aan de lijn. In 's-Hertogenbosch moeten honden overal aangelijnd zijn, behalve in aangewezen losloopgebieden (zie de officiële hondenkaart). Honden mogen niet op kinderspeelplaatsen. Het dierenpark zelf is geen plek voor honden.",
          "verified": true,
          "source": "https://www.s-hertogenbosch.nl/product/dieren/",
          "reviewed": "2026-12-20",
          "lat": 51.6851,
          "lng": 5.3159,
          "leash": "on"
        },
        {
          "id": "prins-hendrikpark",
          "name": "Prins Hendrikpark",
          "map": "mapas/prins-hendrikpark-orientativo.webp",
          "mapH": 725,
          "address": "Geldersedam, 's-Hertogenbosch (Muntel/Vliert)",
          "summary": "Park around the IJzeren Vrouw lake, with a small animal park.",
          "summary_nl": "Park rond de IJzeren Vrouw, met een klein dierenpark.",
          "dogs": "Keep your dog on a leash. In 's-Hertogenbosch dogs must be on a leash everywhere, except in designated off-leash areas (see the official dog map). Dogs are not allowed on children's playgrounds. Water nearby does not mean your dog may swim: the municipality advises against it.",
          "dogs_nl": "Houd je hond aan de lijn. In 's-Hertogenbosch moeten honden overal aangelijnd zijn, behalve in aangewezen losloopgebieden (zie de officiële hondenkaart). Honden mogen niet op kinderspeelplaatsen. Water in de buurt betekent niet dat je hond mag zwemmen: de gemeente raadt het af.",
          "verified": true,
          "source": "https://www.s-hertogenbosch.nl/product/dieren/",
          "reviewed": "2026-12-20",
          "lat": 51.6947,
          "lng": 5.3115,
          "leash": "on"
        },
        {
          "id": "diezemonding",
          "name": "Natuurgebied de Diezemonding",
          "map": "mapas/diezemonding-orientativo.webp",
          "mapH": 725,
          "address": "Engelsedijk area, between Orthen, the A59 and the Ertveldplas, 's-Hertogenbosch",
          "address_nl": "Omgeving Engelsedijk, tussen Orthen, de A59 en de Ertveldplas, 's-Hertogenbosch",
          "summary": "Wet nature area on the edge of the city, between Orthen, the A59 and the Ertveldplas.",
          "summary_nl": "Nat natuurgebied aan de rand van de stad, tussen Orthen, de A59 en de Ertveldplas.",
          "dogs": "Dogs on a leash: in 's-Hertogenbosch dogs must be on a leash everywhere except designated off-leash areas. Follow the signs on site.",
          "dogs_nl": "Honden aan de lijn: in 's-Hertogenbosch moeten honden overal aangelijnd zijn, behalve in aangewezen losloopgebieden. Volg de borden ter plaatse.",
          "verified": true,
          "source": "https://www.s-hertogenbosch.nl/product/dieren/",
          "reviewed": "2026-12-22",
          "lat": 51.7142,
          "lng": 5.2836,
          "leash": "on"
        }
      ],
      "vets": [
        {
          "id": "dierenkliniek-den-bosch",
          "name": "Dierenkliniek Den Bosch",
          "address": "Jacob van Wassenaerstraat 6, 5224 GG 's-Hertogenbosch",
          "phone": "+31 73 621 35 79",
          "web": "https://www.dierenkliniekdenbosch.nl",
          "hours": "Mon–Fri 08:30–12:30 and 13:00–19:00 · Sat 09:00–17:00 (closed on Saturdays in summer) · Sun closed · by appointment",
          "hours_nl": "ma–vr 08:30–12:30 en 13:00–19:00 · za 09:00–17:00 (in de zomer op zaterdag gesloten) · zo gesloten · op afspraak",
          "emergency": "Outside opening hours: Evidensia Dierenziekenhuis Hart van Brabant in Waalwijk, 0416 745 414.",
          "emergency_nl": "Buiten openingstijden: Evidensia Dierenziekenhuis Hart van Brabant in Waalwijk, 0416 745 414.",
          "verified": true,
          "source": "https://www.dierenkliniekdenbosch.nl/contact",
          "reviewed": "2026-12-20",
          "lat": 51.6952,
          "lng": 5.2564,
          "open": {
            "mo": [
              [
                "08:30",
                "12:30"
              ],
              [
                "13:00",
                "19:00"
              ]
            ],
            "tu": [
              [
                "08:30",
                "12:30"
              ],
              [
                "13:00",
                "19:00"
              ]
            ],
            "we": [
              [
                "08:30",
                "12:30"
              ],
              [
                "13:00",
                "19:00"
              ]
            ],
            "th": [
              [
                "08:30",
                "12:30"
              ],
              [
                "13:00",
                "19:00"
              ]
            ],
            "fr": [
              [
                "08:30",
                "12:30"
              ],
              [
                "13:00",
                "19:00"
              ]
            ],
            "sa": null,
            "su": []
          }
        },
        {
          "id": "evidensia-hart-van-brabant",
          "name": "Evidensia Dierenziekenhuis Hart van Brabant (Waalwijk)",
          "address": "Eerste Zeine 112, 5144 AM Waalwijk",
          "phone": "+31 416 745 414",
          "web": "https://evidensiadierenziekenhuis.nl/dierenziekenhuizen/hart-van-brabant/",
          "hours": "Emergency hospital, staffed 24/7 · outside Den Bosch, in Waalwijk",
          "hours_nl": "Spoedkliniek, 24/7 bemand · buiten Den Bosch, in Waalwijk",
          "emergency": "24/7 emergency line: 0416 745 414. Always call before you go. During the day, call your own vet first.",
          "emergency_nl": "Spoedlijn 24/7: 0416 745 414. Bel altijd eerst voordat je gaat. Overdag eerst je eigen dierenarts bellen.",
          "verified": true,
          "source": "https://evidensiadierenziekenhuis.nl/dierenziekenhuizen/hart-van-brabant/spoed/",
          "reviewed": "2026-12-20",
          "sosPhone": "0416 745 414",
          "lat": 51.6841,
          "lng": 5.0725
        }
      ],
      "rules": [
        {
          "id": "den-bosch-leash",
          "title": "Leash, playgrounds and swimming",
          "title_nl": "Aanlijnen, speelplaatsen en zwemmen",
          "summary": "Dogs on a leash everywhere except designated off-leash areas; no dogs on children's playgrounds; official swimming spots are for people only.",
          "summary_nl": "Honden overal aan de lijn behalve in aangewezen losloopgebieden; geen honden op kinderspeelplaatsen; officiële zwemplekken zijn alleen voor mensen.",
          "source": "https://www.s-hertogenbosch.nl/product/dieren/",
          "reviewed": "2026-12-20",
          "verified": true
        }
      ],
      "officialMap": "https://stad-in-kaart-gmdb.hub.arcgis.com/apps/6a7629e713f942749f145aedd9f366b1/explore",
      "localTip": {
        "text": "Official swimming spots are for people only: dogs are not welcome there. The municipality advises against letting your dog swim in other waters too, because that water quality is not checked.",
        "text_nl": "Officiële zwemplekken zijn alleen voor mensen: honden zijn daar niet welkom. De gemeente raadt ook af om je hond in ander water te laten zwemmen, omdat de waterkwaliteit daar niet wordt gecontroleerd.",
        "source": "https://www.s-hertogenbosch.nl/product/dieren/",
        "reviewed": "2026-12-20"
      }
    },
    {
      "id": "nijmegen",
      "name": "Nijmegen",
      "demo": false,
      "parks": [
        {
          "id": "goffertpark",
          "name": "Goffertpark",
          "map": "mapas/goffertpark-orientativo.webp",
          "mapH": 725,
          "address": "Steinweglaan, Nijmegen",
          "summary": "Large city park with an open meadow and wooded areas.",
          "summary_nl": "Groot stadspark met een open weide en bosrijke delen.",
          "dogs": "The municipality lists three off-leash areas (Goffertpark 1, 2 and 3). Off-leash only in the designated off-leash areas in the park (wooden post with a yellow sign), not in the whole park. Elsewhere keep your dog on a leash and always pick up dog waste.",
          "dogs_nl": "De gemeente noemt drie losloopgebieden (Goffertpark 1, 2 en 3). Los alleen in de aangewezen losloopgebieden in het park (houten paaltje met geel bordje), niet in het hele park. Daarbuiten hond aan de lijn en hondenpoep altijd opruimen.",
          "verified": true,
          "source": "https://www.nijmegen.nl/wijkinformatie/honden/",
          "reviewed": "2026-12-20",
          "lat": 51.8233,
          "lng": 5.8376,
          "leash": "off"
        },
        {
          "id": "park-staddijk",
          "name": "Park Staddijk",
          "map": "mapas/park-staddijk-orientativo.webp",
          "mapH": 725,
          "address": "Staddijk, Dukenburg, Nijmegen",
          "summary": "Green park in the Dukenburg district.",
          "summary_nl": "Groen park in de wijk Dukenburg.",
          "dogs": "The municipality lists two off-leash areas at Staddijk. Off-leash only in the designated off-leash areas in the park (wooden post with a yellow sign), not in the whole park. Elsewhere keep your dog on a leash and always pick up dog waste.",
          "dogs_nl": "De gemeente noemt twee losloopgebieden bij Staddijk. Los alleen in de aangewezen losloopgebieden in het park (houten paaltje met geel bordje), niet in het hele park. Daarbuiten hond aan de lijn en hondenpoep altijd opruimen.",
          "verified": true,
          "source": "https://www.nijmegen.nl/wijkinformatie/honden/",
          "reviewed": "2026-12-20",
          "lat": 51.8065,
          "lng": 5.7951,
          "leash": "off"
        },
        {
          "id": "heumensoord",
          "name": "Heumensoord",
          "map": "mapas/heumensoord-orientativo.webp",
          "mapH": 725,
          "address": "Start: Parkeerplaats Beukenlaan, Nijmegen",
          "address_nl": "Start: parkeerplaats Beukenlaan, Nijmegen",
          "summary": "Woodland and heath nature area on the edge of Nijmegen (Natuurmonumenten).",
          "summary_nl": "Bos- en heidegebied aan de rand van Nijmegen (Natuurmonumenten).",
          "dogs": "Large off-leash area in the west and north of Heumensoord. Elsewhere dogs must be on a leash; signs show where to put your dog back on the leash.",
          "dogs_nl": "Groot losloopgebied in het westen en noorden van Heumensoord. Elders moeten honden aan de lijn; bordjes geven aan waar je hond weer aan de lijn moet.",
          "verified": true,
          "source": "https://www.natuurmonumenten.nl/natuurgebieden/heumensoord",
          "reviewed": "2026-12-20",
          "lat": 51.809,
          "lng": 5.8723,
          "leash": "off"
        }
      ],
      "vets": [
        {
          "id": "st-anna-404",
          "name": "Dierenkliniek St. Anna 404",
          "address": "Sint Annastraat 404, 6525 ZM Nijmegen",
          "phone": "+31 24 355 07 34",
          "web": "https://sintanna404.nl",
          "hours": "Mon–Fri 09:00–18:00 · Sat–Sun closed · by appointment",
          "hours_nl": "ma–vr 09:00–18:00 · za–zo gesloten · op afspraak",
          "emergency": "Emergency number, any time: 0900 1120 123 (you are put through to the vet on duty). Nights, weekends and public holidays: Dierenziekenhuis Arnhem.",
          "emergency_nl": "Spoednummer, altijd: 0900 1120 123 (je wordt doorverbonden met de dienstdoende dierenarts). 's Nachts, in het weekend en op feestdagen: Dierenziekenhuis Arnhem.",
          "verified": true,
          "source": "https://sintanna404.nl/contact/",
          "reviewed": "2026-12-20",
          "sosPhone": "0900 1120 123",
          "lat": 51.8205,
          "lng": 5.8554,
          "open": {
            "mo": [
              [
                "09:00",
                "18:00"
              ]
            ],
            "tu": [
              [
                "09:00",
                "18:00"
              ]
            ],
            "we": [
              [
                "09:00",
                "18:00"
              ]
            ],
            "th": [
              [
                "09:00",
                "18:00"
              ]
            ],
            "fr": [
              [
                "09:00",
                "18:00"
              ]
            ],
            "sa": [],
            "su": []
          }
        },
        {
          "id": "evidensia-arnhem",
          "name": "Evidensia Dierenziekenhuis Arnhem",
          "address": "Meander 10, 6825 MB Arnhem",
          "phone": "+31 26 333 37 30",
          "web": "https://evidensiadierenziekenhuis.nl/dierenziekenhuizen/arnhem/",
          "hours": "Emergency hospital, open 24/7 · in Arnhem",
          "hours_nl": "Spoedkliniek, 24/7 open · in Arnhem",
          "emergency": "24/7 emergency line: 026 333 37 30, if your own vet is closed. Always call before you go.",
          "emergency_nl": "Spoedlijn 24/7: 026 333 37 30, als je eigen dierenarts gesloten is. Bel altijd eerst voordat je gaat.",
          "verified": true,
          "source": "https://evidensiadierenziekenhuis.nl/dierenziekenhuizen/arnhem/spoed/",
          "reviewed": "2026-12-20",
          "lat": 51.9749,
          "lng": 5.9653,
          "sosPhone": "026 333 37 30"
        }
      ],
      "rules": [
        {
          "id": "nijmegen-leash",
          "title": "Leash and dog waste",
          "title_nl": "Aanlijnen en hondenpoep",
          "summary": "Dogs on a leash outside off-leash areas (fine €100, €150 on playgrounds). Pick up dog waste, except at dog toilet spots with a blue sign.",
          "summary_nl": "Honden aan de lijn buiten losloopgebieden (boete €100, €150 op speelplekken). Hondenpoep opruimen, behalve op uitlaatplaatsen met een blauw bordje.",
          "source": "https://www.nijmegen.nl/wijkinformatie/honden/",
          "reviewed": "2026-12-20",
          "verified": true
        }
      ],
      "officialMap": "https://www.nijmegen.nl/wijkinformatie/honden/#c11476",
      "localTip": {
        "text": "Two kinds of dog spots: a wooden post with a yellow sign is an off-leash area (pick up the poop); a blue sign is a dog toilet spot where your dog may also run free and you don't have to pick up, because the city cleans it. Leash fine elsewhere: €100 (€150 on playgrounds).",
        "text_nl": "Twee soorten hondenplekken: een houten paaltje met geel bordje is een losloopgebied (poep opruimen); een blauw bordje is een uitlaatplaats waar je hond ook los mag en je niet hoeft op te ruimen, omdat de gemeente die schoonmaakt. Elders geldt een boete van €100 voor niet aanlijnen (€150 op speelplekken).",
        "source": "https://www.nijmegen.nl/wijkinformatie/honden/",
        "reviewed": "2026-12-20"
      }
    },
    {
      "id": "arnhem",
      "name": "Arnhem",
      "demo": false,
      "parks": [
        {
          "id": "park-sonsbeek",
          "name": "Park Sonsbeek",
          "map": "mapas/park-sonsbeek-orientativo.webp",
          "mapH": 725,
          "address": "Zijpendaalseweg / Sonsbeekweg, Arnhem",
          "summary": "Landscaped park with woodland, sloping lawns, ponds and the Sint-Jansbeek stream.",
          "summary_nl": "Landschapspark met bos, glooiende gazons, vijvers en de Sint-Jansbeek.",
          "dogs": "Off-leash only in the designated sections (pole with a green \"Losloopgebied\" sign), not in the whole park. Elsewhere keep your dog on a leash. Pick up dog waste everywhere, also in off-leash areas. Ponds and streams do not mean your dog may swim.",
          "dogs_nl": "Los alleen in de aangewezen delen (paal met groen bordje \"Losloopgebied\"), niet in het hele park. Daarbuiten hond aan de lijn. Hondenpoep overal opruimen, ook in losloopgebieden. Vijvers en beken betekenen niet dat je hond mag zwemmen.",
          "verified": true,
          "source": "https://www.arnhem.nl/alle-onderwerpen/dierenwelzijn/regels-voor-hondenbezitters/",
          "reviewed": "2026-12-20",
          "lat": 51.9868,
          "lng": 5.9062,
          "leash": "off"
        },
        {
          "id": "park-zypendaal",
          "name": "Park Zypendaal",
          "map": "mapas/park-zypendaal-orientativo.webp",
          "mapH": 725,
          "address": "Parking Zijpendaalseweg 44, 6814 CL Arnhem (opposite Huis Zypendaal)",
          "address_nl": "Parkeerplaats Zijpendaalseweg 44, 6814 CL Arnhem (tegenover Huis Zypendaal)",
          "summary": "Estate park with woodland, lawns, ponds and streams around Huis Zypendaal.",
          "summary_nl": "Landgoedpark met bos, gazons, vijvers en beken rond Huis Zypendaal.",
          "dogs": "Dogs on a leash are welcome on roads and paths; off-leash only in the designated section (follow the signs). Maximum two dogs per person. Dogs are not allowed inside Huis Zypendaal (assistance dogs excepted).",
          "dogs_nl": "Honden aan de lijn zijn welkom op wegen en paden; los alleen in het aangewezen deel (volg de borden). Maximaal twee honden per persoon. Honden mogen niet in Huis Zypendaal (hulphonden uitgezonderd).",
          "verified": true,
          "source": "https://www.glk.nl/routes/wandelen/route-park-zypendaal-en-park-sonsbeek",
          "reviewed": "2026-12-20",
          "lat": 51.9992,
          "lng": 5.893,
          "leash": "off"
        },
        {
          "id": "park-gulden-bodem",
          "name": "Park Gulden Bodem",
          "map": "mapas/park-gulden-bodem-orientativo.webp",
          "mapH": 725,
          "address": "Zijpendaalseweg, Arnhem (opposite Park Zypendaal)",
          "address_nl": "Zijpendaalseweg, Arnhem (tegenover Park Zypendaal)",
          "summary": "Hilly, mostly wooded park with open grassy clearings and winding paths.",
          "summary_nl": "Heuvelachtig, grotendeels bebost park met open grasvelden en kronkelende paden.",
          "dogs": "Off-leash only in the designated sections (pole with a green \"Losloopgebied\" sign), not in the whole park. Elsewhere keep your dog on a leash. Pick up dog waste everywhere, also in off-leash areas.",
          "dogs_nl": "Los alleen in de aangewezen delen (paal met groen bordje \"Losloopgebied\"), niet in het hele park. Daarbuiten hond aan de lijn. Hondenpoep overal opruimen, ook in losloopgebieden.",
          "verified": true,
          "source": "https://www.arnhem.nl/alle-onderwerpen/dierenwelzijn/regels-voor-hondenbezitters/",
          "reviewed": "2026-12-20",
          "lat": 51.9924,
          "lng": 5.8981,
          "leash": "off"
        }
      ],
      "vets": [
        {
          "id": "evidensia-arnhem-city",
          "name": "Evidensia Dierenziekenhuis Arnhem",
          "address": "Meander 10, 6825 MB Arnhem",
          "phone": "+31 26 333 37 30",
          "web": "https://evidensiadierenziekenhuis.nl/dierenziekenhuizen/arnhem/",
          "hours": "Emergency care available 24/7 · other departments by appointment",
          "hours_nl": "Spoedzorg 24/7 beschikbaar · andere afdelingen op afspraak",
          "emergency": "24/7 emergency line: 026 333 37 30, if your own vet is closed (life-threatening: you may call directly). Always call before you go.",
          "emergency_nl": "Spoedlijn 24/7: 026 333 37 30, als je eigen dierenarts gesloten is (levensbedreigend: je mag direct bellen). Bel altijd eerst voordat je gaat.",
          "verified": true,
          "source": "https://evidensiadierenziekenhuis.nl/dierenziekenhuizen/arnhem/spoed/",
          "reviewed": "2026-12-20",
          "sosPhone": "026 333 37 30",
          "lat": 51.9749,
          "lng": 5.9653
        }
      ],
      "rules": [
        {
          "id": "arnhem-leash",
          "title": "Leash and dog waste",
          "title_nl": "Aanlijnen en hondenpoep",
          "summary": "Dogs on a leash everywhere except off-leash areas; pick up dog waste everywhere and carry bags; no dogs on playgrounds or school grounds. Fine €170.",
          "summary_nl": "Honden overal aan de lijn behalve in losloopgebieden; hondenpoep overal opruimen en zakjes bij je hebben; geen honden op speelplaatsen of schoolpleinen. Boete €170.",
          "source": "https://www.arnhem.nl/alle-onderwerpen/dierenwelzijn/regels-voor-hondenbezitters/",
          "reviewed": "2026-12-20",
          "verified": true
        }
      ],
      "officialMap": "https://arnhem.maps.arcgis.com/apps/instant/sidebar/index.html?appid=d43f31c7b29d4cbda5571adc77d3b203",
      "localTip": {
        "text": "Off-leash areas have a pole with a green \"Losloopgebied\" sign; there are about 30 in the city (see the official map). You must pick up dog waste there too and always carry bags. Fine for no leash or not picking up: €170.",
        "text_nl": "Losloopgebieden hebben een paal met een groen bordje \"Losloopgebied\"; er zijn er zo'n 30 in de stad (zie de officiële kaart). Ook daar moet je hondenpoep opruimen en altijd zakjes bij je hebben. Boete voor niet aanlijnen of niet opruimen: €170.",
        "source": "https://www.arnhem.nl/alle-onderwerpen/dierenwelzijn/regels-voor-hondenbezitters/",
        "reviewed": "2026-12-20"
      }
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
      "source": "https://www.nhnieuws.nl/nieuws/344286/tips-voor-huisdieren-tijdens-oudejaarsavond-kattenluik-dicht-radio-aan-en-geen-pilletjes",
      "from": "12-15",
      "to": "01-02"
    },
    {
      "title": "In an emergency, call first",
      "title_nl": "Bij spoed: eerst bellen",
      "text": "Call your own vet first, also at night: outside opening hours most clinics put you through to the vet on duty. Phone numbers in this app can be tapped to call.",
      "text_nl": "Bel eerst je eigen dierenarts, ook 's nachts: buiten openingstijden verbinden de meeste klinieken je door met de dienstdoende dierenarts. Telefoonnummers in deze app kun je aantikken om te bellen.",
      "source": ""
    },
    {
      "title": "Breeding season: dogs on a leash in nature",
      "title_nl": "Broedseizoen: hond aan de lijn in de natuur",
      "from": "03-15",
      "to": "07-15",
      "text": "From 15 March to 15 July birds and other wildlife raise their young. In nature areas, keep your dog on a leash for the whole walk. Want your dog to run free? Choose an official off-leash area.",
      "text_nl": "Van 15 maart tot en met 15 juli krijgen vogels en andere dieren jongen. Houd je hond in natuurgebieden de hele wandeling aan de lijn. Wil je hond rennen? Kies dan een officieel losloopgebied.",
      "source": "https://natuurmonumenten.nl/kraamkamer-van-de-natuur"
    },
    {
      "title": "Oak processionary caterpillar",
      "title_nl": "Eikenprocessierups",
      "from": "05-15",
      "to": "09-30",
      "text": "From mid-May to June the caterpillars grow stinging hairs, and from July to September hairs still blow from old nests. Dogs in particular can react to them. Avoid oak trees with nests or warning signs and keep your dog away from them.",
      "text_nl": "Van half mei tot juni krijgen de rupsen brandharen, en van juli tot september waaien er nog haren uit oude nesten. Vooral honden kunnen er last van krijgen. Mijd eiken met nesten of waarschuwingsborden en houd je hond er weg.",
      "source": "https://www.rivm.nl/eikenprocessierups/gezondheid"
    },
    {
      "title": "Tick season",
      "title_nl": "Tekenseizoen",
      "from": "03-01",
      "to": "10-31",
      "text": "Ticks are most active from March to October, with a peak in summer. Check dogs and cats that spend a lot of time outside for ticks every day.",
      "text_nl": "Teken zijn het meest actief van maart tot en met oktober, met een piek in de zomer. Controleer honden en katten die veel buiten zijn elke dag op teken.",
      "source": "https://www.rivm.nl/tekenbeten"
    },
    {
      "title": "Blue-green algae in the water",
      "title_nl": "Blauwalg in het water",
      "from": "06-01",
      "to": "09-30",
      "text": "In summer, blue-green algae can grow in lakes and ponds. Humans and animals can get sick from it: where it has been found, keep your dog out of the water and don't let it drink. Check the swimming spot on zwemwater.nl first.",
      "text_nl": "In de zomer kan blauwalg groeien in plassen en vijvers. Mens en dier kunnen er ziek van worden: waar het is gevonden, laat je hond niet zwemmen of drinken. Kijk eerst op zwemwater.nl.",
      "link": "https://www.zwemwater.nl/",
      "source": "https://www.vlaanderen.be/droogtemaatregelen/blauwalgen-in-het-water"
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
  },
  "guide": {
    "reviewed": "2026-12-22",
    "cards": [
      {
        "id": "poison",
        "cat": "urgent",
        "level": "now",
        "title": "Possible poisoning or swallowed object",
        "title_nl": "Mogelijke vergiftiging of ingeslikt voorwerp",
        "see": "It ate or licked something harmful, or you think it did. Possible signs: vomiting, diarrhoea, trembling, lethargy, less appetite, a hunched back from tummy pain, straining. Signs can take hours or days.",
        "see_nl": "Je dier heeft iets schadelijks gegeten of gelikt, of je vermoedt het. Mogelijke signalen: braken, diarree, trillen, sloomheid, minder eetlust, krom staan door buikpijn, persen. Signalen kunnen uren of dagen op zich laten wachten.",
        "when": "Call your vet now, even if your pet seems fine. In doubt, call anyway. Swallowed objects (bones, toys, stones, socks) can cause a dangerous blockage.",
        "when_nl": "Bel nu je dierenarts, ook als je dier er goed uitziet. Twijfel je, bel dan toch. Ingeslikte voorwerpen (botten, speelgoed, stenen, sokken) kunnen een gevaarlijke verstopping geven.",
        "do": "Remove what is left of the product. If something is still in its mouth, offer a treat or toy so it lets go. Wipe residue off the fur.",
        "do_nl": "Haal de rest van het product weg. Zit er nog iets in de bek, bied dan een snoepje of speeltje aan zodat je dier het loslaat. Veeg resten uit de vacht.",
        "dont": "Do not make your pet vomit unless the vet tells you to. Do not give human medicines.",
        "dont_nl": "Laat je dier niet braken, tenzij de dierenarts dat zegt. Geef geen medicijnen voor mensen.",
        "tell": "What it took, how much and when. Bring the packaging, the leftovers or a photo, if that does not delay you.",
        "tell_nl": "Wat het heeft binnengekregen, hoeveel en wanneer. Neem de verpakking, de resten of een foto mee, als dat je niet ophoudt.",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/first-aid-for-poisons-and-toxins",
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/my-dog-has-eaten-something-harmful",
          "https://www.bluecross.org.uk/advice/dog/basic-first-aid-for-dogs"
        ],
        "species": "both"
      },
      {
        "id": "breath",
        "cat": "urgent",
        "level": "now",
        "title": "Trouble breathing, fainting or collapse",
        "title_nl": "Moeite met ademen, flauwvallen of instorten",
        "see": "Struggling to breathe or not breathing, collapsed and not responding, very pale, white or blue gums, in great pain or unable to move, swollen belly.",
        "see_nl": "Ademt zwaar of niet, is ingestort en reageert niet, tandvlees erg bleek, wit of blauw, veel pijn of kan niet bewegen, opgezwollen buik.",
        "when": "Call an emergency vet straight away. If it recovers quickly, still call for advice.",
        "when_nl": "Bel meteen een spoeddierenarts. Knapt je dier snel op, bel dan toch voor advies.",
        "do": "Keep it in a cool, quiet, safe place. If you have to move it, use a blanket, towel or board. Talk to it in a soft voice.",
        "do_nl": "Houd je dier op een koele, rustige, veilige plek. Moet je het verplaatsen, gebruik dan een deken, handdoek of plank. Praat zachtjes tegen je dier.",
        "dont": "Do not give human medicines.",
        "dont_nl": "Geef geen medicijnen voor mensen.",
        "tell": "When it started and what your pet was doing just before. Whether it could have eaten or swallowed something.",
        "tell_nl": "Wanneer het begon en wat je dier vlak daarvoor deed. Of het iets gegeten of ingeslikt kan hebben.",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/first-aid-for-collapsed-pets",
          "https://www.bluecross.org.uk/advice/dog/basic-first-aid-for-dogs"
        ],
        "species": "both"
      },
      {
        "id": "seizure",
        "cat": "urgent",
        "level": "now",
        "title": "Seizure (fit)",
        "title_nl": "Epileptische aanval",
        "see": "Your pet falls over, shakes or jerks and does not respond to you.",
        "see_nl": "Je dier valt om, schokt of trilt en reageert niet op je.",
        "when": "Lasts longer than two minutes, or more than one seizure in 24 hours: call the vet straight away. A first, short seizure: call as soon as your pet starts to come round, even if it seems fine.",
        "when_nl": "Duurt het langer dan twee minuten, of is er meer dan één aanval in 24 uur: bel meteen de dierenarts. Een eerste, korte aanval: bel zodra je dier bijkomt, ook als het er goed uitziet.",
        "do": [
          "Stay calm and time how long it lasts.",
          "Is your pet on the sofa or bed? Lower it carefully to the floor.",
          "Move things out of the way, dim the lights and keep the room quiet and cool.",
          "Film it if you can: that helps the vet."
        ],
        "do_nl": [
          "Blijf rustig en houd bij hoe lang het duurt.",
          "Ligt je dier op de bank of het bed? Leg het voorzichtig op de grond.",
          "Haal spullen weg, dim het licht en houd de kamer stil en koel.",
          "Film het als dat kan: daar heeft de dierenarts veel aan."
        ],
        "dont": "Do not hold your pet down, wrap it up, shake it or shout. Stay away from its mouth. Do not move it until the seizure has stopped, unless the vet tells you to.",
        "dont_nl": "Houd je dier niet vast, wikkel het niet in, schud het niet en schreeuw niet. Blijf weg bij de bek. Verplaats het pas als de aanval voorbij is, tenzij de dierenarts iets anders zegt.",
        "tell": "How long it lasted, how many seizures there were, whether it is the first time and which medicines your pet takes. Show the video.",
        "tell_nl": "Hoe lang het duurde, hoeveel aanvallen er waren, of het de eerste keer is en welke medicijnen je dier krijgt. Laat het filmpje zien.",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/first-aid-for-fitsseizures-in-pets"
        ],
        "species": "both"
      },
      {
        "id": "heat",
        "cat": "urgent",
        "level": "now",
        "title": "Too hot (heatstroke)",
        "title_nl": "Te warm (hitteberoerte)",
        "see": "Heavy or non-stop panting, fast breathing, bright or dark red gums (sometimes very pale), drooling a lot, wobbly, drowsy or confused, vomiting or diarrhoea, collapse, seizures. A panting cat is also a warning sign.",
        "see_nl": "Zwaar of onophoudelijk hijgen, snelle ademhaling, fel- of donkerrood tandvlees (soms juist heel bleek), veel kwijlen, wankelen, suf of verward, braken of diarree, instorten, aanvallen. Ook een hijgende kat is een waarschuwing.",
        "when": "Cool first, then travel. Start cooling straight away and call the nearest vet as soon as you can, preferably with someone helping you.",
        "when_nl": "Eerst koelen, dan pas vervoeren. Begin meteen met koelen en bel zo snel mogelijk de dichtstbijzijnde dierenarts, het liefst met hulp van iemand.",
        "do": [
          "Move your pet to a cool room or into the shade.",
          "Slowly pour cold tap water over the whole body, but not over the nose and mouth. Be very gentle with cats.",
          "Make a breeze: a fan, air conditioning or open windows and doors.",
          "Offer cold water to drink. Never force it.",
          "On the way to the vet: air conditioning or windows open, without your pet being able to escape, and keep cooling."
        ],
        "do_nl": [
          "Breng je dier naar een koele kamer of in de schaduw.",
          "Giet langzaam koud kraanwater over het hele lijf, maar niet over neus en bek. Doe dit bij katten heel rustig.",
          "Zorg voor wind: een ventilator, airco of open ramen en deuren.",
          "Bied koud water aan om te drinken. Dwing je dier nooit.",
          "Onderweg naar de dierenarts: airco aan of ramen open, zonder dat je dier kan ontsnappen, en blijf koelen."
        ],
        "dont": "Do not lay a wet towel over your pet and do not cuddle it: that keeps the heat in. Never leave your pet in a car: it can die within minutes.",
        "dont_nl": "Leg geen natte handdoek over je dier en knuffel het niet: dat houdt de warmte vast. Laat je dier nooit in de auto achter: het kan binnen enkele minuten overlijden.",
        "tell": "How long it was in the heat or exercising, and since when it shows these signs.",
        "tell_nl": "Hoe lang je dier in de hitte was of bewoog, en sinds wanneer het deze signalen heeft.",
        "sources": [
          "https://www.rvc.ac.uk/vetcompass/news/the-rvc-urges-owners-of-hot-dogs-to-cool-first-transport-second",
          "https://pdsa.org.uk/heatstroke",
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/heatstroke-in-cats",
          "https://www.dogstrust.org.uk/dog-advice/life-with-your-dog/seasonal/hot-weather",
          "https://www.bluecross.org.uk/advice/dog/basic-first-aid-for-dogs"
        ],
        "species": "both"
      },
      {
        "id": "wound",
        "cat": "urgent",
        "level": "now",
        "title": "Wound, bite or bleeding",
        "title_nl": "Wond, beet of bloeding",
        "see": "A cut, a bite from another animal or blood. Bites are often more serious than they look and easily get infected.",
        "see_nl": "Een snee, een beet van een ander dier of bloed. Beten zijn vaak erger dan ze lijken en gaan snel ontsteken.",
        "when": "Bleeding that does not stop, bright red blood spurting out, missing skin, pale gums, weakness or collapse: go to the nearest vet now. Always have a bite checked, even a small one.",
        "when_nl": "Een bloeding die niet stopt, felrood bloed dat eruit spuit, een stuk huid weg, bleek tandvlees, zwakte of instorten: ga nu naar de dichtstbijzijnde dierenarts. Laat een beet altijd nakijken, ook een kleine.",
        "do": [
          "Look calmly for where the blood comes from. Stop if your pet might bite you.",
          "Press a clean cloth or bandage on it and keep it there.",
          "Call the vet while you keep pressing.",
          "Small wound that is not bleeding? Rinse it with lukewarm salt water: 1 teaspoon of salt in half a litre of boiled, cooled water."
        ],
        "do_nl": [
          "Zoek rustig waar het bloed vandaan komt. Stop als je dier je zou kunnen bijten.",
          "Druk er een schone doek of verband op en laat die zitten.",
          "Bel de dierenarts terwijl je blijft drukken.",
          "Kleine wond die niet bloedt? Spoel met lauw zout water: 1 theelepel zout op een halve liter gekookt en afgekoeld water."
        ],
        "dont": "Do not lift the cloth to check: the bleeding can start again. Do not rinse a wound that is bleeding heavily.",
        "dont_nl": "Haal de doek er niet af om te kijken: dan kan het opnieuw gaan bloeden. Spoel een hevig bloedende wond niet.",
        "tell": "How it happened, when, where the wound is and how much blood there was. After a bite: which animal it was.",
        "tell_nl": "Hoe het gebeurde, wanneer, waar de wond zit en hoeveel bloed er was. Bij een beet: welk dier het was.",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/medications/first-aid-for-bleeding",
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/medications/first-aid-for-bite-wounds"
        ],
        "species": "both"
      },
      {
        "id": "hit",
        "cat": "urgent",
        "level": "now",
        "title": "Fall, hit by a car or hard knock",
        "title_nl": "Val, aangereden of harde klap",
        "see": "Pain, trouble breathing, not walking normally, or nothing visible at all.",
        "see_nl": "Pijn, moeite met ademen, loopt niet normaal, of helemaal niets te zien.",
        "when": "Always call a vet after a road accident or hard knock, even without visible injuries: internal injuries may not show.",
        "when_nl": "Bel altijd een dierenarts na een aanrijding of harde klap, ook zonder zichtbare wonden: inwendig letsel zie je niet altijd.",
        "do": "Limit its movement. If it has to be moved, use a blanket, towel or board, and follow the clinic's advice.",
        "do_nl": "Beperk de beweging. Moet je dier verplaatst worden, gebruik dan een deken, handdoek of plank en volg het advies van de kliniek.",
        "dont": "Do not give painkillers or other human medicines.",
        "dont_nl": "Geef geen pijnstillers of andere medicijnen voor mensen.",
        "tell": "What happened, at what time, and whether it has eaten or drunk since.",
        "tell_nl": "Wat er gebeurde, hoe laat, en of je dier sindsdien gegeten of gedronken heeft.",
        "sources": [
          "https://www.bluecross.org.uk/advice/dog/basic-first-aid-for-dogs",
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/first-aid-for-collapsed-pets"
        ],
        "species": "both"
      },
      {
        "id": "urine",
        "cat": "urgent",
        "level": "now",
        "title": "Trying to pee but can't",
        "title_nl": "Probeert te plassen maar het lukt niet",
        "see": "Keeps trying to pee with little or nothing coming out, strains, cries, licks its back end a lot, blood in the urine, eats less, tense painful belly, vomiting, hides, low energy. Cats go to the litter tray again and again.",
        "see_nl": "Probeert steeds te plassen terwijl er weinig of niets uitkomt, perst, piept of miauwt, likt veel aan de achterkant, bloed in de plas, eet minder, gespannen pijnlijke buik, braken, verstopt zich, weinig energie. Katten gaan steeds opnieuw naar de bak.",
        "when": "Dogs and cats: this is an emergency, call your vet now. Especially serious in cats (most often male cats). Do not wait to see if it gets better.",
        "when_nl": "Hond en kat: dit is spoed, bel nu je dierenarts. Vooral bij katten (meestal katers) ernstig. Wacht niet af of het beter wordt.",
        "do": "Call and go: there are no safe home measures.",
        "do_nl": "Bellen en gaan: er zijn geen veilige maatregelen voor thuis.",
        "dont": "Do not treat it as a training problem and do not first try a new litter tray or walking routine.",
        "dont_nl": "Zie het niet als een opvoedprobleem en probeer niet eerst een andere kattenbak of uitlaatroutine.",
        "tell": "Since when it is trying, whether any urine came out and what colour, whether it vomits or eats.",
        "tell_nl": "Sinds wanneer het probeert, of er plas uitkwam en welke kleur, of het braakt of eet.",
        "sources": [
          "https://pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/blocked-bladder-in-cats",
          "https://icatcare.org/articles/soiling-indoors",
          "https://www.bluecross.org.uk/advice/dog/basic-first-aid-for-dogs"
        ],
        "species": "both"
      },
      {
        "id": "bloat",
        "cat": "urgent",
        "level": "now",
        "title": "Swollen belly, retching with nothing coming out",
        "title_nl": "Dikke buik, kokhalzen zonder resultaat",
        "see": "Your dog keeps retching but nothing comes out, often with a swollen, tight belly.",
        "see_nl": "Je hond blijft kokhalzen maar er komt niets uit, vaak met een dikke, strakke buik.",
        "when": "Call the vet now and go. It can be a twisted stomach, which is life-threatening.",
        "when_nl": "Bel nu de dierenarts en ga erheen. Het kan een maagdraaiing zijn en dat is levensgevaarlijk.",
        "do": "Call and go: there are no safe home measures.",
        "do_nl": "Bel en ga: thuis kun je niets veiligs doen.",
        "dont": "Do not wait to see if it passes.",
        "dont_nl": "Wacht niet af of het overgaat.",
        "tell": "Since when it has been retching, when it last ate and whether the belly is getting bigger.",
        "tell_nl": "Sinds wanneer je hond kokhalst, wanneer hij voor het laatst at en of de buik dikker wordt.",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/vomiting-in-dogs"
        ],
        "species": "dog"
      },
      {
        "id": "soiling",
        "cat": "home",
        "level": "soon",
        "title": "Peeing or pooping in the wrong place",
        "title_nl": "Plast of poept op de verkeerde plek",
        "see": "Your cat pees or poos outside the litter tray, again and again. Spraying (standing, squirting on walls, tail quivering) is different from peeing on the floor. Trying to pee and nothing comes out: see \"Trying to pee but can't\", that is urgent. A house-trained dog that suddenly pees indoors: see \"Drinking or peeing more than usual\".",
        "see_nl": "Je kat plast of poept buiten de bak, steeds opnieuw. Sproeien (staand, tegen muren, trillende staart) is iets anders dan op de vloer plassen. Probeert te plassen en er komt niets: zie \"Probeert te plassen maar het lukt niet\", dat is spoed. Zindelijke hond die ineens in huis plast: zie \"Drinkt of plast meer dan normaal\".",
        "when": "If it is new, book a vet visit: medical causes need to be ruled out first.",
        "when_nl": "Is het nieuw, maak dan een afspraak bij de dierenarts: eerst moeten medische oorzaken worden uitgesloten.",
        "do": "Check the litter trays: number, cleanliness, type of litter, place, open or covered. Clean spots with an enzyme cleaner.",
        "do_nl": "Controleer de kattenbakken: aantal, schoon, soort korrels, plek, open of dicht. Maak plekken schoon met een enzymreiniger.",
        "dont": "Do not punish: it makes fear and the problem worse. Avoid scented litter and strong cleaners with ammonia or phenols.",
        "dont_nl": "Niet straffen: dat maakt angst en het probleem erger. Vermijd geurkorrels en sterke schoonmaakmiddelen met ammoniak of fenolen.",
        "tell": "When it started, where it happens and what has changed at home.",
        "tell_nl": "Wanneer het begon, waar het gebeurt en wat er thuis veranderd is.",
        "sources": [
          "https://icatcare.org/articles/soiling-indoors"
        ],
        "species": "cat"
      },
      {
        "id": "vomit",
        "cat": "home",
        "level": "soon",
        "title": "Vomiting or diarrhoea",
        "title_nl": "Braken of diarree",
        "see": "Vomits, or has loose or watery poo. Once, while your pet is otherwise lively, is different from again and again.",
        "see_nl": "Braakt, of heeft dunne of waterige ontlasting. Eén keer, terwijl je dier verder fit is, is iets anders dan steeds opnieuw.",
        "when": "Call now: blood in the vomit or poo, cannot keep water down, painful belly, very drowsy, pale gums or collapse, or it may have eaten something harmful. Call today: it keeps vomiting, or lasts longer than 24 hours. Very young, old or already ill pets: always call.",
        "when_nl": "Bel nu: bloed in het braaksel of de ontlasting, houdt geen water binnen, pijnlijke buik, erg suf, bleek tandvlees of instorten, of het heeft misschien iets schadelijks gegeten. Bel vandaag: je dier blijft braken, of het duurt langer dan 24 uur. Heel jong, oud of al ziek: bel altijd.",
        "do": "Always keep fresh water available. If your pet is otherwise well: small portions of plain food, such as boiled chicken without skin or bones, and rest. Go back to the normal food slowly, over a few days.",
        "do_nl": "Zorg altijd voor vers water. Is je dier verder fit: geef kleine porties licht eten, zoals gekookte kip zonder vel en botten, en rust. Ga in een paar dagen langzaam terug naar het gewone eten.",
        "dont": "No rich or fatty food. Do not let a cat go hungry. Do not give human medicines.",
        "dont_nl": "Geen vet of machtig eten. Laat een kat niet vasten. Geef geen medicijnen voor mensen.",
        "tell": "Since when and how often, what it looks like (blood, colour, foam), what your pet ate and whether it drinks and pees. A photo helps.",
        "tell_nl": "Sinds wanneer en hoe vaak, hoe het eruitziet (bloed, kleur, schuim), wat je dier at en of het drinkt en plast. Een foto helpt.",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/vomiting-in-dogs",
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/vomiting-in-cats",
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/diarrhoea-in-dogs",
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/diarrhoea-in-cats"
        ],
        "species": "both"
      },
      {
        "id": "eating",
        "cat": "home",
        "level": "soon",
        "title": "Eating less or not at all",
        "title_nl": "Eet minder of helemaal niet",
        "see": "Eats less or leaves food, loses weight, is lethargic, drools, paws at its mouth or chews on one side, vomits or has diarrhoea, yellow gums or eyes.",
        "see_nl": "Eet minder of laat eten staan, valt af, is sloom, kwijlt, krabt aan de bek of kauwt aan één kant, braakt of heeft diarree, geel tandvlees of gele ogen.",
        "when": "Cat stops eating: call your vet for an appointment, not eating is risky for cats. Dog has eaten nothing for more than 24 hours: see a vet very quickly. Any change in eating habits is worth a check.",
        "when_nl": "Kat stopt met eten: bel je dierenarts voor een afspraak, niet eten is riskant voor katten. Hond heeft meer dan 24 uur niets gegeten: ga heel snel naar de dierenarts. Elke verandering in eetgedrag is een controle waard.",
        "do": "Keep the usual food and the usual feeding place. Note what and how much it eats.",
        "do_nl": "Houd het gewone voer en de gewone voerplek aan. Noteer wat en hoeveel je dier eet.",
        "dont": "Do not keep switching food or give human food: that can upset the stomach.",
        "dont_nl": "Wissel niet steeds van voer en geef geen mensenvoer: dat kan de maag van streek maken.",
        "tell": "Since when it eats less, what it still eats, weight loss, vomiting or diarrhoea, recent changes at home.",
        "tell_nl": "Sinds wanneer het minder eet, wat het nog wel eet, gewichtsverlies, braken of diarree, recente veranderingen thuis.",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/my-cats-not-eating",
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/my-dog-isn-t-eating-properly"
        ],
        "species": "both"
      },
      {
        "id": "thirst",
        "cat": "home",
        "level": "soon",
        "title": "Drinking or peeing more than usual",
        "title_nl": "Drinkt of plast meer dan normaal",
        "see": "Empties the water bowl faster, drinks from taps or puddles, pees more often or more, stops to pee more on walks, accidents indoors after being house-trained. In cats: more urine in the litter tray.",
        "see_nl": "Drinkbak sneller leeg, drinkt uit kranen of plassen, plast vaker of meer, stopt vaker om te plassen tijdens de wandeling, ongelukjes in huis terwijl het zindelijk was. Bij katten: meer plas in de bak.",
        "when": "Always make a vet appointment if your pet drinks or pees more than normal.",
        "when_nl": "Maak altijd een afspraak bij de dierenarts als je dier meer drinkt of plast dan normaal.",
        "do": "Always give fresh water. Measure how much it drinks in 24 hours: fill the bowl, measure what is left and subtract. If you can, collect a urine sample.",
        "do_nl": "Geef altijd vers water. Meet hoeveel je dier in 24 uur drinkt: vul de bak, meet wat er over is en trek het af. Vang zo mogelijk wat plas op.",
        "dont": "Never limit water to solve the problem.",
        "dont_nl": "Geef nooit minder water om het probleem op te lossen.",
        "tell": "How much it drinks in 24 hours and, if you have it, the urine sample. Medicines it takes.",
        "tell_nl": "Hoeveel je dier in 24 uur drinkt en, als je het hebt, de plas. Medicijnen die het krijgt.",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/is-my-dog-drinking-and-weeing-too-much",
          "https://icatcare.org/articles/increased-thirst-and-drinking"
        ],
        "species": "both"
      },
      {
        "id": "itch",
        "cat": "home",
        "level": "soon",
        "title": "Itching, or trouble with the ears",
        "title_nl": "Jeuk of last van de oren",
        "see": "Scratches, licks or bites itself more than usual, bald patches, red skin or a rash. Ears: shakes its head, or the ears are red, smelly, painful or have discharge.",
        "see_nl": "Krabt, likt of bijt zich meer dan normaal, kale plekken, rode huid of uitslag. Oren: schudt met de kop, of de oren zijn rood, ruiken, doen pijn of er komt vocht uit.",
        "when": "Make an appointment: itching rarely goes away by itself, and ear problems hurt and can cause lasting damage. Call straight away for a tilted head, loss of balance or a sudden swelling of the face or both ears.",
        "when_nl": "Maak een afspraak: jeuk gaat zelden vanzelf over, en oorproblemen doen pijn en kunnen blijvende schade geven. Bel meteen bij een scheve kop, evenwichtsverlies of een plotseling dikke snuit of dikke oren.",
        "do": "Note when it started and where it itches. Take photos of the skin or the ear.",
        "do_nl": "Noteer wanneer het begon en waar het jeukt. Maak foto's van de huid of het oor.",
        "dont": "Do not start a treatment before you know the cause. Never use a flea product for dogs on a cat.",
        "dont_nl": "Begin geen behandeling voordat je de oorzaak weet. Gebruik nooit een vlooienmiddel voor honden bij een kat.",
        "tell": "Since when, where on the body, which flea product you use and when you last gave it, and whether the food has changed.",
        "tell_nl": "Sinds wanneer, waar op het lijf, welk vlooienmiddel je gebruikt en wanneer je het voor het laatst gaf, en of het eten veranderd is.",
        "sources": [
          "https://www.pdsa.org.uk/taking-care-of-your-pet/pet-health-hub/symptoms/itchy-skin-in-dogs",
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/skin-allergies-atopic-dermatitis-in-cats",
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/itchy-ears-and-head-shaking-in-dogs",
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/ear-problems-in-cats",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ],
        "species": "both"
      },
      {
        "id": "limpcat",
        "cat": "home",
        "level": "soon",
        "title": "Limping, stiff or no longer jumping",
        "title_nl": "Mank, stijf of springt niet meer",
        "see": "Limps, moves stiffly, jumps or climbs less, walks slowly, licks one spot a lot, or has a swollen leg or joint.",
        "see_nl": "Loopt mank, beweegt stijf, springt of klimt minder, loopt langzaam, likt veel op één plek of heeft een dikke poot of een dik gewricht.",
        "when": "Sudden limp, cannot put weight on the leg or severe pain: ask for an emergency appointment. A mild limp that is not better after 24 hours, or getting stiffer: make an appointment.",
        "when_nl": "Plotseling mank, kan niet op de poot staan of veel pijn: vraag een spoedafspraak. Een beetje mank en na 24 uur niet beter, of steeds stijver: maak een afspraak.",
        "do": "Follow your vet's advice. Film how your cat walks: at the clinic it may move differently.",
        "do_nl": "Volg het advies van je dierenarts. Film hoe je kat loopt: in de praktijk beweegt hij misschien anders.",
        "dont": "Do not give painkillers for people: paracetamol is very poisonous to cats.",
        "dont_nl": "Geef geen pijnstillers voor mensen: paracetamol is erg giftig voor katten.",
        "tell": "Which leg, since when, whether it came on suddenly and whether your cat has fallen or fought.",
        "tell_nl": "Welke poot, sinds wanneer, of het plotseling begon en of je kat gevallen is of gevochten heeft.",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/limping-and-stiffness-in-cats",
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf"
        ],
        "species": "cat"
      },
      {
        "id": "tick",
        "cat": "home",
        "title": "I found a tick",
        "title_nl": "Ik vond een teek",
        "see": "A small dark lump stuck to the skin, often after a walk or time outdoors.",
        "see_nl": "Een klein donker bolletje dat vastzit in de huid, vaak na een wandeling of buiten zijn.",
        "when": "You can often remove it yourself. Do you not dare, or did a piece stay behind? Ask your vet. Also call if the spot turns red, warm or swollen, or if your pet becomes drowsy or eats less.",
        "when_nl": "Vaak kun je hem zelf weghalen. Durf je het niet, of bleef er een stukje zitten? Vraag je dierenarts. Bel ook als de plek rood, warm of dik wordt, of als je dier suf wordt of minder eet.",
        "do": [
          "Slide a tick remover under the tick, as close to the skin as possible.",
          "Twist in one direction, without pulling, until the tick lets go.",
          "Lift it away slowly.",
          "Clean the spot with warm salt water and keep an eye on your pet."
        ],
        "do_nl": [
          "Schuif een tekenhaakje onder de teek, zo dicht mogelijk bij de huid.",
          "Draai in één richting, zonder te trekken, tot de teek loslaat.",
          "Til hem rustig weg.",
          "Maak de plek schoon met warm zout water en houd je dier in de gaten."
        ],
        "dont": "Do not pull, crush or squeeze the tick: parts can stay behind in the skin.",
        "dont_nl": "Trek niet, plet niet en knijp niet in de teek: er kunnen stukjes in de huid achterblijven.",
        "tell": "When you found the tick, where on the body and what has changed since.",
        "tell_nl": "Wanneer je de teek vond, waar op het lijf en wat er sindsdien veranderd is.",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/how-to-remove-a-tick-from-a-dog-or-cat"
        ],
        "species": "both"
      },
      {
        "id": "home",
        "cat": "home",
        "level": "planned",
        "title": "Chewing, scratching or crying at home",
        "title_nl": "Slopen, krabben of veel geluid maken in huis",
        "see": "Chews or destroys things, scratches, meows or barks more than usual. A sudden change can mean pain or illness. In cats, any change in routine (hiding, sleeping or eating differently) counts.",
        "see_nl": "Knaagt of sloopt, krabt, miauwt of blaft meer dan normaal. Een plotselinge verandering kan op pijn of ziekte wijzen. Bij katten telt elke verandering in de routine (verstoppen, anders slapen of eten).",
        "when": "Sudden, lasting or risk of injury: see your vet. Do not assume it is boredom or separation anxiety. Swallowed something or chewed something toxic: see \"Possible poisoning\", that is urgent.",
        "when_nl": "Plotseling, blijvend of kans op letsel: ga naar de dierenarts. Ga er niet van uit dat het verveling of verlatingsangst is. Iets ingeslikt of op iets giftigs gekauwd: zie \"Mogelijke vergiftiging\", dat is spoed.",
        "do": "Note when it happens and what has changed (less exercise, a baby, another pet, visitors). Put valuable or dangerous things away. Offer chews, toys and activities, enough exercise and rest. Interrupt calmly and redirect.",
        "do_nl": "Noteer wanneer het gebeurt en wat er veranderd is (minder beweging, een baby, een ander dier, bezoek). Berg waardevolle of gevaarlijke spullen op. Bied kauwspullen, speelgoed en activiteiten, genoeg beweging en rust. Onderbreek rustig en leid af.",
        "dont": "Do not scold or punish. Do not expect it to pass by itself.",
        "dont_nl": "Niet mopperen of straffen. Verwacht niet dat het vanzelf overgaat.",
        "tell": "When and where it started, how often, how it developed and what changed. A video helps.",
        "tell_nl": "Wanneer en waar het begon, hoe vaak, hoe het zich ontwikkelde en wat er veranderde. Een filmpje helpt.",
        "sources": [
          "https://www.dogstrust.org.uk/dog-advice/training/unwanted-behaviours/destructive",
          "https://icatcare.org/articles/problem-behaviour-in-cats"
        ],
        "species": "both"
      },
      {
        "id": "walk",
        "cat": "walk",
        "level": "planned",
        "title": "Fear, barking or pulling on walks",
        "title_nl": "Angst, blaffen of trekken tijdens de wandeling",
        "see": "Lunges, barks, growls, snaps or pulls on the lead. Early warnings: lip licking, yawning, ears back, turning the head away, freezing, refusing treats.",
        "see_nl": "Uitvallen, blaffen, grommen, happen of trekken aan de lijn. Eerste waarschuwingen: lippen likken, gapen, oren naar achteren, kop wegdraaien, verstijven, geen snoepjes aannemen.",
        "when": "New or sudden: see your vet soon, pain can be a cause. Strong or lasting: also a qualified behaviour professional.",
        "when_nl": "Nieuw of plotseling: ga snel naar de dierenarts, pijn kan een oorzaak zijn. Heftig of blijvend: ook naar een gekwalificeerde gedragsdeskundige.",
        "do": "Increase the distance from what worries it and calmly walk away. Walk at quiet times and places, keep the lead loose, reward calm behaviour. Note what sets it off.",
        "do_nl": "Vergroot de afstand tot wat je hond spannend vindt en loop rustig weg. Wandel op rustige tijden en plekken, houd de lijn los, beloon rustig gedrag. Noteer wat het uitlokt.",
        "dont": "Do not scold, punish or intimidate. Do not force it to meet what scares it.",
        "dont_nl": "Niet mopperen, straffen of intimideren. Dwing je hond niet naar wat hem bang maakt.",
        "tell": "When it started, what sets it off, signs of pain or illness, changes in routine. A video or your notes help.",
        "tell_nl": "Wanneer het begon, wat het uitlokt, signalen van pijn of ziekte, veranderingen in de routine. Een filmpje of je notities helpen.",
        "sources": [
          "https://www.dogstrust.org.uk/dog-advice/training/unwanted-behaviours/reactive-dog"
        ],
        "species": "dog"
      },
      {
        "id": "limp",
        "cat": "walk",
        "level": "soon",
        "title": "Limping or stiff after a walk",
        "title_nl": "Mank of stijf na de wandeling",
        "see": "Holds a leg up, does not want to jump or use stairs, stiff after rest (often worse after walks), swollen leg or joint, walks slowly, licks one spot.",
        "see_nl": "Houdt een poot op, wil niet springen of traplopen, stijf na rust (vaak erger na de wandeling), gezwollen poot of gewricht, loopt langzaam, likt aan één plek.",
        "when": "Severe pain, cannot put the leg down or a serious wound: call your vet now. Any other limp or stiffness: contact your vet, dogs often hide pain.",
        "when_nl": "Veel pijn, kan de poot niet neerzetten of een ernstige wond: bel nu je dierenarts. Elke andere manke of stijve gang: neem contact op met je dierenarts, honden verbergen pijn vaak.",
        "do": "Follow your vet's advice.",
        "do_nl": "Volg het advies van je dierenarts.",
        "dont": "Do not assume it is just old age.",
        "dont_nl": "Ga er niet van uit dat het gewoon ouderdom is.",
        "tell": "Which leg, since when, whether it is worse after rest or after walks, any fall or knock.",
        "tell_nl": "Welke poot, sinds wanneer, of het erger is na rust of na de wandeling, een val of klap.",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/limping-and-stiffness-in-dogs"
        ],
        "species": "dog"
      },
      {
        "id": "pull",
        "cat": "walk",
        "level": "planned",
        "title": "Pulls on the lead",
        "title_nl": "Trekt aan de lijn",
        "see": "Pulls ahead, gets frustrated or uneasy on walks. A sudden change in how it walks, slowing down or refusing to walk is different: that needs a vet check first.",
        "see_nl": "Trekt vooruit, raakt gefrustreerd of onrustig tijdens de wandeling. Plotseling anders lopen, vertragen of weigeren te lopen is iets anders: dan eerst naar de dierenarts.",
        "when": "Sudden change or refusing to walk: see your vet. Pulling as a habit: training help from a qualified trainer.",
        "when_nl": "Plotselinge verandering of weigert te lopen: naar de dierenarts. Trekken als gewoonte: hulp van een gekwalificeerde trainer.",
        "do": "Walk at quiet times and places, keep walks short, stay calm and reward a loose lead. Use a fixed lead and a well-fitting Y-shaped harness, after getting your dog used to it.",
        "do_nl": "Wandel op rustige tijden en plekken, houd wandelingen kort, blijf rustig en beloon een losse lijn. Gebruik een vaste lijn en een goed passend Y-tuig, nadat je hond eraan gewend is.",
        "dont": "Do not scold or get angry. Avoid \"no pull\" gadgets that can cause pain or fear. Do not push a dog that refuses to walk.",
        "dont_nl": "Niet mopperen of boos worden. Vermijd \"anti-trek\"-hulpmiddelen die pijn of angst kunnen geven. Dwing een hond die niet wil lopen niet.",
        "tell": "Whether it is new or has always been so, changes in pace, when and where it happens, age of your dog.",
        "tell_nl": "Of het nieuw is of altijd al zo was, verandering in tempo, wanneer en waar het gebeurt, leeftijd van je hond.",
        "sources": [
          "https://www.dogstrust.org.uk/dog-advice/training/unwanted-behaviours/pulling-on-lead"
        ],
        "species": "dog"
      },
      {
        "id": "lost",
        "cat": "lost",
        "title": "My pet is lost",
        "title_nl": "Mijn huisdier is kwijt",
        "steps": [
          "Search your whole house first: cats squeeze into odd places. Ask neighbours to look in garages, sheds and under cars.",
          "Report it missing straight away at the registration portal where the chip is registered (you need the chip number). Vets scan found animals.",
          "Report it on Amivedi, the Dutch lost and found register for pets (amivedi.nl), and in local Facebook and neighbourhood groups.",
          "Call local vets, the animal shelter and the dierenambulance, and check the shelters regularly.",
          "Put things that smell of your pet outside (bed, food bowl, litter tray) and hang flyers at eye level in busy places.",
          "Recently moved? Your pet may go back to the old home: check there too."
        ],
        "steps_nl": [
          "Zoek eerst het hele huis door: katten kruipen in vreemde hoekjes. Vraag buren te kijken in garages, schuurtjes en onder auto's.",
          "Meld je dier meteen als vermist bij het registratieportaal waar de chip geregistreerd is (je hebt het chipnummer nodig). Dierenartsen scannen gevonden dieren.",
          "Meld het bij Amivedi, het Nederlandse register voor vermiste en gevonden huisdieren (amivedi.nl), en in lokale Facebook- en buurtgroepen.",
          "Bel dierenartsen in de buurt, het dierenasiel en de dierenambulance, en kijk regelmatig bij de asielen.",
          "Zet spullen die naar je dier ruiken buiten (mand, voerbak, kattenbak) en hang flyers op ooghoogte op drukke plekken.",
          "Pas verhuisd? Je dier kan teruggaan naar het oude huis: kijk daar ook."
        ],
        "sources": [
          "https://www.rvo.nl/onderwerpen/identificatie-en-registratie-honden/houders-van-honden",
          "https://www.amivedi.nl",
          "https://www.bnnvara.nl/kassa/artikelen/kat-of-hond-vermist-dit-kun-je-doen-als-je-huisdier-is-weggelopen"
        ],
        "species": "both"
      },
      {
        "id": "found",
        "cat": "lost",
        "title": "I found a pet",
        "title_nl": "Ik heb een huisdier gevonden",
        "steps": [
          "Animal injured or in distress: call 144 (Red een Dier).",
          "Have the chip read by a vet or the dierenambulance: the chip leads to the owner.",
          "Report it as found on Amivedi (amivedi.nl)."
        ],
        "steps_nl": [
          "Dier gewond of in nood: bel 144 (Red een Dier).",
          "Laat de chip uitlezen bij een dierenarts of de dierenambulance: via de chip vind je de eigenaar.",
          "Meld het dier als gevonden bij Amivedi (amivedi.nl)."
        ],
        "sources": [
          "https://www.utrecht.nl/wonen-en-leven/parken-en-groen/dieren/",
          "https://www.amivedi.nl"
        ],
        "species": "both"
      }
    ],
    "toxins": [
      {
        "id": "chocolate",
        "species": "both",
        "level": "now",
        "name": "Chocolate and cocoa",
        "name_nl": "Chocolade en cacao",
        "note": "The darker, the more dangerous. It can be fatal.",
        "note_nl": "Hoe donkerder, hoe gevaarlijker. Het kan dodelijk zijn.",
        "words": "chocolate chocola chocolade cacao cocoa brownie chocoladeletter hagelslag nutella bonbon",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "grapes",
        "species": "both",
        "level": "now",
        "name": "Grapes, raisins and currants",
        "name_nl": "Druiven, rozijnen en krenten",
        "note": "Also in currant buns and Christmas bread. They can damage the kidneys.",
        "note_nl": "Ook in krentenbollen, kerststol en oliebollen. Ze kunnen de nieren beschadigen.",
        "words": "grape grapes raisin raisins sultana currant currants druif druiven rozijn rozijnen krent krenten krentenbol kerststol stollen oliebol oliebollen",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "onion",
        "species": "both",
        "level": "now",
        "name": "Onion, garlic, leek and chives",
        "name_nl": "Ui, knoflook, prei en bieslook",
        "note": "The signs can appear only days later.",
        "note_nl": "De klachten kunnen pas na dagen komen.",
        "words": "onion onions garlic leek chives shallot ui uien knoflook prei bieslook sjalot sjalotten",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "xylitol",
        "species": "dog",
        "level": "now",
        "name": "Xylitol (sweetener)",
        "name_nl": "Xylitol (zoetstof)",
        "note": "In sugar-free gum and sweets, toothpaste and some peanut butters. Signs can start within half an hour. Also called birch sugar.",
        "note_nl": "In suikervrije kauwgom en snoep, tandpasta en sommige pindakaas. Klachten kunnen al na een half uur beginnen. Heet ook berkensuiker.",
        "words": "xylitol sweetener gum chewinggum toothpaste sugarfree peanutbutter birch zoetstof kauwgom tandpasta suikervrij snoep sweets candy pindakaas berkensuiker",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "alcohol",
        "species": "both",
        "level": "now",
        "name": "Alcohol",
        "name_nl": "Alcohol",
        "note": "Also in mouthwash, perfume and aftershave.",
        "note_nl": "Ook in mondwater, parfum en aftershave.",
        "words": "alcohol beer wine liquor mouthwash perfume bier wijn drank mondwater parfum",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "caffeine",
        "species": "both",
        "level": "now",
        "name": "Coffee, tea and energy drinks",
        "name_nl": "Koffie, thee en energiedrank",
        "note": "Caffeine affects the heart and can cause seizures.",
        "note_nl": "Cafeïne werkt op het hart en kan aanvallen geven.",
        "words": "coffee caffeine tea energy espresso koffie cafeine thee energiedrank koffiedik",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "macadamia",
        "species": "dog",
        "level": "call",
        "name": "Macadamia nuts",
        "name_nl": "Macadamianoten",
        "note": "Weak hind legs, vomiting and fever within 12 hours. A small amount can be enough.",
        "note_nl": "Zwakke achterpoten, braken en koorts binnen 12 uur. Een kleine hoeveelheid kan al genoeg zijn.",
        "words": "macadamia macadamianoot macadamianoten nut nuts noot noten",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "mould",
        "species": "dog",
        "level": "now",
        "name": "Mouldy food, compost or rubbish",
        "name_nl": "Beschimmeld eten, compost of afval",
        "note": "Mould toxins act fast: vomiting, trembling, seizures.",
        "note_nl": "Schimmelgif werkt snel: braken, trillen, aanvallen.",
        "words": "mouldy moldy mould mold compost rubbish garbage bin trash beschimmeld schimmel afval vuilnis gft prullenbak",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "bluecheese",
        "species": "dog",
        "level": "call",
        "name": "Blue cheese",
        "name_nl": "Blauwe kaas",
        "note": "Can cause vomiting, diarrhoea, fever and seizures.",
        "note_nl": "Kan braken, diarree, koorts en aanvallen geven.",
        "words": "cheese roquefort gorgonzola stilton kaas blauwe schimmelkaas",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "avocado",
        "species": "both",
        "level": "call",
        "name": "Avocado",
        "name_nl": "Avocado",
        "note": "Mainly vomiting and stomach pain. The stone can cause a blockage.",
        "note_nl": "Vooral braken en buikpijn. De pit kan een verstopping geven.",
        "words": "avocado guacamole",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "bones",
        "species": "dog",
        "level": "call",
        "name": "Bones",
        "name_nl": "Botten",
        "note": "They can injure the mouth and gut or get stuck. Cooked bones splinter most.",
        "note_nl": "Ze kunnen bek en darmen beschadigen of vast komen te zitten. Gekookte botten splinteren het meest.",
        "words": "bone bones rib ribs bot botten kippenbot kluif sparerib spareribs",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "pits",
        "species": "both",
        "level": "call",
        "name": "Fruit stones and corn cobs",
        "name_nl": "Fruitpitten en maiskolven",
        "note": "They can block the gut.",
        "note_nl": "Ze kunnen de darmen verstoppen.",
        "words": "peach plum pit stone corn cob perzik pruim pitten mais maiskolf",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "object",
        "species": "both",
        "level": "now",
        "name": "Toy, sock, stone or other object",
        "name_nl": "Speelgoed, sok, steen of ander voorwerp",
        "note": "It can cause a dangerous blockage, even if your pet seems fine.",
        "note_nl": "Het kan een gevaarlijke verstopping geven, ook als je dier er goed uitziet.",
        "words": "toy sock stone ball string plastic object rope speelgoed sok sokken steen stenen bal touw elastiek voorwerp",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/first-aid-for-poisons-and-toxins"
        ]
      },
      {
        "id": "salt",
        "species": "both",
        "level": "now",
        "name": "A lot of salt or sea water",
        "name_nl": "Veel zout of zeewater",
        "note": "Vomiting, diarrhoea or collapse after a day at the beach is urgent.",
        "note_nl": "Braken, diarree of instorten na een dag aan zee is spoed.",
        "words": "salt sea seawater zout zeewater zee strand",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "paracetamol",
        "species": "both",
        "level": "now",
        "name": "Paracetamol",
        "name_nl": "Paracetamol",
        "note": "Very poisonous, above all for cats: swollen head and paws, trouble breathing.",
        "note_nl": "Erg giftig, vooral voor katten: dikke kop en poten, moeite met ademen.",
        "words": "paracetamol acetaminophen panadol tylenol pijnstiller painkiller",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf"
        ]
      },
      {
        "id": "ibuprofen",
        "species": "both",
        "level": "now",
        "name": "Ibuprofen and aspirin",
        "name_nl": "Ibuprofen en aspirine",
        "note": "Find out how many tablets are missing and call.",
        "note_nl": "Kijk hoeveel tabletten er weg zijn en bel.",
        "words": "ibuprofen aspirin aspirine advil nurofen naproxen diclofenac pijnstiller painkiller",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf"
        ]
      },
      {
        "id": "medicine",
        "species": "both",
        "level": "now",
        "name": "Other medicines, vitamins and supplements",
        "name_nl": "Andere medicijnen, vitamines en supplementen",
        "note": "Made for people is not safe for pets. Keep the box at hand when you call.",
        "note_nl": "Wat voor mensen is, is niet veilig voor dieren. Houd het doosje bij de hand als je belt.",
        "words": "medicine pill pills tablet vitamin supplement antidepressant medicijn medicijnen pil pillen vitamine vitamines zalf slaappil antidepressiva",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "cannabis",
        "species": "both",
        "level": "now",
        "name": "Cannabis (weed, hash, edibles)",
        "name_nl": "Cannabis (wiet, hasj, spacecake)",
        "note": "Tell the vet honestly what it was: that speeds up the treatment.",
        "note_nl": "Vertel de dierenarts eerlijk wat het was: dan kan die sneller helpen.",
        "words": "cannabis weed marijuana hash joint edible wiet hasj hasjiesj spacecake drugs",
        "sources": [
          "https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/marijuana"
        ]
      },
      {
        "id": "nicotine",
        "species": "both",
        "level": "now",
        "name": "Vapes, cigarettes and nicotine",
        "name_nl": "Vapes, sigaretten en nicotine",
        "note": "Very poisonous, even in small amounts.",
        "note_nl": "Erg giftig, ook in kleine hoeveelheden.",
        "words": "vape cigarette nicotine tobacco sigaret sigaretten peuk tabak shag",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "permethrin",
        "species": "cat",
        "level": "now",
        "name": "Flea product for dogs (permethrin)",
        "name_nl": "Vlooienmiddel voor honden (permetrine)",
        "note": "Very dangerous for cats. Wash it off with washing-up liquid and go to the vet straight away.",
        "note_nl": "Heel gevaarlijk voor katten. Was het eraf met afwasmiddel en ga meteen naar de dierenarts.",
        "words": "flea permethrin tick pipette vlo vlooien vlooienmiddel permetrine tekenmiddel pipet vlooienband",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "rat",
        "species": "both",
        "level": "now",
        "name": "Rat or mouse poison",
        "name_nl": "Ratten- of muizengif",
        "note": "There is an antidote, but every hour counts. Take the packaging with you.",
        "note_nl": "Er is een tegengif, maar snelheid telt. Neem de verpakking mee.",
        "words": "rat mouse rodenticide poison rattengif muizengif ratten muizen gif",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "slug",
        "species": "both",
        "level": "now",
        "name": "Slug pellets",
        "name_nl": "Slakkenkorrels",
        "note": "Some kinds can be fatal within hours.",
        "note_nl": "Sommige soorten kunnen binnen enkele uren dodelijk zijn.",
        "words": "slug snail pellets slak slakken slakkengif slakkenkorrels",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "antifreeze",
        "species": "both",
        "level": "now",
        "name": "Antifreeze and screen wash",
        "name_nl": "Antivries en ruitensproeiervloeistof",
        "note": "Tastes sweet and can destroy the kidneys. Cats lick it off their paws.",
        "note_nl": "Smaakt lekker en kan de nieren verwoesten. Katten likken het van hun poten.",
        "words": "antifreeze coolant deicer screenwash antivries koelvloeistof ruitenvloeistof ruitensproeiervloeistof remvloeistof ontdooier",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "cleaning",
        "species": "both",
        "level": "now",
        "name": "Cleaning products",
        "name_nl": "Schoonmaakmiddelen",
        "note": "They can burn the skin and mouth.",
        "note_nl": "Ze kunnen huid en bek verbranden.",
        "words": "cleaner bleach detergent dishwasher descaler schoonmaakmiddel bleek bleekmiddel chloor wasmiddel vaatwastablet ontstopper ontkalker",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "battery",
        "species": "both",
        "level": "now",
        "name": "Battery",
        "name_nl": "Batterij",
        "note": "It can burn from the inside and make swallowing or breathing hard.",
        "note_nl": "Kan van binnen brandwonden geven en slikken of ademen moeilijk maken.",
        "words": "battery batteries batterij batterijen knoopcel accu",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "oils",
        "species": "cat",
        "level": "now",
        "name": "Essential oils",
        "name_nl": "Etherische olie",
        "note": "Harmful to cats, above all undiluted: vomiting, trouble breathing, seizures.",
        "note_nl": "Schadelijk voor katten, vooral onverdund: braken, moeite met ademen, aanvallen.",
        "words": "essential oil diffuser teatree eucalyptus etherische olie geurolie geurverspreider tea",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "spirit",
        "species": "both",
        "level": "now",
        "name": "White spirit and lighter fluid",
        "name_nl": "Terpentine en aanmaakvloeistof",
        "note": "Harmful if swallowed, licked, inhaled or on the skin.",
        "note_nl": "Schadelijk bij inslikken, likken, inademen of op de huid.",
        "words": "spirit turpentine lighter petrol terpentine terpentijn aanmaakvloeistof wasbenzine barbecue",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "weedkiller",
        "species": "both",
        "level": "now",
        "name": "Weed killer and other pesticides",
        "name_nl": "Onkruidverdelger en andere bestrijdingsmiddelen",
        "note": "Harmful on the skin or if swallowed, also from treated plants.",
        "note_nl": "Schadelijk op de huid of bij inslikken, ook via behandelde planten.",
        "words": "weedkiller pesticide herbicide insecticide onkruidverdelger bestrijdingsmiddel mierenlokdoos",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "algae",
        "species": "both",
        "level": "now",
        "name": "Blue-green algae",
        "name_nl": "Blauwalg",
        "note": "After swimming in or drinking green, smelly water.",
        "note_nl": "Na zwemmen in of drinken van groen, stinkend water.",
        "words": "algae bluegreen blauwalg blauwalgen algen",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf"
        ]
      },
      {
        "id": "toad",
        "species": "both",
        "level": "now",
        "name": "Toad",
        "name_nl": "Pad",
        "note": "Drooling and foaming. Rinse the mouth with plenty of water and call.",
        "note_nl": "Kwijlen en schuim op de bek. Spoel de bek met veel water en bel.",
        "words": "toad pad padden",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisons-and-hazards-for-your-pets"
        ]
      },
      {
        "id": "lily",
        "species": "cat",
        "level": "now",
        "name": "Lily",
        "name_nl": "Lelie",
        "note": "For cats one leaf can already damage the kidneys. The whole plant is dangerous.",
        "note_nl": "Voor katten kan één blaadje de nieren al beschadigen. De hele plant is gevaarlijk.",
        "words": "lily lilies lelie lelies bouquet boeket bloemen flowers",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisonous-plants"
        ]
      },
      {
        "id": "bulbs",
        "species": "both",
        "level": "now",
        "name": "Bulb flowers: tulip, daffodil, crocus, amaryllis, hyacinth",
        "name_nl": "Bolbloemen: tulp, narcis, krokus, amaryllis, hyacint",
        "note": "The bulb is the most dangerous part.",
        "note_nl": "De bol is het gevaarlijkst.",
        "words": "tulip daffodil crocus amaryllis hyacinth snowdrop bulb tulp tulpen narcis narcissen krokus hyacint sneeuwklokje bloembol bol bollen boeket bloemen flowers",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisonous-plants"
        ]
      },
      {
        "id": "xmasplants",
        "species": "both",
        "level": "now",
        "name": "Mistletoe and Christmas rose",
        "name_nl": "Maretak en kerstroos",
        "note": "A large amount can be fatal.",
        "note_nl": "Een grote hoeveelheid kan dodelijk zijn.",
        "words": "mistletoe hellebore maretak kerstroos helleborus kerstplant",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf"
        ]
      },
      {
        "id": "poinsettia",
        "species": "both",
        "level": "call",
        "name": "Poinsettia and holly",
        "name_nl": "Kerstster en hulst",
        "note": "Usually vomiting, drooling, drowsiness or diarrhoea.",
        "note_nl": "Meestal braken, kwijlen, sloomheid of diarree.",
        "words": "poinsettia holly kerstster hulst kerstplant",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisonous-plants"
        ]
      },
      {
        "id": "mushroom",
        "species": "both",
        "level": "now",
        "name": "Mushrooms and toadstools",
        "name_nl": "Paddenstoelen",
        "note": "Some kinds are fatal. Take a photo or a piece with you.",
        "note_nl": "Sommige soorten zijn dodelijk. Neem een foto of een stukje mee.",
        "words": "mushroom mushrooms toadstool fungi paddenstoel paddenstoelen",
        "sources": [
          "https://kids.licg.nl/media/4082/pas_op_giftig_voor_huisdieren_handig2_0t.pdf",
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisonous-plants"
        ]
      },
      {
        "id": "garden",
        "species": "both",
        "level": "now",
        "name": "Yew, rhododendron, azalea, oleander, foxglove, laburnum",
        "name_nl": "Taxus, rododendron, azalea, oleander, vingerhoedskruid, goudenregen",
        "note": "Poisonous garden plants. Take a photo of the plant.",
        "note_nl": "Giftige tuinplanten. Maak een foto van de plant.",
        "words": "yew rhododendron azalea oleander foxglove laburnum cotoneaster ivy laurel hydrangea larkspur ragwort chrysanthemum taxus rododendron vingerhoedskruid goudenregen dwergmispel klimop laurier laurierkers hortensia ridderspoor jacobskruiskruid lelietje chrysant plant tuinplant",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisonous-plants"
        ]
      },
      {
        "id": "trees",
        "species": "both",
        "level": "now",
        "name": "Acorns, oak and horse chestnuts",
        "name_nl": "Eikels, eik en wilde kastanjes",
        "note": "Common on autumn walks. Remove what is left lying around.",
        "note_nl": "Liggen in de herfst overal. Haal weg wat er nog ligt.",
        "words": "acorn oak chestnut conker eikel eikels eik kastanje kastanjes",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisonous-plants"
        ]
      },
      {
        "id": "house",
        "species": "both",
        "level": "now",
        "name": "House plants: dieffenbachia, dracaena, philodendron, yucca, sago palm, aloe",
        "name_nl": "Kamerplanten: dieffenbachia, dracaena, philodendron, yucca, sagopalm, aloë",
        "note": "Poisonous house plants. Take a photo of the plant.",
        "note_nl": "Giftige kamerplanten. Maak een foto van de plant.",
        "words": "dieffenbachia dumbcane dracaena cordyline philodendron yucca sago aloe spathiphyllum lepelplant houseplant plant kamerplant drakenbloedboom sagopalm vredeslelie",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisonous-plants"
        ]
      },
      {
        "id": "hogweed",
        "species": "both",
        "level": "now",
        "name": "Giant hogweed",
        "name_nl": "Reuzenberenklauw",
        "note": "The sap burns the skin and can damage the eyes. Do not touch it yourself.",
        "note_nl": "Het sap verbrandt de huid en kan de ogen beschadigen. Raak het zelf ook niet aan.",
        "words": "hogweed berenklauw reuzenberenklauw",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisonous-plants"
        ]
      },
      {
        "id": "rhubarb",
        "species": "both",
        "level": "now",
        "name": "Rhubarb leaves, and the green parts of potato and tomato",
        "name_nl": "Rabarberblad en het groen van aardappel en tomaat",
        "note": "The leaves and unripe fruit are poisonous.",
        "note_nl": "De bladeren en onrijpe vruchten zijn giftig.",
        "words": "rhubarb potato tomato rabarber aardappel aardappelen tomaat tomaten",
        "sources": [
          "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/poisonous-plants"
        ]
      }
    ]
  }
};
