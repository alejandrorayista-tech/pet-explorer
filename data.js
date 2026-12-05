/* Patunela Pet Explorer: directory data.
   Entries with "verified": false are shown with a "Not yet verified" badge.
   Cities with "demo": true are hidden from visitors unless the page is opened with ?demo=1. */
window.PE_DATA = {
  "version": "2026-12-05-1",
  "updated": "2026-12-05",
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
          "dogs": "Reported: an off-lead area near Zwartvenseweg 55d, and dog waste must be picked up.",
          "verified": false,
          "source": "",
          "reviewed": ""
        },
        {
          "id": "spoorpark",
          "name": "Spoorpark",
          "map": "mapas/spoorpark-orientativo.webp",
          "address": "Spoorpark, 5038 LS Tilburg",
          "summary": "City park.",
          "dogs": "Reported: pets are not allowed (assistance dogs excepted). An off-lead area is reported at the corner of Ringbaan West.",
          "verified": false,
          "source": "https://www.omroepbrabant.nl/nieuws/2820878/hondenverbod-in-het-tilburgse-spoorpark-wij-willen-een-schoon-park",
          "reviewed": ""
        },
        {
          "id": "het-wandelbos",
          "name": "Het Wandelbos (Stadsbos 013)",
          "map": "mapas/wandelbos-orientativo.webp",
          "address": "Stadsbos 013, Tilburg",
          "summary": "Forest park inside the Tilburg built-up area.",
          "dogs": "Reported: dogs must stay on a leash at all times, and waste must be picked up. Dogs are not allowed in the fenced playground.",
          "verified": false,
          "source": "https://stadsbos013tilburg.nl/",
          "reviewed": ""
        }
      ],
      "vets": [
        {
          "id": "anicura-tilburg",
          "name": "AniCura Dierenziekenhuis Tilburg",
          "address": "Koningsoordlaan 2, Berkel-Enschot",
          "phone": "+31 13 540 0215",
          "web": "",
          "hours": "Mon–Fri 08:30–19:00 · Sat 09:30–12:30 · Sun closed",
          "emergency": "Out-of-hours line: 013 540 0215 (same number as the clinic; from a 2019 clinic brochure, confirm before relying on it).",
          "verified": false,
          "source": "https://www.openingstijden.nl/AniCura-Dierenziekenhuis-Tilburg/Berkel-Enschot/Koningsoordlaan-2/",
          "reviewed": "2026-12-03"
        }
      ],
      "rules": [
        {
          "title": "Dogs in public parks",
          "summary": "Dogs in public parks follow the posted signs.",
          "source": "",
          "reviewed": ""
        }
      ]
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
          "address": "Between Duivelsbruglaan and Huisdreef, Breda",
          "summary": "Large historic forest with a castle next to it.",
          "dogs": "Off-leash area in the marked red zone of the north part, with a dog pond and a dog route.",
          "verified": true,
          "source": "",
          "reviewed": "2026-12-03"
        },
        {
          "id": "valkenberg",
          "name": "Stadspark Valkenberg",
          "map": "mapas/valkenberg-orientativo.webp",
          "address": "Near Breda station, Willemstraat and Kennedylaan, Breda",
          "summary": "Central city park with a large pond and the Valkenberg castle.",
          "dogs": "Dogs on leash along the marked recommended route. No dogs in the playground (Speeltuin).",
          "verified": true,
          "source": "",
          "reviewed": "2026-12-03"
        },
        {
          "id": "asterdplas",
          "name": "Asterdplas (Rietdijk fenced area)",
          "map": "mapas/asterdplas-orientativo.webp",
          "address": "Rietdijk and Kesterenlaan, Breda",
          "summary": "Park around the Asterdplas lake.",
          "dogs": "Fenced off-leash area next to the lake. No dogs on the Dagstrand beach.",
          "verified": true,
          "source": "",
          "reviewed": "2026-12-03"
        }
      ],
      "vets": [],
      "rules": []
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
          "reviewed": "2026-12-05"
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
          "reviewed": "2026-12-05"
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
          "reviewed": "2026-12-05"
        }
      ],
      "vets": [
        {
          "id": "mcd-amsterdam",
          "name": "Medisch Centrum voor Dieren (AniCura MCD)",
          "address": "Isolatorweg 45, 1014 AS Amsterdam",
          "phone": "+31 20 740 0600",
          "web": "https://mcvoordieren.nl",
          "hours": "Opening hours not confirmed: call before visiting.",
          "emergency": "Emergency clinic for evenings, nights and weekends (it covers other vets in Amsterdam). Call 020 740 0600 first.",
          "verified": false,
          "source": "https://mcvoordieren.nl/spoed/spoedkliniek/",
          "reviewed": "2026-12-05"
        }
      ],
      "rules": []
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
          "reviewed": "2026-12-05"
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
          "reviewed": "2026-12-05"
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
          "reviewed": "2026-12-05"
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
          "reviewed": "2026-12-05"
        }
      ],
      "rules": []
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
          "reviewed": "2026-12-05"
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
          "reviewed": "2026-12-05"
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
          "reviewed": "2026-12-05"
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
          "reviewed": "2026-12-05"
        }
      ],
      "rules": [
        {
          "title": "Leash and dog waste",
          "summary": "Dogs on a leash in almost the whole city, except in marked off-leash areas. Pick up dog waste everywhere, also in off-leash areas and on the beach. No dogs on playgrounds and sunbathing lawns.",
          "source": "https://www.denhaag.nl/en/nature-and-environment/rules-for-walking-dogs-and-cleaning-up-dog-poop/",
          "reviewed": "2026-12-05"
        }
      ]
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
          "reviewed": "2026-12-05"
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
          "reviewed": "2026-12-05"
        },
        {
          "id": "griftpark",
          "name": "Griftpark",
          "map": "mapas/griftpark-orientativo.webp",
          "address": "Van Swindenstraat 129, Utrecht",
          "summary": "City park in Utrecht-Noordoost.",
          "dogs": "City-wide rules apply: dogs on a leash in parks, off-leash only on signed dog play meadows, no dogs on playgrounds or in sandpits. The park page does not list dog areas; check the signs.",
          "verified": false,
          "source": "https://www.utrecht.nl/griftpark",
          "reviewed": "2026-12-05"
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
          "reviewed": "2026-12-05"
        }
      ],
      "rules": [
        {
          "title": "Leash rule",
          "summary": "Dogs on a leash in built-up areas and in municipal parks and recreation areas. Off-leash only on signed dog play meadows or off-leash areas. No dogs on playgrounds, in sandpits, on play lawns, in cemeteries or in Julianapark. Pick up dog waste.",
          "source": "https://www.utrecht.nl/hondenuitlaten/",
          "reviewed": "2026-12-05"
        }
      ]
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
          "reviewed": "2026-12-05"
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
          "reviewed": "2026-12-05"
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
          "reviewed": "2026-12-05"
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
          "reviewed": "2026-12-05"
        }
      ],
      "rules": []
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
  ]
};
