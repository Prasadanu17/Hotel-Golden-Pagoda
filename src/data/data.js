/* =========================================================
   Hotel Golden Pagoda — site content & configuration
   Edit this file to update rooms, places, contact details
   and the eZee booking engine link.
   ========================================================= */


/* ---- Site-wide configuration (client inputs) ---- */
export const config = {
  name: "Hotel Golden Pagoda",
  phone: "+91 94340 12093",
  phoneHref: "+919434012093",
  landline: "03592 206928",
  landlineHref: "+913592206928",
  whatsapp: "919434012093",
  email: "goldenpagoda@rediffmail.com",
  address: "M.G. Marg, Gangtok, Sikkim 737101, India",
  mapQuery: "Hotel Golden Pagoda, MG Marg, Gangtok, Sikkim",
  /* eZee PMS booking engine — replace with the hotel's live URL.
     Parameter names are set here so dates carry over to eZee. */
  booking: {
    url: "https://live.ipms247.com/booking/book-rooms-hotelgoldenpagoda",
    checkInParam: "arrival",
    checkOutParam: "departure",
    adultsParam: "adults"
  },
  socials: { instagram: "#", facebook: "#", tripadvisor: "#", google: "#" }
};

/* ---- Local photography assets ---- */
export const img = src => src;

export const photos = {
  // Districts
  gangtokDist: "/eastSikkimPhoto/Do-Drul-Chorten.webp",
  manganDist: "/northSikkimPhoto/thangu-valley.webp",
  namchiDist: "/southSikkimPhoto/ravangla-buddha-park.webp",
  gyalshingDist: "/westSikkimPhoto/pemayangtse-monastery.webp",
  pakyongDist: "/eastSikkimPhoto/Thambi-Viewpoint.webp",
  sorengDist: "/westSikkimPhoto/Soreng.webp",

  // Gangtok & Pakyong places
  mgMarg: "/eastSikkimPhoto/mg-marg.webp",
  orchidarium: "/eastSikkimPhoto/orchidarium.webp",
  hotelExterior: "/hotel/facade/IMG_6854.webp",
  rumtek: "/eastSikkimPhoto/rumtek-monastery.webp",
  enchey: "/eastSikkimPhoto/Enchey-Monastery.webp",
  tsomgo: "/eastSikkimPhoto/tsomgo-lake.webp",
  nathula: "/eastSikkimPhoto/nathula-pass.webp",
  tibetology: "/eastSikkimPhoto/Tibetology-Institute.webp",
  fambongLho: "/eastSikkimPhoto/Fambong-Lho-Sanctuary.webp",
  tashiView: "/eastSikkimPhoto/tashi-view-point.webp",
  banjhakri: "/eastSikkimPhoto/banjhakiri-falls.webp",
  zuluk: "/eastSikkimPhoto/Zuluk.webp",
  thambi: "/eastSikkimPhoto/Thambi-Viewpoint.webp",
  gnathang: "/eastSikkimPhoto/Gnathang-Valley.webp",
  kupupLake: "/eastSikkimPhoto/kupup_lake.webp",
  pastanga: "/eastSikkimPhoto/Pastanga.webp",
  menmecho: "/eastSikkimPhoto/Menmecho-Lake.webp",

  // Mangan places
  yumthang: "/northSikkimPhoto/yumthang-valley.webp",
  gurudongmar: "/northSikkimPhoto/gurudongmar-lake.webp",
  lachung: "/northSikkimPhoto/Lachung-Monastery.webp",
  zeroPoint: "/northSikkimPhoto/zero-point.webp",
  singhik: "/northSikkimPhoto/Singhik.webp",
  nagaFalls: "/northSikkimPhoto/Naga-Falls.webp",
  shingba: "/northSikkimPhoto/Shingba-Sanctuary.webp",

  // Namchi places
  charDham: "/southSikkimPhoto/char-dham.webp",
  samdruptse: "/southSikkimPhoto/Samdruptse-Hill.webp",
  temi: "/southSikkimPhoto/temi-tarku.webp",
  buddhaPark: "/southSikkimPhoto/ravangla-buddha-park.webp",
  tendong: "/southSikkimPhoto/Damthang.webp",
  maenam: "/southSikkimPhoto/Maenam-Hill.webp",

  // Gyalshing & Soreng places
  pemayangtse: "/westSikkimPhoto/pemayangtse-monastery.webp",
  rabdentse: "/westSikkimPhoto/rabdentse-ruins.webp",
  pelling: "/westSikkimPhoto/Sangachoeling-Monastery.webp",
  pellingSkywalk: "/westSikkimPhoto/Pelling.webp",
  khecheopalri: "/westSikkimPhoto/khecheopalri-lake.webp",
  yuksom: "/westSikkimPhoto/Norbugang-Throne.webp",
  kanchenjungaFalls: "/westSikkimPhoto/Kanchenjunga-Falls.webp",
  barsey: "/westSikkimPhoto/Varsey-Sanctuary.webp",
  hilley: "/westSikkimPhoto/Singalila-Park.webp",
  rinchenpong: "/westSikkimPhoto/Rinchenpong.avif",
  chakung: "/westSikkimPhoto/Chakung-Temple.webp",
  sorengTown: "/westSikkimPhoto/Soreng.webp",
  kaluk: "/westSikkimPhoto/Kaluk.webp"
};

/* ---- Rooms (4 categories) ---- */
export const rooms = [
  {
    slug: "king-large",
    name: "King Large Room",
    tag: "Most Spacious",
    short: "Generously proportioned interiors with parquet floors, a lounge seating corner and wide curtained windows just above M.G. Marg.",
    long: "Our King Large Rooms offer the most floor space in the house — pairing warm parquet wood flooring and handcrafted detailing with a dedicated seating corner, coffee table, tea kettle station and modern glass-enclosed shower bathroom. Ideal for couples and families wanting extra room to relax after exploring Sikkim.",
    size: "Spacious", bed: "King Bed", guests: "2 Adults + 1 Child", view: "City / Promenade",
    photos: [
      "/hotel/king-large/IMG_4827.webp",
      "/hotel/king-large/IMG_4832.webp",
      "/hotel/king-large/IMG_4840.webp",
      "/hotel/king-large/IMG_4841.webp",
      "/hotel/king-large/IMG_7044.webp",
      "/hotel/king-large/IMG_7208.webp"
    ],
    amenities: ["wifi", "tv", "kettle", "heater", "bath", "safe", "towel", "phone", "service", "sofa"],
    facilities: ["Lounge seating corner", "Parquet wooden flooring", "Glass-enclosed hot-water shower", "Tea & coffee kettle station", "Daily housekeeping & room service", "Luggage rack & full wardrobe"]
  },
  {
    slug: "king",
    name: "King Room",
    tag: "Most Booked",
    short: "Warm wooden wainscoting, a sunlit lattice-window armchair corner and a plush king bed for restful mountain nights.",
    long: "Designed around rich timber accents and soft natural light, our King Rooms feature a comfortable king bed, an inviting window-side lounge chair with coffee table, wardrobe storage and a crisp en-suite bathroom with hot-water geyser and glass shower enclosure.",
    size: "Generous", bed: "King Bed", guests: "2 Adults + 1 Child", view: "City / Hills",
    photos: [
      "/hotel/king/IMG_7059.webp",
      "/hotel/king/IMG_7078.webp",
      "/hotel/king/IMG_7067.webp",
      "/hotel/king/IMG_7087.webp",
      "/hotel/king/IMG_6992.webp",
      "/hotel/king/IMG_6995.webp"
    ],
    amenities: ["wifi", "tv", "kettle", "heater", "bath", "safe", "towel", "phone", "service"],
    facilities: ["Window-side armchair & table", "Parquet wooden flooring", "Tea & coffee kettle station", "Glass-enclosed hot-water shower", "Daily housekeeping & room service", "Room heater in winter"]
  },
  {
    slug: "queen",
    name: "Queen Room",
    tag: "Bright & Airy",
    short: "Sun-filled corners with wooden ceiling beams, a cosy café-table nook and windows looking out over Gangtok's rooftops.",
    long: "Our Queen Rooms combine bright Himalayan daylight with warm timber beams and tailored furnishings. Enjoy morning tea at your window-side café table overlooking Gangtok's hillside architecture before stepping down to M.G. Marg.",
    size: "Classic", bed: "Queen Bed", guests: "2 Adults", view: "Town / Rooftops",
    photos: [
      "/hotel/queen/IMG_7215.webp",
      "/hotel/queen/IMG_7029.webp",
      "/hotel/queen/IMG_7222.webp",
      "/hotel/queen/IMG_7224.webp",
      "/hotel/queen/IMG_7208.webp"
    ],
    amenities: ["wifi", "tv", "kettle", "heater", "shower", "safe", "towel", "phone", "service"],
    facilities: ["Hillside & rooftop window views", "Window-side table & seating", "Tea & coffee kettle station", "Hot & cold running water", "Daily housekeeping & room service", "Room heater in winter"]
  },
  {
    slug: "standard",
    name: "Standard Room",
    tag: "Cosy Stay",
    short: "Warm timber-paneled charm, bright morning sun and every essential comfort right at the heart of M.G. Marg.",
    long: "Compact, sunlit and thoughtfully laid out, our Standard Rooms are ideal for solo travellers and couples who spend their days out in Gangtok and Sikkim. Features warm timber-paneled walls, a window seating nook, dressing mirror and a fresh modern shower room.",
    size: "Cosy", bed: "Double Bed", guests: "2 Adults", view: "City / Courtyard",
    photos: [
      "/hotel/standard/IMG_7180.webp",
      "/hotel/standard/IMG_7154.webp",
      "/hotel/standard/IMG_7167.webp",
      "/hotel/standard/IMG_7177.webp",
      "/hotel/standard/IMG_7158.webp",
      "/hotel/standard/IMG_7164.webp"
    ],
    amenities: ["wifi", "tv", "kettle", "heater", "shower", "towel", "phone", "service"],
    facilities: ["Timber-paneled headboard", "Dressing mirror & window table", "Glass-partition hot-water shower", "Daily housekeeping", "Room service", "Room heater in winter"]
  }
];

export const amenityLabels = {
  wifi: "Free high-speed Wi-Fi", tv: "Smart LED TV", kettle: "Tea & coffee maker", heater: "Room heater",
  shower: "Hot-water shower", bath: "Premium bathroom", safe: "In-room safe", towel: "Fresh linen & towels",
  phone: "Intercom", service: "Room service", minibar: "Minibar", view: "Mountain views",
  sofa: "Living lounge", robe: "Bathrobes & slippers", desk: "Work desk"
};

/* ---- Explore Sikkim: 6 districts ---- */
export const categories = ["Spiritual", "Heritage", "Wildlife", "Nature", "Alpine", "Adventure", "Village", "Town"];

export const districts = [
  {
    slug: "gangtok",
    name: "Gangtok",
    region: "East Sikkim",
    hq: "Gangtok",
    photo: "gangtokDist",
    hero: "tsomgo",
    distance: "0 km (M.G. Marg)",
    travelTime: "0 – 2.5 hrs local circuits",
    altitude: "1,650 – 4,310 m",
    bestFor: "Monasteries, lakes, city life",
    bestSeasonShort: "Mar – May & Oct – Dec",
    bestSeason: "March to May brings mild spring days (12 °C – 22 °C) and orchids at Ridge Park; October to mid-December offers crystal-clear Kangchenjunga horizons, Dasain/Tihar lights and the M.G. Marg Winter Carnival. Snow blankets Tsomgo and Nathu La from mid-December through March.",
    permitTone: "warn",
    permitBadge: "Town: Free · Tsomgo/Nathu La: PAP",
    permit: "Indian nationals need no permit for Gangtok town, Rumtek, Enchey or Tashi View Point. Protected Area Permits (PAP) are required for Tsomgo Lake and Nathu La Pass (Nathu La is open to Indian nationals only on select days, requiring original Voter ID / Passport / Driving Licence and 2 passport photos submitted at least 24 hours ahead via a registered operator). Foreign nationals require their Sikkim RAP/ILP plus PAP for Tsomgo Lake and are not permitted at Nathu La.",
    stayPlanShort: "2 – 3 Days",
    stayPlan: "Ideal 2–3 night base right at Hotel Golden Pagoda on M.G. Marg",
    howToReach: "Gangtok sits roughly 124 km (4–5 hrs) from Bagdogra Airport (IXB) and 120 km from New Jalpaiguri Railway Station (NJP) via NH-10, or about 30 km (≈ 1 hr) from Pakyong Airport (PYG). Vehicles drop guests just outside the pedestrian-only M.G. Marg promenade, a short walk from our lobby; local taxis and the Deorali Ropeway (≈ 2 km) cover city viewpoints.",
    intro: "Sikkim's capital is a ridge-top city of monasteries, viewpoints and lively bazaars — with the high-altitude lakes and passes of the Indo-China border only a couple of hours' drive away. M.G. Marg, where our hotel stands, is its beating heart.",
    overview: "Straddling a forested Himalayan ridge at 1,650 m, Gangtok seamlessly blends state capital energy with quiet monastic heritage. Step outside Hotel Golden Pagoda onto car-free M.G. Marg to browse Sikkimese handicrafts, sip Temi first-flush tea or walk down to Lal Bazaar — then spend your mornings among 200-year-old prayer wheels, museum thangka collections and high mountain passes along Jawaharlal Nehru Marg topping 4,300 m.",
    highlights: [
      ["compass", "Pedestrian M.G. Marg", "Cafés, boutiques, evening benches and Lal Bazaar produce stalls within a 5-minute walk of our hotel door."],
      ["temple", "Centuries-Old Monasteries", "Visit Rumtek, Enchey Monastery and the world-renowned Namgyal Institute of Tibetology in Deorali."],
      ["mountain", "Alpine Border Passes", "Climb from 1,650 m pine slopes to glacial Tsomgo Lake (3,753 m) and historic Nathu La (4,310 m)."],
      ["leaf", "Orchids & Valley Panoramas", "Explore Ridge Park's Orchidarium (≈ 1.5 km) and watch sunrise over Kangchenjunga from Tashi View Point."]
    ],
    itinerary: [
      "Day 1 · Town, Orchids & Culture: Early sunrise at Tashi View Point (≈ 8 km), Enchey Monastery (≈ 3 km), Orchidarium (≈ 1.5 km), Namgyal Institute of Tibetology (≈ 2.5 km) & Banjhakri Falls (≈ 7 km), ending on M.G. Marg.",
      "Day 2 · Tsomgo & Nathu La Excursion: 7:00 am permitted local taxi up JN Marg to Tsomgo Lake (≈ 39 km · 3,753 m) and Nathu La Pass (≈ 56 km · 4,310 m), returning by late afternoon.",
      "Day 3 · Rumtek & Forest Ridges: Morning cross-valley drive to Rumtek Monastery (≈ 24 km) or nature walk inside Fambong Lho Wildlife Sanctuary (≈ 22 km) before your rooftop sunset dinner."
    ],
    tips: [
      ["Start early for Tsomgo & Nathu La", "Ridge clouds roll in quickly after midday. Departing around 7:00 am gives clearer lake reflections and smoother convoy movement."],
      ["Carry original Voter ID or Passport", "PAN cards are not accepted at high-pass check-posts, and Aadhaar alone is often declined — keep original Voter ID, Passport or Driving Licence plus 2 photos ready a day prior."],
      ["Walk the town centre", "M.G. Marg, Ridge Park, Orchidarium and Lal Bazaar lie along pedestrian walkways and short loops — wear comfortable walking shoes."],
      ["Layer up for JN Marg", "Even when Gangtok feels pleasant at 18 °C, Tsomgo and Nathu La remain freezing and windy, with winter snow closures possible."]
    ]
  },
  {
    slug: "mangan",
    name: "Mangan",
    region: "North Sikkim",
    hq: "Mangan",
    photo: "manganDist",
    hero: "zeroPoint",
    distance: "≈ 68 km",
    travelTime: "2.5 hrs to Mangan · 5 – 6 hrs to Lachung",
    altitude: "956 – 5,430 m",
    bestFor: "Snow, glacial lakes, valleys",
    bestSeasonShort: "Mar – May & Oct – Feb",
    bestSeason: "Spring (Mar – May) carpets Yumthang Valley and Shingba Sanctuary in crimson and pink rhododendrons; October to November brings crisp blue skies over 5,000 m peaks; mid-December through February turns Lachung, Yumthang and Zero Point into deep snowfields.",
    permitTone: "req",
    permitBadge: "Protected Area Permit (PAP)",
    permit: "All visitors require a Protected Area Permit arranged through a registered Sikkim tour operator in a permitted local vehicle using original Voter ID / Passport / Driving Licence (Aadhaar alone and PAN cards are declined) and passport photos submitted at least 24 hours in advance. Foreign nationals require a PAP in groups of 2 or more for Lachung/Yumthang and are currently not permitted at Gurudongmar Lake.",
    stayPlanShort: "2 – 3 Days",
    stayPlan: "Overnight North circuit from Gangtok — leave extra luggage at Hotel Golden Pagoda",
    howToReach: "Take the North Sikkim Highway (via Kabi or the Singtam–Dikchu corridor) to Mangan HQ (≈ 68 km) alongside steep Teesta gorges and Naga Falls (≈ 82 km) to Chungthang, where the road forks toward Lachung / Yumthang (≈ 120 – 167 km) and Lachen / Gurudongmar (≈ 175 km).",
    intro: "The wild north — home to the Lepcha heartland of Dzongu, the rhododendron-filled Yumthang Valley and the sacred, high-altitude Gurudongmar Lake. Travel here is by permit with registered local operators.",
    overview: "Spanning Sikkim's largest and least populated region, Mangan climbs rapidly from misty cardamom terraces and the protected Lepcha valley of Dzongu (956 m) into high alpine deserts above 5,000 m. Mountain villages like Lachung still govern themselves through the centuries-old Dzumsa council, while Yumthang, Shingba Sanctuary and Zero Point deliver Sikkim's grandest glacial valleys and winter snowscapes.",
    highlights: [
      ["snow", "Snowfields at Zero Point", "Stand where the motorable road ends at Yumesamdong (4,724 m) surrounded by glaciers and high ridges."],
      ["mountain", "Sacred Gurudongmar Lake", "At ≈ 5,430 m, one of the highest alpine lakes in the world, revered by Buddhists, Sikhs and Hindus."],
      ["leaf", "Yumthang & Shingba Blooms", "Spring primulas, alpine hot springs and dozens of wild rhododendron species lining the Lachung Chu."],
      ["home", "Dzongu & Dzumsa Culture", "Traditional wooden mountain homes, apple orchards and indigenous Lepcha & Lachenpa/Lachungpa heritage."]
    ],
    itinerary: [
      "Day 1 · Gangtok to Lachung: Early departure north via Mangan (≈ 68 km), Singhik & Dzongu Viewpoint (≈ 72 km) and Naga Falls (≈ 82 km), reaching Lachung (≈ 120 km) before evening.",
      "Day 2 · Yumthang & Zero Point: Morning drive through Shingba Rhododendron Sanctuary (≈ 138 km) to Yumthang Valley (≈ 144 km · 3,564 m) and Zero Point (≈ 167 km · 4,724 m), returning toward Gangtok or transferring to Lachen.",
      "Day 3 · Gurudongmar Lake Extension: With a night halt in Lachen, make the pre-dawn climb to Gurudongmar Lake (≈ 175 km · 5,430 m) and descend early before afternoon winds."
    ],
    tips: [
      ["Leave single-use plastic behind", "Plastic water bottles are banned past Chungthang — carry reusable steel or insulated bottles and refill at homestays and hotels."],
      ["Respect high altitude", "Stay hydrated, avoid alcohol, eat light meals and spend a brief, calm visit at Gurudongmar (5,430 m) before descending."],
      ["Carry sufficient cash", "ATMs are rare beyond Mangan and card networks rarely work in Lachung, Yumthang or Lachen."],
      ["Check Live Conditions daily", "Permits past Chungthang depend on real-time road and weather clearances from Sikkim Police and BRO."]
    ]
  },
  {
    slug: "namchi",
    name: "Namchi",
    region: "South Sikkim",
    hq: "Namchi",
    photo: "namchiDist",
    hero: "charDham",
    distance: "≈ 78 km",
    travelTime: "2.5 – 4 hrs from M.G. Marg",
    altitude: "1,315 – 3,234 m",
    bestFor: "Pilgrim sites, tea gardens",
    bestSeasonShort: "Year-round · Peak Oct – May",
    bestSeason: "South Sikkim enjoys milder winters than northern valleys. October to December and March to May offer bright Kangchenjunga panoramas across Buddha Park and Samdruptse; June to September turns Temi's tea slopes a vivid monsoon emerald.",
    permitTone: "ok",
    permitBadge: "No special permit (Indians)",
    permit: "Indian nationals need no permit anywhere in Namchi district. Foreign nationals visit using their standard Sikkim RAP/ILP (available free at Rangpo or Melli entry check-posts or tourism offices).",
    stayPlanShort: "1 – 2 Days",
    stayPlan: "Easy full-day loop from Hotel Golden Pagoda or overnight Ravangla/Namchi stay",
    howToReach: "Smooth, paved mountain highways leave Gangtok south via Singtam and Tarku directly to Temi Tea Garden (≈ 47 km), Ravangla (≈ 65 km) and Namchi town (≈ 78 km). Also links via Melli for arrivals from Bagdogra and NJP.",
    intro: "Sikkim's sunny south is a land of giant statues, sweeping views and the state's only tea estate at Temi. Easy roads and pleasant weather make it a perfect two-day loop from Gangtok.",
    overview: "Warmer and gentler in terrain than the alpine north, South Sikkim pairs expansive ridge-top viewpoints with two of the state's best-known cultural and spiritual towns: Namchi and Ravangla. Between the terraced rows of Sikkim's sole organic tea garden at Temi lie towering landmarks like Char Dham and Samdruptse, quiet Buddhist gardens at Tathagata Tsal and ancient Lepcha & forest trails across Tendong and Maenam hills.",
    highlights: [
      ["leaf", "Temi Tea Garden", "Sikkim's only organic tea estate (≈ 47 km) — walk mist-kissed slopes and taste delicate first-flush brews."],
      ["temple", "Char Dham & Samdruptse", "Visit Solophok Hill's sacred four-dham replicas (≈ 78 km) and Guru Padmasambhava's giant hilltop statue (≈ 73 km)."],
      ["compass", "Buddha Park, Ravangla", "Manicured lakeside grounds around the gleaming Tathagata Tsal statue framing the distant snow range."],
      ["paw", "Tendong & Maenam Forests", "Lush oak and rhododendron reserves harbouring red pandas, barking deer and over 200 bird species."]
    ],
    itinerary: [
      "Morning · Tea Estates: Depart M.G. Marg by 8:00 am via Singtam to Temi Tea Garden (≈ 47 km) for plantation walks and a fresh cup at the tea parlour.",
      "Midday · Ravangla Serenity: Continue up to Buddha Park in Ravangla (≈ 65 km) for lunch and panoramic views north toward Kangchenjunga.",
      "Afternoon · Namchi Landmarks: Tour Samdruptse (≈ 73 km) and Char Dham (≈ 78 km) before returning to Gangtok, or stay overnight to hike Tendong Hill (≈ 64 km to Damthang + 6 km trek) or Maenam (+ 12 km trek)."
    ],
    tips: [
      ["Combine with airport arrival or exit", "Because Namchi sits close to Melli on the Siliguri approach, it makes a scenic en-route stop without backtracking."],
      ["Check Temi factory timings", "Weekday mornings and early afternoons during plucking months are best if you want to see indoor tea processing."],
      ["Pack comfortable walking shoes", "Char Dham, Samdruptse and Buddha Park all involve wide staircases and terraced hillside walkways."],
      ["Reliable monsoon choice", "When extreme weather closes high northern passes, lower-altitude South Sikkim routes stay largely navigable and green."]
    ]
  },
  {
    slug: "gyalshing",
    name: "Gyalshing",
    region: "West Sikkim",
    hq: "Gyalshing",
    photo: "gyalshingDist",
    hero: "pellingSkywalk",
    distance: "100 – 125 km",
    travelTime: "4 – 5 hrs from M.G. Marg",
    altitude: "1,600 – 2,150 m",
    bestFor: "Kangchenjunga views, history",
    bestSeasonShort: "Mar – May & Oct – Dec",
    bestSeason: "October to mid-December and March to May offer clean dawn horizons looking straight onto the Kangchenjunga massif from Pelling and Pemayangtse. Spring and October are prime trekking months out of Yuksom.",
    permitTone: "ok",
    permitBadge: "No permit (Trek permit at Yuksom)",
    permit: "Indian nationals need no permit for Gyalshing, Pelling, Pemayangtse, Rabdentse or Khecheopalri Lake. Foreign nationals travel with their standard Sikkim RAP/ILP. High-altitude treks into Khangchendzonga National Park (Dzongri / Goecha La from Yuksom) require official trekking permits via a registered agency.",
    stayPlanShort: "2 – 3 Days",
    stayPlan: "Classic 2-night West Sikkim extension paired with Gangtok",
    howToReach: "Drive west from Gangtok via Singtam, Ravangla and Legship along the Rangit river to Gyalshing (also spelled Geyzing — ≈ 105 km, or up to ≈ 125 km via Jorethang), the district hub for Pelling (≈ 115 km), or approach via Jorethang from NJP / Bagdogra.",
    intro: "The cradle of Sikkim's history — Yuksom saw the coronation of the first Chogyal in 1642. Today Pelling and Gyalshing offer some of the finest close-up views of Kangchenjunga anywhere.",
    overview: "No district captures Sikkim's royal and spiritual roots quite like Gyalshing. In historic Yuksom in 1642, three learned lamas crowned Sikkim's first Chogyal beneath towering pines — before the capital moved to Rabdentse beside Pemayangtse Monastery. Modern Pelling places visitors directly across the valley from Mt. Kangchenjunga, surrounded by glacial falls, India's first glass skywalk and sacred Khecheopalri Lake.",
    highlights: [
      ["building", "Three Royal & Monastic Icons", "Walk Rabdentse's mossy ruins (≈ 112 km), Pemayangtse Monastery (≈ 113 km) and historic Sanga Choeling."],
      ["mountain", "Pelling Skywalk & Kangchenjunga", "Step onto India's first glass skywalk leading to the soaring Chenrezig statue facing the snow range."],
      ["temple", "Sacred Khecheopalri Lake", "Forest-ringed wish-fulfilling lake sacred to both Buddhists and Hindus, where prayer flags line a quiet pier."],
      ["compass", "1642 Coronation Site at Yuksom", "Home to Norbugang Coronation Throne (≈ 123 km) and the trailhead for the legendary Goecha La trek."]
    ],
    itinerary: [
      "Day 1 · Gangtok to Pelling Ridge: Morning scenic drive via Ravangla to Gyalshing, exploring Rabdentse Ruins (≈ 112 km) and Pemayangtse Monastery (≈ 113 km) before dusk.",
      "Day 2 · Dawn Peaks, Skywalk & Sacred Lake: Watch sunrise illuminate Kangchenjunga, visit Pelling Skywalk (≈ 117 km), stop at Kanchenjunga Falls (≈ 138 km) and spend a calm afternoon at Khecheopalri Lake (≈ 142 km).",
      "Day 3 · Yuksom Heritage Trail: Visit Sikkim's first capital at Yuksom (≈ 123 km) to see Norbugang Throne before heading back to Gangtok or down toward NJP."
    ],
    tips: [
      ["Set a dawn alarm in Pelling", "Mountain light hits Kangchenjunga clearest between sunrise and 7:30 am before valley clouds begin rising."],
      ["Budget a full travel half-day", "Allow 4–5 hours each way from Gangtok with tea breaks along the Rangit gorge and Ravangla bends."],
      ["Follow lake & monastery customs", "Remove footwear along the Khecheopalri prayer jetty and walk clockwise around stupas at Pemayangtse."],
      ["Book treks through Yuksom operators", "Overnight treks toward Dzongri and Goecha La require certified guides, forest passes and pre-arranged logistics."]
    ]
  },
  {
    slug: "pakyong",
    name: "Pakyong",
    region: "East Sikkim",
    hq: "Pakyong",
    photo: "pakyongDist",
    hero: "pakyongDist",
    distance: "30 – 35 km",
    travelTime: "1 – 1.5 hrs to Pakyong · 3.5 – 4.5 hrs to Zuluk",
    altitude: "1,400 – 4,115 m",
    bestFor: "Old Silk Route, alpine lakes",
    bestSeasonShort: "Oct – Nov & Jan – Apr",
    bestSeason: "October to November brings crisp visibility over the Zuluk zig-zags and golden Gnathang plateau; January through April blankets the upper Silk Route in winter snow; April to May brings warm village blooms in Pastanga.",
    permitTone: "warn",
    permitBadge: "Pastanga: Free · Zuluk: Rongli Permit",
    permit: "Pakyong town, Airport (PYG) and Pastanga village require no permits for Indian nationals. Driving the Old Silk Route corridor (Zuluk, Thambi View Point, Gnathang Valley, Kupup and Menmecho) requires a Protected Area Permit issued from Rongli SDM office or via a registered tour operator using original ID & photos (restricted for foreign nationals past Rongli).",
    stayPlanShort: "1 – 2 Days",
    stayPlan: "Half-day eco-village escape (Pastanga) or 2-day Old Silk Route circuit",
    howToReach: "Pakyong (≈ 30 – 35 km, 1–1.5 hrs) and Pastanga eco-village (≈ 28 km) lie south-east of M.G. Marg via Ranipool. For the Old Silk Route, continue via Rorathang to Rongli permit check-post before climbing Zuluk's hair-pin loops (≈ 92 km) toward Gnathang (≈ 118 km) and Kupup (≈ 64 km via JN Marg).",
    intro: "A scenic eastern Sikkim district known for its hilltop greenfield airport, quiet eco-villages like Pastanga and the high-altitude Old Silk Route drives through Zuluk, Kupup and Gnathang.",
    overview: "Formed as a dedicated East Sikkim district, Pakyong offers two contrasting moods within an hour of Gangtok. Its lower hills host welcoming Rai and Lepcha agro-villages such as Pastanga amid terraced rice, ginger and cardamom farms — while its eastern heights preserve the fabled 32 hair-pin bends of the ancient Kalimpong–Tibet Silk Route rising through Zuluk, Thambi View Point, Gnathang and elephant-shaped Kupup Lake.",
    highlights: [
      ["car", "32 Bends of Zuluk", "Iconic serpentine mountain tarmac curling up steep ridges along the historic Indo-Tibet trade corridor."],
      ["view", "Thambi View Point & Gnathang", "Sunrise above sea-of-clouds vistas overlooking Zuluk's loops and the high Gnathang plateau (4,115 m)."],
      ["mountain", "Kupup & Menmecho Lakes", "High alpine lakes near Jelep La — elephant-shaped Kupup (3,962 m) and quiet Menmecho (3,800 m)."],
      ["leaf", "Pastanga Eco-Tourism", "Calm village homestays, cardamom groves and forest walks only ≈ 28 km from M.G. Marg."]
    ],
    itinerary: [
      "Half-Day Eco-Trip · Pastanga Village: Drive 1 hour from M.G. Marg to Pastanga (≈ 28 km) for terraced cardamom walks, rural hospitality and birding.",
      "2-Day Old Silk Route Loop: Day 1 drive Gangtok → Rongli (permits) → Zuluk (≈ 92 km · 2,895 m) with homestay dinner. Day 2 pre-dawn climb to Thambi View Point (≈ 106 km · 3,410 m), Gnathang Valley (≈ 118 km · 4,115 m) & Kupup Lake (≈ 64 km) returning via JN Marg."
    ],
    tips: [
      ["Acclimatise at Zuluk or Padamchen", "Sleeping lower before ascending early morning to Gnathang (4,115 m) helps avoid high-altitude fatigue."],
      ["Secure Rongli permits before departure", "Ask our travel desk or a registered agent to arrange Rongli paperwork beforehand so you clear check-posts smoothly."],
      ["Carry cash, fuel & warm windproofs", "Shops, pharmacies and ATMs are scarce beyond Rongli, and ridges above Thambi get bitterly windy before dawn."],
      ["Reach Thambi early for sunrise", "Clear light over all 32 hair-pin loops and distant peaks lasts briefly around sunrise before clouds gather."]
    ]
  },
  {
    slug: "soreng",
    name: "Soreng",
    region: "West Sikkim",
    hq: "Soreng",
    photo: "sorengDist",
    hero: "barsey",
    distance: "≈ 100 km",
    travelTime: "3.5 – 4.5 hrs from M.G. Marg",
    altitude: "1,315 – 3,048 m",
    bestFor: "Rhododendrons, quiet villages",
    bestSeasonShort: "Late Mar – May & Oct – Dec",
    bestSeason: "Late March to May transforms Barsey Sanctuary's 4 km forest walk into a blaze of scarlet, pink and white rhododendrons; October to December brings clear autumn sunrises over Kangchenjunga from quiet village balconies in Rinchenpong and Kaluk.",
    permitTone: "ok",
    permitBadge: "No permit (Sanctuary pass at Hilley)",
    permit: "Indian nationals need no permit anywhere in Soreng district. Only a standard forest entry ticket is required at the Hilley gate to walk the 4 km trail into Barsey Rhododendron Sanctuary. Foreign nationals enter using their Sikkim RAP/ILP.",
    stayPlanShort: "1 – 2 Days",
    stayPlan: "Peaceful village & rhododendron sanctuary retreat",
    howToReach: "Drive south-west from Gangtok via Singtam, Melli/Jorethang and Sombaria to reach Soreng Town (≈ 100 km), Chakung (≈ 106 km), Rinchenpong (≈ 118 km), Kaluk (≈ 120 km) or Hilley trailhead for Barsey (≈ 128 km).",
    intro: "Sikkim's newest district is its gentlest — forested ridges, heritage villages like Rinchenpong and Kaluk, and the rhododendron sanctuary of Barsey, ablaze with colour every spring.",
    overview: "Carved along Sikkim's quiet western hills bordering the Singalila ridge, Soreng rewards travellers looking to slow down away from busy highways. Mornings in Rinchenpong and Kaluk wake to birdsong, historic 18th-century monasteries and sweeping Kangchenjunga sunrises, while a short drive to Hilley opens onto the easy, car-free 4 km forest footpath into Barsey Rhododendron Sanctuary.",
    highlights: [
      ["leaf", "Barsey Rhododendron Sanctuary", "A gentle 4 km woodland trail from Hilley bursting with multi-hued wild rhododendrons each spring."],
      ["home", "Rinchenpong & Kaluk Ridges", "Slow hill villages overlooking clean valleys, waterfalls and glowing dawn views of Kangchenjunga."],
      ["temple", "1730 Heritage Monastery", "Historic Rinchenpong gompa, traditional Dak Bungalow heritage and serene village monasteries in Chakung."],
      ["compass", "Chakung & Soreng Bazaar", "Welcoming hill markets, cardamom & orange orchards, and homestays beside the Rangit river basin."]
    ],
    itinerary: [
      "Day 1 · Chakung, Rinchenpong & Kaluk: Travel from Gangtok via Singtam and Jorethang past Chakung (≈ 106 km) to Rinchenpong (≈ 118 km) and Kaluk (≈ 120 km) for monastery heritage walks and mountain sunsets.",
      "Day 2 · Hilley to Barsey Forest Walk: Drive via Soreng Town (≈ 100 km) to Hilley (≈ 128 km), trek the scenic 4 km trail into Barsey Sanctuary (≈ 3,048 m), and return or continue seamlessly toward Pelling."
    ],
    tips: [
      ["Plan spring visits for Barsey", "April and early May showcase Barsey at its colourful peak, with cool forest air and vibrant rhododendron tunnels."],
      ["Pack a light fleece & rain shell", "Even when Soreng bazaar feels mild, the 3,048 m Singalila forest corridor around Barsey can turn misty and chilly."],
      ["Pair smoothly with West Sikkim", "Kaluk and Rinchenpong sit close to Pelling across the valley, making Soreng easy to link with Gyalshing."],
      ["Leave room in your daypack", "Village stalls around Kaluk and Rinchenpong sell local farm honey, organic large cardamom and hand-woven woollens."]
    ]
  }
];

/* ---- Places to visit (road distances calculated from Hotel Golden Pagoda, M.G. Marg) ---- */
export const places = [
  // Gangtok
  { d: "gangtok", name: "M.G. Marg", cats: ["Town", "Heritage"], photo: "mgMarg", time: "Evenings", dist: "0 km — at our doorstep",
    desc: "Gangtok's pedestrian-only promenade — litter-free, smoke-free and lined with cafés, boutiques and benches. Our hotel sits right on it." },
  { d: "gangtok", name: "Orchidarium", cats: ["Nature"], photo: "orchidarium", time: "1–2 hrs", dist: "≈ 1.5 km",
    desc: "A lush conservatory near Ridge Park showcasing rare Sikkimese orchid varieties, colourful seasonal flowers and serene natural surroundings." },
  { d: "gangtok", name: "Rumtek Monastery", cats: ["Spiritual", "Heritage"], photo: "rumtek", time: "Morning", dist: "≈ 24 km",
    desc: "Seat of the Karmapa and one of the largest monasteries in Sikkim, with a golden stupa and a richly painted assembly hall." },
  { d: "gangtok", name: "Enchey Monastery", cats: ["Spiritual"], photo: "enchey", time: "Morning", dist: "≈ 3 km",
    desc: "A 200-year-old Nyingma monastery among pines above the city, famous for its masked Chaam dances in winter." },
  { d: "gangtok", name: "Tsomgo (Changu) Lake", cats: ["Alpine", "Nature"], photo: "tsomgo", time: "Full day", dist: "≈ 39 km · 3,753 m", permit: "Protected Area Permit required",
    desc: "A sacred glacial lake that freezes in winter and mirrors the peaks in summer. Permit required; ideal with Baba Mandir." },
  { d: "gangtok", name: "Nathu La Pass", cats: ["Alpine", "Heritage", "Adventure"], photo: "nathula", time: "Full day", dist: "≈ 56 km · 4,310 m", permit: "Permit · Indian nationals only",
    desc: "A historic Silk Route pass on the India–China border. Open to Indian nationals on select days with a permit." },
  { d: "gangtok", name: "Namgyal Institute of Tibetology", cats: ["Heritage", "Spiritual"], photo: "tibetology", time: "2 hrs", dist: "≈ 2.5 km",
    desc: "A world-renowned museum and library of Buddhist iconography, rare manuscripts and thangka paintings in Deorali." },
  { d: "gangtok", name: "Fambong Lho Wildlife Sanctuary", cats: ["Wildlife", "Nature"], photo: "fambongLho", time: "Half day", dist: "≈ 22 km",
    desc: "A misty ridge forest above Pangthang protecting red pandas, Himalayan black bears, barking deer and wild orchids." },
  { d: "gangtok", name: "Tashi View Point", cats: ["Nature"], photo: "tashiView", time: "Sunrise", dist: "≈ 8 km",
    desc: "The best spot near the city for a clear-weather sunrise over Kangchenjunga and Siniolchu." },
  { d: "gangtok", name: "Banjhakri Falls", cats: ["Nature"], photo: "banjhakri", time: "2 hrs", dist: "≈ 7 km",
    desc: "A landscaped park and waterfall celebrating the shamanic traditions of Sikkim — great with children." },

  // Mangan
  { d: "mangan", name: "Yumthang Valley", cats: ["Alpine", "Nature"], photo: "yumthang", time: "2 days", dist: "≈ 144 km · 3,564 m", permit: "Protected Area Permit required",
    desc: "The 'Valley of Flowers' — meadows of primula and rhododendron in spring, snowfields in winter, with hot springs by the river." },
  { d: "mangan", name: "Gurudongmar Lake", cats: ["Alpine", "Spiritual"], photo: "gurudongmar", time: "2–3 days", dist: "≈ 175 km · 5,430 m", permit: "Permit · Indian nationals only",
    desc: "One of the highest lakes in the world, sacred to Buddhists, Sikhs and Hindus alike. Indian nationals only, with permit." },
  { d: "mangan", name: "Lachung", cats: ["Village", "Alpine"], photo: "lachung", time: "Overnight", dist: "≈ 120 km", permit: "Protected Area Permit required",
    desc: "A picture-book mountain village of wooden houses, apple orchards and a self-governing Dzumsa council." },
  { d: "mangan", name: "Zero Point (Yumesamdong)", cats: ["Alpine", "Adventure"], photo: "zeroPoint", time: "Half day", dist: "≈ 167 km · 4,724 m", permit: "Protected Area Permit required",
    desc: "Where the road ends among snow and ice — a true taste of the high Himalaya beyond Yumthang." },
  { d: "mangan", name: "Singhik & Dzongu Viewpoint", cats: ["Nature", "Village"], photo: "singhik", time: "Morning", dist: "≈ 72 km",
    desc: "Just beyond Mangan, Singhik offers sweeping views of Mt. Kangchenjunga and Mt. Siniolchu across the protected Lepcha valley of Dzongu." },
  { d: "mangan", name: "Naga Falls", cats: ["Nature"], photo: "nagaFalls", time: "Stop-over", dist: "≈ 82 km",
    desc: "A multi-tiered waterfall cascading right beside the North Sikkim Highway between Mangan and Chungthang, framed by prayer flags." },
  { d: "mangan", name: "Shingba Rhododendron Sanctuary", cats: ["Wildlife", "Nature"], photo: "shingba", time: "2 hrs", dist: "≈ 138 km", permit: "Protected Area Permit required",
    desc: "Home to dozens of rhododendron species near Yumthang — a riot of colour in April and May." },

  // Namchi
  { d: "namchi", name: "Char Dham (Siddhesvara Dham)", cats: ["Spiritual"], photo: "charDham", time: "Half day", dist: "≈ 78 km",
    desc: "A hilltop pilgrimage complex on Solophok Hill with replicas of India's four sacred dhams and a towering statue of Lord Shiva." },
  { d: "namchi", name: "Samdruptse", cats: ["Spiritual", "Heritage"], photo: "samdruptse", time: "2 hrs", dist: "≈ 73 km",
    desc: "A giant statue of Guru Padmasambhava on the 'wish-fulfilling hill', watching over the valleys of the south." },
  { d: "namchi", name: "Temi Tea Garden", cats: ["Nature", "Village"], photo: "temi", time: "Half day", dist: "≈ 47 km",
    desc: "Sikkim's only tea estate — emerald slopes producing some of India's finest organic tea. Taste a fresh brew on site." },
  { d: "namchi", name: "Buddha Park, Ravangla", cats: ["Spiritual", "Town"], photo: "buddhaPark", time: "Half day", dist: "≈ 65 km",
    desc: "Tathagata Tsal — a magnificent Buddha statue set amid manicured gardens with views to the snowy north." },
  { d: "namchi", name: "Tendong Hill (via Damthang)", cats: ["Adventure", "Nature", "Heritage"], photo: "tendong", time: "Full day", dist: "≈ 64 km + 6 km trek",
    desc: "A sacred Lepcha summit above Damthang — drive through misty hills to the base trailhead, then hike through quiet forest to the 360° viewpoint." },
  { d: "namchi", name: "Maenam Wildlife Sanctuary", cats: ["Wildlife", "Adventure"], photo: "maenam", time: "Full day", dist: "≈ 65 km + 12 km trek",
    desc: "Dense oak and rhododendron forest rising above Ravangla, home to red pandas, barking deer and over 200 bird species." },

  // Gyalshing
  { d: "gyalshing", name: "Pemayangtse Monastery", cats: ["Spiritual", "Heritage"], photo: "pemayangtse", time: "2 hrs", dist: "≈ 113 km",
    desc: "One of Sikkim's oldest and most important monasteries, with an extraordinary seven-tiered wooden model of Guru Rinpoche's heaven." },
  { d: "gyalshing", name: "Rabdentse Ruins", cats: ["Heritage"], photo: "rabdentse", time: "2 hrs", dist: "≈ 112 km",
    desc: "The atmospheric remains of Sikkim's second royal capital, reached by a gentle forest walk." },
  { d: "gyalshing", name: "Pelling & Sanga Choeling", cats: ["Town", "Spiritual"], photo: "pelling", time: "Overnight", dist: "≈ 115 km",
    desc: "A hill town with front-row views of Kangchenjunga, crowned by the historic Sanga Choeling Monastery and Chenrezig statue ridge." },
  { d: "gyalshing", name: "Pelling Skywalk", cats: ["Adventure"], photo: "pellingSkywalk", time: "1 hr", dist: "≈ 117 km",
    desc: "India's first glass skywalk, leading to the towering Chenrezig statue above Pelling." },
  { d: "gyalshing", name: "Khecheopalri Lake", cats: ["Spiritual", "Nature"], photo: "khecheopalri", time: "Half day", dist: "≈ 142 km",
    desc: "The 'wish-fulfilling lake', sacred to Buddhists and Hindus — locals say not a leaf is allowed to rest on its surface." },
  { d: "gyalshing", name: "Yuksom", cats: ["Heritage", "Village", "Adventure"], photo: "yuksom", time: "Overnight", dist: "≈ 123 km",
    desc: "Sikkim's first capital, home to the Norbugang coronation throne and the starting point of the Goecha La trek." },
  { d: "gyalshing", name: "Kanchenjunga Falls", cats: ["Nature"], photo: "kanchenjungaFalls", time: "1 hr", dist: "≈ 138 km",
    desc: "A powerful, glacier-fed waterfall on the Pelling–Yuksom road." },

  // Pakyong
  { d: "pakyong", name: "Zuluk & the Old Silk Route", cats: ["Adventure", "Heritage", "Alpine"], photo: "zuluk", time: "2 days", dist: "≈ 92 km · 2,895 m", permit: "Rongli Permit required",
    desc: "The famed 32 hair-pin bends of an ancient trade route between Tibet and Bengal — a photographer's and biker's dream. Permit required." },
  { d: "pakyong", name: "Thambi View Point", cats: ["Alpine", "Nature"], photo: "thambi", time: "Sunrise", dist: "≈ 106 km · 3,410 m", permit: "Rongli Permit required",
    desc: "The best place to see the Zuluk zig-zags laid out below with Kangchenjunga on the horizon." },
  { d: "pakyong", name: "Gnathang Valley", cats: ["Alpine"], photo: "gnathang", time: "Half day", dist: "≈ 118 km · 4,115 m", permit: "Rongli Permit required",
    desc: "A high-altitude plateau that turns pure white in winter and green-gold in summer." },
  { d: "pakyong", name: "Kupup (Elephant) Lake", cats: ["Alpine", "Nature"], photo: "kupupLake", time: "Half day", dist: "≈ 64 km · 3,962 m", permit: "Permit required",
    desc: "A high-altitude lake shaped like a reclining elephant along the Old Silk Route near Jelep La, visited via Tsomgo or Zuluk." },
  { d: "pakyong", name: "Pastanga Village", cats: ["Village", "Nature"], photo: "pastanga", time: "Half day", dist: "≈ 28 km",
    desc: "A serene eco-tourism village of terraced slopes, cardamom groves and warm Rai and Lepcha homestays near Pakyong." },
  { d: "pakyong", name: "Menmecho Lake", cats: ["Alpine", "Nature"], photo: "menmecho", time: "Half day", dist: "≈ 60 km · 3,800 m", permit: "Permit required",
    desc: "A secluded glacial mountain lake nestled beneath snow-dusted ridges about 20 km past Tsomgo along the Silk Route corridor." },

  // Soreng
  { d: "soreng", name: "Barsey Rhododendron Sanctuary", cats: ["Wildlife", "Nature", "Adventure"], photo: "barsey", time: "Full day", dist: "≈ 128 km + 4 km trek",
    desc: "A gentle 4 km forest trail from Hilley into a sanctuary blazing with crimson and pink rhododendrons each spring." },
  { d: "soreng", name: "Hilley", cats: ["Village", "Nature"], photo: "hilley", time: "Overnight", dist: "≈ 128 km",
    desc: "The quiet motorable trailhead village for Barsey and the Singalila ridge, with forest lodges and starry skies." },
  { d: "soreng", name: "Rinchenpong", cats: ["Village", "Heritage", "Nature"], photo: "rinchenpong", time: "Overnight", dist: "≈ 118 km",
    desc: "A peaceful ridge village in Soreng district famed for its 1730 monastery, historic Dak Bungalow and Kangchenjunga views." },
  { d: "soreng", name: "Chakung", cats: ["Village", "Spiritual"], photo: "chakung", time: "Half day", dist: "≈ 106 km",
    desc: "A quiet hill settlement with vibrant monasteries overlooking the Rangit river valley and the hills across the border." },
  { d: "soreng", name: "Soreng Town", cats: ["Town"], photo: "sorengTown", time: "2 hrs", dist: "≈ 100 km",
    desc: "The young district headquarters — a friendly hill bazaar surrounded by misty rhododendron trails and valley views." },
  { d: "soreng", name: "Kaluk", cats: ["Village", "Nature"], photo: "kaluk", time: "Overnight", dist: "≈ 120 km",
    desc: "An unhurried hillside village beside Rinchenpong, prized for green valley walks, waterfalls and panoramic Kangchenjunga sunrises." }
];

/* ---- Festivals & Events ---- */
export const festivals = [
  { m: "Feb / Mar", name: "Losar", where: "Monasteries statewide", desc: "Tibetan New Year with prayers, masked dances and family feasts." },
  { m: "Feb / Mar", name: "Bumchu", where: "Tashiding Monastery", desc: "The sacred water vase is opened to foretell the year ahead." },
  { m: "May / Jun", name: "Saga Dawa", where: "Gangtok & monasteries", desc: "Holy month of the Buddha — processions of scriptures through the streets." },
  { m: "Aug", name: "Tendong Lho Rum Faat", where: "Tendong Hill", desc: "Lepcha festival honouring the hill that saved their ancestors from a flood." },
  { m: "Aug / Sep", name: "Pang Lhabsol", where: "Statewide", desc: "Unique to Sikkim — honours Mt. Kangchenjunga as guardian deity, with warrior dances." },
  { m: "Oct", name: "Dasain", where: "Statewide", desc: "The biggest Nepali festival — tika blessings, kites and family gatherings." },
  { m: "Oct / Nov", name: "Tihar", where: "Statewide", desc: "Festival of lights — homes and M.G. Marg glow with lamps and garlands." },
  { m: "Dec", name: "Losoong & Winter Carnival", where: "Gangtok, M.G. Marg", desc: "Sikkimese harvest new year, plus food, music & culture festivals on M.G. Marg." }
];

/* ---- Testimonials (replace with genuine guest reviews supplied by the hotel) ---- */
export const testimonials = [
  { q: "You simply cannot beat the location — step out of the lobby and you are on M.G. Marg. Rooms were spotless and the staff arranged our Nathu La permits without any fuss.", n: "Guest Review", s: "Couple · Kolkata", r: 5 },
  { q: "The rooftop restaurant at sunset was the highlight of our Sikkim trip. Warm hospitality, delicious momos and thukpa, and a heater that kept us cosy every night.", n: "Guest Review", s: "Family · Mumbai", r: 5 },
  { q: "Friendly, helpful and genuinely caring team. The travel desk planned our North Sikkim tour end-to-end. Will definitely stay here again on our next visit.", n: "Guest Review", s: "Solo traveller · Bengaluru", r: 5 },
  { q: "Clean, quiet rooms in the middle of everything. Breakfast had great local options and the porters helped with our luggage up the pedestrian street.", n: "Guest Review", s: "Friends · Delhi", r: 5 }
];

/* ---- FAQ ---- */
export const faq = [
  { q: "How do I reach Gangtok?", a: "The nearest major airport is Bagdogra (IXB), about 124 km / 4–5 hours by road. Pakyong Airport (PYG) is about 30 km away with limited flights. The nearest railhead is New Jalpaiguri (NJP), about 120 km. Shared and private taxis run from all three to Gangtok; our front desk can arrange a pickup." },
  { q: "Can cars drive up to the hotel on M.G. Marg?", a: "M.G. Marg is a pedestrian-only zone. Vehicles drop guests at the nearest point a short walk away, and our staff will gladly help with your luggage." },
  { q: "Do I need a permit to visit Sikkim?", a: "Indian nationals do not need a permit to enter Sikkim, but Protected Area Permits are required for places like Tsomgo Lake, Nathu La, Zuluk and North Sikkim. Foreign nationals need a Restricted Area Permit (RAP/ILP) to enter Sikkim. Our travel desk can guide you through the process." },
  { q: "What is the best time to visit?", a: "March to May (spring flowers, clear skies) and October to mid-December (crystal-clear mountain views) are the most popular. Winters are cold but beautiful; June to September is the monsoon with lush scenery but possible landslides." },
  { q: "Can foreign nationals visit Nathu La or Gurudongmar?", a: "Nathu La and Gurudongmar Lake are currently open to Indian nationals only. Foreign nationals can visit Tsomgo Lake, Yumthang and several other areas with the appropriate permits through a registered agent." },
  { q: "Is there altitude sickness risk?", a: "Gangtok sits at about 1,650 m and is comfortable for most people. Places like Nathu La (4,310 m) and Gurudongmar (5,430 m) are very high — ascend gradually, stay hydrated, avoid alcohol and consult a doctor if you have heart or respiratory conditions." },
  { q: "What are the check-in and check-out times?", a: "Standard check-in is from 12:00 noon and check-out is until 11:00 am. Early check-in or late check-out is subject to availability — just ask at the front desk." },
  { q: "How do I book and pay?", a: "Click any 'Book Now' button to go to our secure online booking engine with your dates pre-filled. Rates, availability and payment are handled there. You can also call or WhatsApp our reservations team." }
];

/* ---- Live page: monitored locations & road board ---- */
export const liveLocations = [
  { name: "Gangtok", sub: "East Sikkim · 1,650 m", lat: 27.3314, lon: 88.6138, feature: true },
  { name: "Tsomgo Lake", sub: "Gangtok district · 3,753 m", lat: 27.3743, lon: 88.7637 },
  { name: "Nathu La", sub: "Indo-China border · 4,310 m", lat: 27.3863, lon: 88.8309 },
  { name: "Lachung", sub: "Mangan district · 2,700 m", lat: 27.6891, lon: 88.7443 },
  { name: "Mangan", sub: "North Sikkim HQ · 956 m", lat: 27.5085, lon: 88.5297 },
  { name: "Namchi", sub: "South Sikkim HQ · 1,315 m", lat: 27.1650, lon: 88.3640 },
  { name: "Pelling", sub: "Gyalshing district · 2,150 m", lat: 27.3007, lon: 88.2374 },
  { name: "Zuluk", sub: "Pakyong district · 2,850 m", lat: 27.2510, lon: 88.7770 },
  { name: "Soreng", sub: "Soreng district · 1,300 m", lat: 27.1690, lon: 88.2010 }
];

/* Road status board — updated by the front desk / travel desk from official
   bulletins (Sikkim Police, BRO, district administration). In production this
   can be fed from a JSON endpoint. */
export const roads = {
  updated: "Sample status — travel desk updates this daily.",
  list: [
    { route: "NH-10 · Siliguri – Rangpo – Gangtok", via: "Sevoke, Teesta Bazaar, Rangpo", status: "caution", note: "Main lifeline; prone to landslides in monsoon. Check before departure." },
    { route: "Gangtok – Tsomgo – Nathu La (JN Marg)", via: "Kyongnosla, Baba Mandir", status: "open", note: "Permit required. Subject to snowfall closures in winter." },
    { route: "North Sikkim Highway · Gangtok – Mangan – Lachung", via: "Kabi, Phodong, Chungthang", status: "caution", note: "Permits issued subject to road condition after Chungthang." },
    { route: "Gangtok – Pakyong – Rongli – Zuluk", via: "Rorathang, Rongli", status: "open", note: "Old Silk Route. Permit from Rongli; snow beyond Gnathang in winter." },
    { route: "Gangtok – Namchi – Ravangla", via: "Singtam, Temi / Melli", status: "open", note: "Generally good condition." },
    { route: "Gangtok – Gyalshing – Pelling – Yuksom", via: "Ravangla / Jorethang", status: "open", note: "Long drive (5–6 hrs); start early." }
  ]
};

/* ---- Home page dining feature background carousel (exterior + hotel rooms) ---- */
export const diningSlides = [
  {
    src: photos.hotelExterior,
    sm: "/hotel/facade/IMG_6854-sm.webp",
    alt: "Exterior facade of Hotel Golden Pagoda on M.G. Marg, Gangtok"
  },
  {
    src: "/hotel/king-large/IMG_4827.webp",
    sm: "/hotel/king-large/IMG_4827-sm.webp",
    alt: "King Large guest room at Hotel Golden Pagoda, M.G. Marg"
  },
  {
    src: "/hotel/queen/IMG_7222.webp",
    sm: "/hotel/queen/IMG_7222-sm.webp",
    alt: "Queen guest room overlooking Gangtok rooftops and hills"
  },
  {
    src: "/hotel/king-large/IMG_4832.webp",
    alt: "King Large room seating corner at Hotel Golden Pagoda"
  }
];

/* ---- Helpers ---- */
export const P = (k, w, h) => img(photos[k] || k, w, h);
export const distOf = slug => districts.find(d => d.slug === slug);
