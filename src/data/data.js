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
  babaMandir: "/eastSikkimPhoto/baba-mandir.webp",
  bakthang: "/eastSikkimPhoto/Bakthang-Waterfalls.webp",
  ganeshTok: "/eastSikkimPhoto/Ganesh-Tok.webp",
  hanumanTok: "/eastSikkimPhoto/Hanuman-Tok.webp",
  doDrul: "/eastSikkimPhoto/Do-Drul-Chorten.webp",
  saramsa: "/eastSikkimPhoto/Saramsa-Garden.webp",
  lingdum: "/eastSikkimPhoto/Lingdum-Monastery.webp",
  barChangey: "/eastSikkimPhoto/Bar-Changey-Falls.webp",
  gonjang: "/eastSikkimPhoto/Gonjang-Monastery.webp",
  flowerPavilion: "/eastSikkimPhoto/Flower-Pavilion.webp",
  ropeway: "/eastSikkimPhoto/Ropeway-Ride.webp",
  himalayanZoo: "/eastSikkimPhoto/Himalayan-Zoological-Park.webp",
  namnang: "/eastSikkimPhoto/Namnang-Viewpoint.webp",
  zuluk: "/eastSikkimPhoto/Zuluk.webp",
  thambi: "/eastSikkimPhoto/Thambi-Viewpoint.webp",
  lungthung: "/eastSikkimPhoto/Gnathang-Valley.webp",
  gnathang: "/eastSikkimPhoto/Gnathang-Valley.webp",
  kupupLake: "/eastSikkimPhoto/kupup_lake.webp",
  pastanga: "/eastSikkimPhoto/Pastanga.webp",
  menmecho: "/eastSikkimPhoto/Menmecho-Lake.webp",
  aritarLake: "/eastSikkimPhoto/aritar-lake.webp",
  rolep: "/eastSikkimPhoto/Rolep-Village.webp",
  airport: "/eastSikkimPhoto/Thambi-Viewpoint.webp",
  aritarGumpa: "/eastSikkimPhoto/aritar-lake.webp",
  aritarDakBungalow: "/eastSikkimPhoto/aritar-lake.webp",
  mankhim: "/eastSikkimPhoto/aritar-lake.webp",
  lingtam: "/eastSikkimPhoto/Rolep-Village.webp",
  phadamchen: "/eastSikkimPhoto/Pastanga.webp",
  queKhola: "/eastSikkimPhoto/Bar-Changey-Falls.webp",

  // Mangan places
  yumthang: "/northSikkimPhoto/yumthang-valley.webp",
  gurudongmar: "/northSikkimPhoto/gurudongmar-lake.webp",
  lachung: "/northSikkimPhoto/Lachung-Valley-Clean.webp",
  zeroPoint: "/northSikkimPhoto/zero-point.webp",
  singhik: "/northSikkimPhoto/Singhik.webp",
  nagaFalls: "/northSikkimPhoto/Naga-Falls.webp",
  shingba: "/northSikkimPhoto/Shingba-Sanctuary.webp",
  phodong: "/northSikkimPhoto/phodong-monastery.webp",
  thangu: "/northSikkimPhoto/Thangu-Valley-Alpine.webp",
  lachen: "/northSikkimPhoto/Lachen.webp",
  katao: "/northSikkimPhoto/Mount-Katao.webp",
  chopta: "/northSikkimPhoto/Chopta-Valley-Scenic.webp",
  manganTown: "/northSikkimPhoto/Mangan-Town.webp",
  chungthang: "/northSikkimPhoto/Chungthang.webp",
  kabi: "/northSikkimPhoto/Kabi-Lungchok.webp",
  sevenSisters: "/northSikkimPhoto/Seven-Sisters-Falls.webp",
  greenLake: "/northSikkimPhoto/Green-Lake-Zemu.webp",
  lachenMonastery: "/northSikkimPhoto/Lachen-Monastery.webp",
  lachungMonastery: "/northSikkimPhoto/Lachung-Monastery.webp",
  kalaPattharNorth: "/northSikkimPhoto/Kala-Patthar-North.webp",
  dzongu: "/northSikkimPhoto/Dzongu-Lingthem.webp",
  toong: "/northSikkimPhoto/Toong-Naga.webp",
  bhimNala: "/northSikkimPhoto/Bhim-Nala-Falls.webp",
  phensang: "/northSikkimPhoto/Phensang-Gompa.webp",
  donkiala: "/northSikkimPhoto/Donkiala-Ridge.webp",
  labrang: "/northSikkimPhoto/Labrang-Monastery.webp",
  crowsLake: "/northSikkimPhoto/Crows-Lake-North.webp",

  // Namchi places
  charDham: "/southSikkimPhoto/char-dham.webp",
  samdruptse: "/southSikkimPhoto/Samdruptse-Hill.webp",
  temi: "/southSikkimPhoto/temi-tarku.webp",
  buddhaPark: "/southSikkimPhoto/ravangla-buddha-park.webp",
  tendong: "/southSikkimPhoto/Damthang.webp",
  maenam: "/southSikkimPhoto/Maenam-Hill.webp",
  namchiTown: "/southSikkimPhoto/Namchi-View.webp",
  sirdang: "/southSikkimPhoto/Serdup-Choling.webp",
  ravangla: "/southSikkimPhoto/Ravangla-Town.webp",
  borong: "/southSikkimPhoto/Borong-Valley.webp",
  jorethang: "/southSikkimPhoto/Jorethang.webp",
  sikip: "/southSikkimPhoto/Sikip-Rangeet.webp",
  kewzing: "/southSikkimPhoto/Kewzing-Village.webp",
  maenamHill: "/southSikkimPhoto/Maenam-Ridge.webp",
  tareyBhir: "/southSikkimPhoto/Tarey-Bhir.webp",
  borongSprings: "/southSikkimPhoto/Borong-Springs.webp",
  ralongSprings: "/southSikkimPhoto/Ralong-ChaChu.webp",
  ralongMonastery: "/southSikkimPhoto/Ralong-Monastery.webp",
  saiMandir: "/southSikkimPhoto/Sai-Mandir.webp",
  yangang: "/southSikkimPhoto/Yangang-Gompa.webp",
  namchiRopeway: "/southSikkimPhoto/Bhalay-Dhunga.webp",
  rockGarden: "/southSikkimPhoto/Namchi-Rock-Garden.webp",
  bhalayDhunga: "/southSikkimPhoto/Bhalay-Ridge-View.webp",
  tigDayCho: "/southSikkimPhoto/Tig-Day-Cho-Lake.webp",
  neyaKhola: "/southSikkimPhoto/Neya-Khola-Falls.webp",
  yangangGompa: "/southSikkimPhoto/Yangang-Tashi-Gompa.webp",
  kitam: "/southSikkimPhoto/Kitam-Sanctuary.webp",
  damthang: "/southSikkimPhoto/Damthang-Hills.webp",
  ngadak: "/southSikkimPhoto/Ngadak-Monastery.webp",
  namchiCentralPark: "/southSikkimPhoto/Namchi-Town.webp",

  // Gyalshing & Soreng places
  pemayangtse: "/westSikkimPhoto/pemayangtse-monastery.webp",
  rabdentse: "/westSikkimPhoto/rabdentse-ruins.webp",
  sidkeongBirdPark: "/westSikkimPhoto/rabdentse-ruins.webp",
  pelling: "/westSikkimPhoto/Sangachoeling-Monastery.webp",
  pellingSkywalk: "/westSikkimPhoto/Pelling.webp",
  khecheopalri: "/westSikkimPhoto/khecheopalri-lake.webp",
  yuksom: "/westSikkimPhoto/yuksom.webp",
  kanchenjungaFalls: "/westSikkimPhoto/Kanchenjunga-Falls.webp",
  rimbiFalls: "/westSikkimPhoto/Changey-Waterfalls.webp",
  singshoreBridge: "/westSikkimPhoto/singshore-bridge.webp",
  dubdi: "/westSikkimPhoto/dubdi-monastery.webp",
  tashiding: "/westSikkimPhoto/Tashiding.webp",
  kartok: "/westSikkimPhoto/Kartok-Monastery.webp",
  norbugang: "/westSikkimPhoto/Norbugang-Throne.webp",
  phamrongFalls: "/westSikkimPhoto/Phamrong-Waterfalls.webp",
  changeyFalls: "/westSikkimPhoto/Changey-Waterfalls.webp",
  sewaro: "/westSikkimPhoto/Sewaro-Rock-Garden.webp",
  darap: "/westSikkimPhoto/Darap-Village.webp",
  dentam: "/westSikkimPhoto/Dentam-Valley.webp",
  legship: "/westSikkimPhoto/Legship.webp",
  dzongri: "/westSikkimPhoto/Dzongri-Trek.webp",
  goechaLa: "/westSikkimPhoto/Goecha-La-Trek.webp",
  barsey: "/westSikkimPhoto/Varsey-Sanctuary.webp",
  hilley: "/westSikkimPhoto/Singalila-Park.webp",
  rinchenpong: "/westSikkimPhoto/Rinchenpong.avif",
  chakung: "/westSikkimPhoto/Chakung-Temple.webp",
  sorengTown: "/westSikkimPhoto/Soreng.webp",
  kaluk: "/westSikkimPhoto/Kaluk.webp",
  bermiok: "/westSikkimPhoto/Bermiok.webp",
  heeyangthang: "/westSikkimPhoto/Heeyangthang.webp",
  chakungMonastery: "/westSikkimPhoto/Chakung-Temple.webp",
  rinchenpongMonastery: "/westSikkimPhoto/Rinchenpong.avif",
  poisonLake: "/westSikkimPhoto/Rinchenpong.avif",
  okhrey: "/westSikkimPhoto/Singalila-Park.webp",
  daramdin: "/westSikkimPhoto/Dentam-Valley.webp",
  sombaria: "/westSikkimPhoto/Melli.webp",
  sribadam: "/westSikkimPhoto/Kaluk.webp",
  chuliDara: "/westSikkimPhoto/Soreng.webp",
  deythang: "/westSikkimPhoto/Darap-Village.webp",
  zoomVillage: "/westSikkimPhoto/Heeyangthang.webp"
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
export const categories = ["Spiritual", "Heritage", "Wildlife", "Nature", "Alpine", "Adventure", "Village", "Town", "Natural", "Viewpoint", "Historical", "Engineering"];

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
    name: "Geyzing",
    region: "West Sikkim",
    hq: "Geyzing",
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
    howToReach: "Drive west from Gangtok via Singtam, Ravangla and Legship along the Rangit river to Geyzing (also spelled Gyalshing — ≈ 105 km, or up to ≈ 125 km via Jorethang), the district hub for Pelling (≈ 115 km), or approach via Jorethang from NJP / Bagdogra.",
    intro: "The cradle of Sikkim's history — Yuksom saw the coronation of the first Chogyal in 1642. Today Pelling and Geyzing offer some of the finest close-up views of Kangchenjunga anywhere.",
    overview: "No district captures Sikkim's royal and spiritual roots quite like Geyzing. In historic Yuksom in 1642, three learned lamas crowned Sikkim's first Chogyal beneath towering pines — before the capital moved to Rabdentse beside Pemayangtse Monastery. Modern Pelling places visitors directly across the valley from Mt. Kangchenjunga, surrounded by glacial falls, India's first glass skywalk and sacred Khecheopalri Lake.",
    highlights: [
      ["building", "Three Royal & Monastic Icons", "Walk Rabdentse's mossy ruins (≈ 112 km), Pemayangtse Monastery (≈ 113 km) and historic Sanga Choeling."],
      ["mountain", "Pelling Skywalk & Kangchenjunga", "Step onto India's first glass skywalk leading to the soaring Chenrezig statue facing the snow range."],
      ["temple", "Sacred Khecheopalri Lake", "Forest-ringed wish-fulfilling lake sacred to both Buddhists and Hindus, where prayer flags line a quiet pier."],
      ["compass", "1642 Coronation Site at Yuksom", "Home to Norbugang Coronation Throne (≈ 123 km) and the trailhead for the legendary Goecha La trek."]
    ],
    itinerary: [
      "Day 1 · Gangtok to Pelling Ridge: Morning scenic drive via Ravangla to Geyzing, exploring Rabdentse Ruins (≈ 112 km) and Pemayangtse Monastery (≈ 113 km) before dusk.",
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
    bestSeason: "October to November and spring often offer clear mountain views, but high-route access is seasonal and subject to permits, weather, road status and local restrictions. Lower villages can be visited on their own seasonal schedule.",
    permitTone: "warn",
    permitBadge: "Old Silk Route: PAP required",
    permit: "Pakyong town, Aritar, Rongli, Lingtam, Phadamchen and the airport are outside the Old Silk Route protected-area checkpoint. Current Sikkim Tourism guidance lists the RN Axis from Lingtam and Zuluk–Kupup as a protected area: Indian nationals need the applicable Protected Area Permit, while foreign visitors must follow current Sikkim RAP/PAP guidance and route-specific restrictions. Confirm the active route and permit process with the Tourism Department or a registered local operator before travel.",
    stayPlanShort: "1 – 2 Days",
    stayPlan: "Half-day eco-village escape (Pastanga) or 2-day Old Silk Route circuit",
    howToReach: "Pakyong (≈ 30 – 35 km, 1–1.5 hrs) and Pastanga eco-village (≈ 28 km) lie south-east of M.G. Marg via Ranipool. For protected Old Silk Route locations, confirm permit requirements and the active route with Sikkim Tourism or a registered local operator before departure.",
    intro: "A scenic eastern Sikkim district known for Aritar lake and heritage, green mountain villages, the hilltop airport landmark and access to the high-altitude Old Silk Route.",
    overview: "Pakyong District spans green river valleys, historic Aritar and the high eastern border region. Around Aritar and Rongli, visitors find Lampokhari Lake, a historic monastery, the British-era dak bungalow and mountain villages such as Lingtam, Phadamchen and Rolep. The district also provides access to the protected Old Silk Route, where permits and current local access conditions apply.",
    highlights: [
      ["car", "32 Bends of Zuluk", "Iconic serpentine mountain tarmac curling up steep ridges along the historic Indo-Tibet trade corridor."],
      ["view", "Thambi View Point & Gnathang", "Sunrise above sea-of-clouds vistas overlooking Zuluk's loops and the high Gnathang plateau (4,115 m)."],
      ["leaf", "Aritar Lake & Heritage", "Lampokhari Lake, Aritar Gumpa and the British-era dak bungalow bring together natural and cultural heritage."]
    ],
    itinerary: [
      "Half-Day Eco-Trip · Pastanga Village: Drive 1 hour from M.G. Marg to Pastanga (≈ 28 km) for terraced cardamom walks, rural hospitality and birding.",
      "Old Silk Route travel: Plan the route with a registered local operator, obtain the required permit before entry and confirm current access for Zuluk, Thambi viewpoint and Gnathang. High-altitude roads can be restricted; do not assume year-round access."
    ],
    tips: [
      ["Allow time to acclimatise", "The Old Silk Route includes high-altitude locations. Follow local health guidance and avoid rapid ascent if unwell."],
      ["Confirm permits before departure", "Check current permit rules and route availability with Sikkim Tourism or a registered local operator before travel."],
      ["Prepare for remote travel", "Confirm available services, transport and clothing needs with your local operator before setting out."],
      ["Check local access conditions", "Permit, weather, road and security restrictions may affect high-altitude stops and can change without notice."]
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
    bestSeasonShort: "Mar – Apr & Oct – Dec",
    bestSeason: "Rhododendron bloom at Varsey is typically strongest in March and April, though timing varies by year. October to December can bring clearer mountain views from Rinchenpong and Kaluk.",
    permitTone: "ok",
    permitBadge: "Forest entry permit at Hilley",
    permit: "Visitors must obtain the current forest entry permit at the Hilley check post before entering Varsey Rhododendron Sanctuary. Foreign nationals also need the applicable Sikkim Restricted Area Permit. Confirm current entry conditions and fees with the Forest Department; do not assume sanctuary access is year-round.",
    stayPlanShort: "1 – 2 Days",
    stayPlan: "Peaceful village & rhododendron sanctuary retreat",
    howToReach: "Drive south-west from Gangtok via Singtam, Melli/Jorethang and Sombaria to reach Soreng Town (≈ 100 km), Chakung (≈ 106 km), Rinchenpong (≈ 118 km), Kaluk (≈ 120 km) or Hilley trailhead (≈ 128 km).",
    intro: "Sikkim's newest district is its gentlest — forested ridges, heritage villages like Rinchenpong and Kaluk, and Varsey Rhododendron Sanctuary, with seasonal blooms in spring.",
    overview: "Carved along Sikkim's quiet western hills bordering the Singalila ridge, Soreng rewards travellers looking to slow down away from busy highways. Mornings in Rinchenpong and Kaluk wake to birdsong, historic 18th-century monasteries and sweeping Kangchenjunga sunrises, while Hilley is the trailhead for forest walks into Varsey Rhododendron Sanctuary.",
    highlights: [
      ["leaf", "Varsey Rhododendron Sanctuary", "A forest trail from Hilley through rhododendron habitat; bloom timing varies, with March and April often strongest."],
      ["home", "Rinchenpong & Kaluk Ridges", "Slow hill villages overlooking clean valleys, waterfalls and glowing dawn views of Kangchenjunga."],
      ["temple", "1730 Heritage Monastery", "Historic Rinchenpong gompa, traditional Dak Bungalow heritage and serene village monasteries in Chakung."],
      ["compass", "Chakung & Soreng Bazaar", "Welcoming hill markets, cardamom & orange orchards, and homestays beside the Rangit river basin."]
    ],
    itinerary: [
      "Day 1 · Chakung, Rinchenpong & Kaluk: Travel from Gangtok via Singtam and Jorethang past Chakung (≈ 106 km) to Rinchenpong (≈ 118 km) and Kaluk (≈ 120 km) for monastery heritage walks and mountain sunsets.",
      "Day 2 · Hilley and Varsey: Drive to Hilley, obtain the required forest entry permit and follow current sanctuary guidance for the Varsey trail."
    ],
    tips: [
      ["Check bloom timing before visiting", "Rhododendrons often bloom most strongly in March and April, though timing varies by year."],
      ["Pack a light fleece & rain shell", "Even when Soreng bazaar feels mild, the high Singalila forest corridor around Varsey can turn misty and chilly."],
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
  { d: "gangtok", name: "Baba Mandir", cats: ["Spiritual", "Alpine"], photo: "babaMandir", time: "Full day", dist: "≈ 52 km · 4,000 m", permit: "Protected Area Permit required",
    desc: "A revered shrine dedicated to Captain Baba Harbhajan Singh of the Indian Army, believed by soldiers and travellers to watch over the border ridge." },
  { d: "gangtok", name: "Bakthang Waterfalls", cats: ["Nature"], photo: "bakthang", time: "45 mins", dist: "≈ 7 km",
    desc: "A broad, cascading mountain waterfall fed by streams off Ratey Chu right beside the highway — an easy scenic stop near Gangtok." },
  { d: "gangtok", name: "Ganesh Tok", cats: ["Spiritual", "Nature"], photo: "ganeshTok", time: "45 mins · Morning", dist: "≈ 6 km",
    desc: "A hilltop temple dedicated to Lord Ganesh perched above town, offering a sweeping viewing lounge over Gangtok and the snowy ridges." },
  { d: "gangtok", name: "Hanuman Tok", cats: ["Spiritual", "Nature"], photo: "hanumanTok", time: "1 hr", dist: "≈ 9 km",
    desc: "A peaceful hilltop temple maintained by the Indian Army at 2,195 m, famed for spotless terraces and clear morning views of Kangchenjunga." },
  { d: "gangtok", name: "Do Drul Chorten", cats: ["Spiritual", "Heritage"], photo: "doDrul", time: "1 hr", dist: "≈ 2.5 km",
    desc: "A magnificent white stupa built in 1945 by Trulshik Rinpoche and encircled by 108 prayer wheels beside the Tibetology Institute in Deorali." },
  { d: "gangtok", name: "Saramsa Garden", cats: ["Nature"], photo: "saramsa", time: "1.5 hrs", dist: "≈ 14 km",
    desc: "A landscaped botanical garden near Ranipool founded in 1922, celebrated for rare orchids, tall pines and seasonal flower shows." },
  { d: "gangtok", name: "Lingdum Monastery", cats: ["Spiritual", "Heritage"], photo: "lingdum", time: "2 hrs", dist: "≈ 18 km",
    desc: "A grand Zurmang Kagyud Buddhist monastery set amid Ranka's forested hills, admired for intricate wall murals and traditional craftsmanship." },
  { d: "gangtok", name: "Bar-Changey Falls", cats: ["Nature", "Adventure"], photo: "barChangey", time: "2–3 hrs", dist: "≈ 22 km",
    desc: "A secluded woodland waterfall near Martam village across the Rumtek valley, reached via a pleasant trail surrounded by lush greenery." },
  { d: "gangtok", name: "Gonjang Monastery", cats: ["Spiritual"], photo: "gonjang", time: "1 hr", dist: "≈ 7 km",
    desc: "A calm hilltop monastery established in 1981 near Tashi View Point, offering peaceful prayer halls, monastic scholarship and valley vistas." },
  { d: "gangtok", name: "Pastanga", cats: ["Heritage", "Village", "Nature"], photo: "pastanga", time: "Half day", dist: "≈ 28 km",
    desc: "A traditional village near Gangtok preserving Sikkim's agro-heritage — bamboo crafts, organic cardamom terraces and warm local hospitality." },
  { d: "gangtok", name: "Flower Pavilion", cats: ["Nature", "Heritage"], photo: "flowerPavilion", time: "1 hr", dist: "≈ 1 km",
    desc: "The Flower Exhibition Centre below Ridge Park beside White Hall, showcasing seasonal Sikkimese flora, dahlias and Himalayan blooms." },
  { d: "gangtok", name: "Ropeway Ride", cats: ["Adventure", "Town"], photo: "ropeway", time: "45 mins", dist: "≈ 2 km",
    desc: "Gangtok's scenic double-cable gondola linking Deorali, Namnang and Tashiling — gliding above rooftops for bird's-eye views of the city." },
  { d: "gangtok", name: "Himalayan Zoological Park", cats: ["Wildlife"], photo: "himalayanZoo", time: "2–3 hrs", dist: "≈ 6 km",
    desc: "A scenic wildlife park known for red pandas, Himalayan black bears, snow leopards and diverse Himalayan wildlife." },
  { d: "gangtok", name: "Namnang Viewpoint", cats: ["Nature"], photo: "namnang", time: "1 hr", dist: "≈ 1 km",
    desc: "A peaceful viewpoint offering panoramic views of lush green valleys and surrounding mountains." },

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
  { d: "mangan", name: "Phodong Monastery", cats: ["Spiritual", "Heritage"], photo: "phodong", time: "1.5 hrs", dist: "≈ 38 km",
    desc: "A historic Karma Kagyu monastery built around 1740 near Mangan, prized for ancient murals, tranquil pine grounds and annual masked Chaam dances." },
  { d: "mangan", name: "Thangu Valley", cats: ["Alpine", "Nature"], photo: "thangu", time: "2–3 days", dist: "≈ 150 km · 3,900 m", permit: "Protected Area Permit required",
    desc: "A broad high-altitude valley beyond Lachen (subject to North Sikkim permits and weather), dotted with summer alpine wildflowers and yak grazing meadows." },
  { d: "mangan", name: "Lachen", cats: ["Village", "Alpine"], photo: "lachen", time: "Overnight", dist: "≈ 120 km · 2,750 m", permit: "Protected Area Permit required",
    desc: "A tranquil stone-and-timber mountain village governed by its traditional Dzumsa council, serving as the acclimatisation base for Gurudongmar Lake." },
  { d: "mangan", name: "Mount Katao", cats: ["Adventure", "Alpine"], photo: "katao", time: "Half day", dist: "≈ 144 km · 4,570 m", permit: "PAP + Army Clearance (Seasonal)",
    desc: "A high snow-covered mountain zone beyond Lachung; civilian visits depend on Protected Area Permits, military checkpost clearance and clear roads." },
  { d: "mangan", name: "Chopta Valley", cats: ["Alpine", "Nature"], photo: "chopta", time: "Half day", dist: "≈ 155 km · 4,023 m", permit: "Protected Area Permit required",
    desc: "A scenic alpine valley above Thangu where frozen streams glisten in winter and colourful seasonal flowers carpet pastures in summer (permit & road conditions apply)." },
  { d: "mangan", name: "Mangan", cats: ["Town", "Nature"], photo: "manganTown", time: "Stop-over", dist: "≈ 68 km · 956 m",
    desc: "The headquarters of Mangan District (North Sikkim), overlooking Teesta river gorges, surrounding hill ridges and historic Ringhim Monastery." },
  { d: "mangan", name: "Chungthang (Tsunthang)", cats: ["Heritage", "Village"], photo: "chungthang", time: "Transit / 1 hr", dist: "≈ 95 km · 1,790 m", permit: "Permit Checkpoint Gate",
    desc: "Also spelled historically as Tsunthang — the sacred confluence of the Lachen and Lachung rivers forming the Teesta, and the gateway fork to North Sikkim's valleys." },
  { d: "mangan", name: "Kabi Lungchok", cats: ["Heritage", "Spiritual"], photo: "kabi", time: "45 mins", dist: "≈ 17 km",
    desc: "The revered forested landmark beside the North Sikkim Highway where the historic Blood Brotherhood treaty between the Lepcha and Bhutia communities was sealed." },
  { d: "mangan", name: "Seven Sisters Waterfalls", cats: ["Nature"], photo: "sevenSisters", time: "30 mins", dist: "≈ 32 km",
    desc: "A seven-tiered cascade tumbling down rocky hillside cliffs along the North Sikkim Highway, complete with a roadside footbridge and viewing shelter." },
  { d: "mangan", name: "Green Lake", cats: ["Adventure", "Alpine"], photo: "greenLake", time: "Multi-day trek", dist: "Zemu Trek · ≈ 5,050 m", permit: "Special Trekking & MHA/PAP Permits",
    desc: "A remote glacial-basin trekking campsite beneath Kangchenjunga's eastern face; accessible strictly via guided treks requiring special MHA and state permits." },
  { d: "mangan", name: "Lachen Monastery", cats: ["Spiritual", "Heritage"], photo: "lachenMonastery", time: "1 hr", dist: "≈ 122 km · 2,750 m", permit: "Protected Area Permit required",
    desc: "Founded in 1858 as Ngodrub Choling above Lachen village, offering peaceful prayer halls, painted murals and sweeping views over the mountain valley (PAP required)." },
  { d: "mangan", name: "Lachung Monastery", cats: ["Spiritual", "Heritage"], photo: "lachungMonastery", time: "1 hr", dist: "≈ 120 km", permit: "Protected Area Permit required",
    desc: "Built around 1880 as Samten Choling overlooking Lachung Chu, renowned for antique thankas, wooden architecture and festive masked dances (PAP required)." },
  { d: "mangan", name: "Kala Patthar", cats: ["Adventure", "Alpine"], photo: "kalaPattharNorth", time: "Morning excursion", dist: "≈ 168 km · 4,526 m", permit: "Special Vehicle & PAP (Weather Dependent)",
    desc: "A rugged snow-dusted rocky viewpoint above Thangu Valley; supplementary permit clearance is subject to strict Army rules and daily snow conditions." },
  { d: "mangan", name: "Dzongu Valley", cats: ["Heritage", "Village"], photo: "dzongu", time: "1–2 days", dist: "≈ 75 km", permit: "Special Dzongu Permit Required",
    desc: "A protected indigenous Lepcha cultural reserve across the Teesta River from Mangan, preserving dense forests, hot springs and traditional monasteries like Lingthem." },
  { d: "mangan", name: "Toong Village", cats: ["Village", "Heritage"], photo: "toong", time: "Stop-over", dist: "≈ 85 km", permit: "North Sikkim Checkpost",
    desc: "A quiet Teesta-side settlement and vital security checkpost south of Chungthang (4:00 pm entry cutoff enforced), home to a serene roadside Manilakhang shrine." },
  { d: "mangan", name: "Bhim Nala Falls", cats: ["Nature"], photo: "bhimNala", time: "30 mins", dist: "≈ 106 km", permit: "Protected Area Permit required",
    desc: "One of Sikkim's tallest highway waterfalls plunging cleanly past rocky cliffs along the Chungthang–Lachung road, locally nicknamed Amitabh Bachchan Falls." },
  { d: "mangan", name: "Phensang Gompa", cats: ["Spiritual", "Heritage"], photo: "phensang", time: "1 hr", dist: "≈ 31 km",
    desc: "Established in 1721 on a gentle slope near Kabi, this historic Nyingma monastery hosts vibrant annual Chaam rituals just before the Sikkimese New Year." },
  { d: "mangan", name: "Donkiala Pass", cats: ["Adventure", "Alpine"], photo: "donkiala", time: "Restricted sector", dist: "Border Ridge · 5,540+ m", permit: "Restricted Military Zone · Permit Only",
    desc: "An extreme high-altitude border pass near Tibet above Gurudongmar; standard tourist sightseeing is generally not permitted and requires special military clearance." },
  { d: "mangan", name: "Labrang Monastery", cats: ["Spiritual", "Heritage"], photo: "labrang", time: "1 hr", dist: "≈ 40 km",
    desc: "An 1844 Nyingma monastery perched two kilometres above Phodong honoring Lhatsun Chenpo, noted for its distinct octagonal stone sanctuary and mountain calm." },
  { d: "mangan", name: "Crow's Lake", cats: ["Alpine", "Nature"], photo: "crowsLake", time: "Excursion", dist: "Upper Lachen Sector · ≈ 4,300 m", permit: "PAP + Local Checkpost Clearance",
    desc: "A secluded high-altitude glacial tarn nestled below Mount Chomo Yummo in upper Mangan, accessible only via Lachen-sector tracks when permits and weather allow." },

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
  { d: "namchi", name: "Namchi", cats: ["Town"], photo: "namchiTown", time: "Half day", dist: "≈ 78 km",
    desc: "The headquarters of Namchi District set amid forested southern hills, anchored by Central Park's lively plaza and views towards Kangchenjunga." },
  { d: "namchi", name: "Serdup Choling (Sirdang Monastery)", cats: ["Spiritual", "Heritage"], photo: "sirdang", time: "1 hr", dist: "≈ 79 km",
    desc: "Locally referred to as Sirdang Monastery or Alley Goompa, this 1967 Nyingma monastery above Bhaichung Stadium houses sacred murals and faces Kangchenjunga." },
  { d: "namchi", name: "Ravangla", cats: ["Town", "Viewpoint"], photo: "ravangla", time: "Overnight", dist: "≈ 65 km · 2,100 m",
    desc: "A scenic ridge town between Gangtok and Pelling known for crisp mountain air, cardamom hills, monasteries and wide Himalayan panoramas." },
  { d: "namchi", name: "Borong", cats: ["Heritage", "Village"], photo: "borong", time: "Overnight", dist: "≈ 82 km · 1,768 m",
    desc: "A charming, unhurried valley settlement beyond Ravangla famed for traditional village life, birding forests, hot springs and snowy peak vistas." },
  { d: "namchi", name: "Jorethang", cats: ["Town"], photo: "jorethang", time: "2–3 hrs", dist: "≈ 88 km",
    desc: "A bustling riverside town beside the Rangeet River in southern Sikkim, famed for its winter Maghe Sankranti fair and routes connecting the south and west." },
  { d: "namchi", name: "Sikip", cats: ["Adventure", "Nature"], photo: "sikip", time: "Half day", dist: "≈ 95 km",
    desc: "A serene Rangeet riverbank destination in Namchi District popular for pebble-beach camping, freshwater angling and seasonal river rafting." },
  { d: "namchi", name: "Kewzing", cats: ["Heritage", "Village"], photo: "kewzing", time: "Half day", dist: "≈ 75 km",
    desc: "A peaceful Bhutia heritage village near Ravangla prized for community homestays, its hillside monastery and rich Himalayan birdwatching trails." },
  { d: "namchi", name: "Maenam Hill", cats: ["Adventure", "Viewpoint"], photo: "maenamHill", time: "Full day", dist: "≈ 65 km + 12 km trek",
    desc: "A rewarding summit climb above the sanctuary forest canopy to Maenam Top (3,266 m) and its hilltop gompa for sweeping 360° Kangchenjunga views." },
  { d: "namchi", name: "Tarey Bhir", cats: ["Viewpoint", "Nature"], photo: "tareyBhir", time: "2 hrs", dist: "≈ 88 km",
    desc: "A dramatic 10,000-ft cliff ridge at Sadam with stone-stepped walkways overlooking deep forests and the Teesta–Rangeet river valley below." },
  { d: "namchi", name: "Borong Hot Springs", cats: ["Natural"], photo: "borongSprings", time: "Half day", dist: "≈ 82 km + 3 km trek",
    desc: "Natural sulfur-rich thermal pools (Borong Cha-Chu) beside the icy Rangeet River, reached via a steep 45-minute downhill forest trek." },
  { d: "namchi", name: "Ralong Hot Springs", cats: ["Natural"], photo: "ralongSprings", time: "Half day", dist: "≈ 72 km + 1.5 km trail",
    desc: "Geothermal mineral pools (Ralong Cha-Chu) nestled in a scenic river valley near sacred caves, reached via a downhill path below Ralong Monastery." },
  { d: "namchi", name: "Ralong Monastery", cats: ["Spiritual", "Heritage"], photo: "ralongMonastery", time: "1.5 hrs", dist: "≈ 72 km",
    desc: "Palchen Choling — an important Karma Kagyu monastery complex preserving the 1730 lineage, prized for murals, golden stupas and Pang Lhabsol dances." },
  { d: "namchi", name: "Sai Mandir", cats: ["Spiritual"], photo: "saiMandir", time: "1 hr", dist: "≈ 80 km",
    desc: "A distinctive two-tiered temple at Assangthang near Namchi dedicated to Shirdi Sai Baba, set amid peaceful gardens facing the Himalayan skyline." },
  { d: "namchi", name: "Yangang", cats: ["Heritage", "Village"], photo: "yangang", time: "Half day", dist: "≈ 55 km",
    desc: "A serene eco-tourism settlement nestled along the Maenam–Tendong foothills between Temi and Ravangla, home to Sog Yungdrung Ling Bon Monastery." },
  { d: "namchi", name: "Namchi Ropeway", cats: ["Adventure"], photo: "namchiRopeway", time: "1 hr", dist: "≈ 76 km (Namchi) / 55 km (Yangang)", permit: "Check operational status locally",
    desc: "Namchi's older Samdruptse–Rock Garden cable car has experienced extended closures; verify local operations or ride the newer Dhapper–Bhaleydhunga Ropeway near Yangang." },
  { d: "namchi", name: "Rock Garden", cats: ["Nature", "Viewpoint"], photo: "rockGarden", time: "1.5 hrs", dist: "≈ 76 km",
    desc: "A landscaped terraced hillside garden below Samdruptse Hill with winding paved paths, gazebos, ornamental flora and scenic southern valley views." },
  { d: "namchi", name: "Bhalay Dhunga", cats: ["Viewpoint", "Adventure"], photo: "bhalayDhunga", time: "Half day", dist: "≈ 55 km + 5 km trek · 3,300 m",
    desc: "A dramatic jutting rock spur along the Maenam ridge above Yangang offering commanding mountain vistas via forest trek or the Dhapper ropeway." },
  { d: "namchi", name: "Tig-Day Cho", cats: ["Natural"], photo: "tigDayCho", time: "2 hrs", dist: "≈ 56 km + hike",
    desc: "Also called Tikde Cho or Yangang Pokhari — a quiet, sacred forest-ringed lake near Yangang surrounded by tranquil nature trails and prayer flags." },
  { d: "namchi", name: "Neya Khola Falls", cats: ["Nature"], photo: "neyaKhola", time: "1–2 hrs", dist: "≈ 57 km",
    desc: "A striking high-drop forest waterfall (Neya Waterfalls) tucked along the Yangang–Lingmoo road among Namchi District's lush southern valleys." },
  { d: "namchi", name: "Yangang Gompa", cats: ["Spiritual", "Heritage"], photo: "yangangGompa", time: "1 hr", dist: "≈ 56 km",
    desc: "Officially Tashi Palding Monastery in Upper Yangang, a historic Nyingma monastery founded in 1787 perched peacefully above the Yangang hills." },
  { d: "namchi", name: "Kitam Bird Sanctuary", cats: ["Wildlife", "Nature"], photo: "kitam", time: "Half day", dist: "≈ 75 km · 370–980 m",
    desc: "A warm-valley reserve between Namchi and Jorethang protecting sal and deciduous forests, home to hornbills, peafowl, pheasants and over 200 bird species." },
  { d: "namchi", name: "Damthang", cats: ["Town", "Nature"], photo: "damthang", time: "Stop-over", dist: "≈ 64 km · 1,852 m",
    desc: "A peaceful forest-lined hill settlement 13 km north of Namchi overlooking misty ridges, serving as the quiet gateway village to Tendong Hill." },
  { d: "namchi", name: "Ngadak Monastery", cats: ["Spiritual", "Heritage"], photo: "ngadak", time: "1 hr", dist: "≈ 82 km",
    desc: "Officially Ngadak Thupten Shedup Dhargey Choeling — Namchi's oldest 17th-century monastery complex perched above town, renowned for its traditional Nyingma architecture and tranquil hill setting." },
  { d: "namchi", name: "Namchi Central Park", cats: ["Urban"], photo: "namchiCentralPark", time: "1–2 hrs", dist: "≈ 78 km",
    desc: "A vibrant public plaza and fountain square integrated with Namchi Bazar — framed by local shops, cafés, bakeries and cultural life in the heart of town." },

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
  { d: "gyalshing", name: "Sidkeong Tulku Bird Park", cats: ["Wildlife"], photo: "sidkeongBirdPark", time: "1–2 hrs", dist: "Rabdentse, near Geyzing",
    desc: "A bird park at Rabdentse beside the historic ruins, with landscaped natural surroundings and bird exhibits. Recent district and state reports confirm visitor facilities and park activity; check locally for current hours." },
  { d: "gyalshing", name: "Rimbi Waterfalls", cats: ["Nature"], photo: "rimbiFalls", time: "Short stop", dist: "Rimbi, Pelling–Yuksom road",
    desc: "A roadside waterfall on the Rimbi river near Darap, before Sewaro Rock Garden on the Pelling–Yuksom route. It is a separate stop from the riverside garden; take care around fast water, especially during monsoon." },
  { d: "gyalshing", name: "Singshore Bridge", cats: ["Viewpoint", "Adventure"], photo: "singshoreBridge", time: "1 hr", dist: "≈ 135 km · near Dentam",
    desc: "One of the highest suspension bridges in Sikkim, spanning a deep forested gorge between Pelling and Uttarey with sweeping valley views." },
  { d: "gyalshing", name: "Dubdi Monastery", cats: ["Spiritual", "Heritage"], photo: "dubdi", time: "1–2 hrs", dist: "≈ 126 km · Yuksom",
    desc: "Founded in 1701 above Yuksom, Dubdi ('the retreat') is Sikkim's oldest monastery, reached by a peaceful uphill forest walk." },
  { d: "gyalshing", name: "Tashiding Monastery", cats: ["Spiritual", "Heritage"], photo: "tashiding", time: "2 hrs", dist: "≈ 108 km",
    desc: "Perched on a heart-shaped hilltop between the Rathong and Rangeet rivers, one of Sikkim's holiest monasteries and home to the annual Bumchu festival." },
  { d: "gyalshing", name: "Kartok Monastery", cats: ["Spiritual"], photo: "kartok", time: "30 mins", dist: "≈ 123 km · Yuksom",
    desc: "A serene, brightly painted Nyingma monastery beside the emerald Kartok Lake in Yuksom, named after one of the three founding lamas." },
  { d: "gyalshing", name: "Norbugang Coronation Throne", cats: ["Heritage"], photo: "norbugang", time: "1 hr", dist: "≈ 123 km · Yuksom",
    desc: "The sacred stone throne and towering stupa beneath ancient pines where Sikkim's first Chogyal was consecrated in 1642." },
  { d: "gyalshing", name: "Phamrong Waterfalls", cats: ["Nature"], photo: "phamrongFalls", time: "45 mins", dist: "≈ 132 km · Yuksom road",
    desc: "One of the tallest cascading waterfalls in West Sikkim, set amidst lush hillside forest between Pelling and Yuksom." },
  { d: "gyalshing", name: "Changey Waterfalls", cats: ["Nature"], photo: "changeyFalls", time: "45 mins", dist: "≈ 130 km · near Dentam",
    desc: "A dramatic multi-tiered waterfall plunging over rocky cliffs near Dentam Valley, framed by prayer flags and green ridges." },
  { d: "gyalshing", name: "Sewaro Rock Garden", cats: ["Nature"], photo: "sewaro", time: "1 hr", dist: "≈ 129 km · Rimbi",
    desc: "A landscaped riverside garden along the Rimbi River with stone walkways, viewing decks and tranquil mountain pools." },
  { d: "gyalshing", name: "Darap Village", cats: ["Village", "Heritage"], photo: "darap", time: "Half day", dist: "≈ 122 km",
    desc: "A welcoming Limboo heritage village between Pelling and Khecheopalri known for traditional homestays, organic farms and gentle forest walks." },
  { d: "gyalshing", name: "Dentam Valley", cats: ["Nature", "Village"], photo: "dentam", time: "Half day", dist: "≈ 129 km",
    desc: "A scenic alpine-bordered valley near Singshore Bridge and Uttarey, famous for its cheese factory, rhododendron slopes and quiet village life." },
  { d: "gyalshing", name: "Legship (Kirateshwar Mahadev)", cats: ["Spiritual", "Town"], photo: "legship", time: "1 hr", dist: "≈ 95 km",
    desc: "A riverside town along the Rangeet River where the sacred Kirateshwar Mahadev Temple sits beside a suspension footbridge." },
  { d: "gyalshing", name: "Dzongri Trek", cats: ["Adventure", "Alpine"], photo: "dzongri", time: "4–5 days", dist: "From Yuksom · 4,020 m",
    permit: "Khangchendzonga National Park trekking permit required at Yuksom",
    desc: "A classic high-altitude Himalayan trek from Yuksom through oak and rhododendron forests to the Dzongri ridge for sunrise over Kangchenjunga." },
  { d: "gyalshing", name: "Goecha La Trek", cats: ["Adventure", "Alpine"], photo: "goechaLa", time: "8–10 days", dist: "From Yuksom · 4,940 m",
    permit: "Khangchendzonga National Park trekking permit required via registered operator",
    desc: "Sikkim's premier alpine expedition from Yuksom to the foot of Mt. Kangchenjunga's dramatic southeast face." },

  // Pakyong — district locations confirmed against current state and district sources.
  { d: "pakyong", name: "Aritar Lake", cats: ["Natural"], photo: "aritarLake", time: "Half day", dist: "Rongli Subdivision",
    desc: "Lampokhari, also called Aritar Lake, is a boot-shaped lake ringed by pine and broadleaf forest. It is one lake, not two separate attractions." },
  { d: "pakyong", name: "Kupup Lake", cats: ["Natural"], photo: "kupupLake", time: "Access restricted", dist: "Kupup sector", permit: "Restricted border area; confirm current district and access with authorities", desc: "A high-altitude lake popularly called Elephant Lake for its distinctive outline. The site is sometimes grouped with the RN Silk Route, but current state mapping also places Kupup in Gangtok District; confirm jurisdiction and access before travel." },
  { d: "pakyong", name: "Zuluk", cats: ["Adventure"], photo: "zuluk", time: "2 days", dist: "Old Silk Route",
    permit: "Protected-area permit and access restrictions apply",
    desc: "An offbeat Himalayan destination known for its winding historic Silk Route road and wide mountain scenery. Entry is permit and route-status dependent." },
  { d: "pakyong", name: "Gnathang Valley", cats: ["Natural"], photo: "gnathang", time: "Half day", dist: "Old Silk Route",
    permit: "Protected-area permit and access restrictions apply",
    desc: "A high-altitude valley on the Old Silk Route, often called the Ladakh of the East. Access depends on current permits and local conditions." },
  { d: "pakyong", name: "Thambi Viewpoint", cats: ["Viewpoint"], photo: "thambi", time: "Sunrise stop", dist: "Old Silk Route",
    permit: "Protected-area permit and access restrictions apply",
    desc: "A high pass viewpoint with a sweeping view over the historic Silk Route’s winding Zuluk road. Access depends on permits and route status." },
  { d: "pakyong", name: "Rolep Village", cats: ["Heritage"], photo: "rolep", time: "Half day", dist: "Pakyong District",
    desc: "A quiet riverside village for birdwatching, nature walks and learning about local village life." },
  { d: "pakyong", name: "Mankhim Viewpoint", cats: ["Viewpoint"], photo: "mankhim", time: "Half day", dist: "Aritar",
    desc: "A hilltop above Aritar with expansive views across Lampokhari Lake and the surrounding mountains." },
  { d: "pakyong", name: "Aritar Gumpa", cats: ["Spiritual"], photo: "aritarGumpa", time: "Half day", dist: "Aritar",
    desc: "A historic Karma Kagyu Buddhist monastery with traditional religious architecture and a quiet setting." },
  { d: "pakyong", name: "British Dak Bungalow", cats: ["Historical"], photo: "aritarDakBungalow", time: "Half day", dist: "Aritar",
    desc: "A colonial-era dak bungalow, also known locally as Ari Bangla, preserving part of Aritar’s architectural history." },
  { d: "pakyong", name: "Pakyong Airport", cats: ["Engineering"], photo: "airport", time: "Landmark", dist: "Pakyong",
    desc: "A striking hilltop airport and engineering landmark set among Himalayan ridges. Airport access is subject to operational and security rules; this is not an unrestricted visitor attraction." },
  { d: "pakyong", name: "Rorathang", cats: ["Town"], photo: "pakyongDist", time: "Half day", dist: "Pakyong District",
    desc: "A riverside settlement framed by green hills and the surrounding river valley." },
  { d: "pakyong", name: "Rongli", cats: ["Town"], photo: "pakyongDist", time: "Half day", dist: "Pakyong District",
    desc: "A scenic market town and gateway to the Old Silk Route. Protected-area travel beyond the permit point requires prior authorization." },
  { d: "pakyong", name: "Lingtam Village", cats: ["Heritage"], photo: "lingtam", time: "Half day", dist: "Rongli Subdivision",
    desc: "A green mountain village recognized in district tourism planning, with a traditional Himalayan way of life and local Buddhist heritage." },
  { d: "pakyong", name: "Phadamchen", cats: ["Heritage"], photo: "phadamchen", time: "Half day", dist: "Rongli Subdivision",
    desc: "A forested mountain village with rich birdlife and Himalayan scenery, identified by the district as a tourism village." },
  { d: "pakyong", name: "Que Khola Falls", cats: ["Nature"], photo: "queKhola", time: "Roadside stop", dist: "Near Phadamchen",
    desc: "A waterfall in the Silk Route region recognized by the state as a tourism site at Phadamchen. Stop only where local access and conditions allow." },
  { d: "pakyong", name: "Pastanga Village", cats: ["Heritage"], photo: "pastanga", time: "Half day", dist: "Pakyong District",
    desc: "A peaceful village with terraced slopes, cardamom groves and Rai and Lepcha homestays." },
  { d: "pakyong", name: "Rhenock", cats: ["Heritage"], photo: "aritarLake", time: "Half day", dist: "Pakyong District",
    desc: "A historic settlement in Pakyong District, near Aritar and the Old Silk Route. The surrounding green hills reflect the region’s rural Himalayan character." },
  { d: "pakyong", name: "Lungthung Viewpoint", cats: ["Viewpoint"], photo: "lungthung", time: "Sunrise stop", dist: "Old Silk Route",
    permit: "Protected-area permit required for the Old Silk Route; confirm current road access and restrictions before travel.",
    desc: "A high ridge viewpoint beyond Thambi on the Old Silk Route, distinct from Thambi’s lookout over Zuluk’s loops. On clear mornings it offers broad Himalayan views and sunrise scenery; access depends on permits, weather and road conditions." },

  // Soreng — current district locations and distinct experiences.
  { d: "soreng", name: "Soreng", cats: ["Town"], photo: "sorengTown", time: "Half day", dist: "District headquarters",
    desc: "A hill town and district headquarters set among agricultural slopes, orange-growing areas and mountain views." },
  { d: "soreng", name: "Rinchenpong", cats: ["Spiritual"], photo: "rinchenpong", time: "Overnight", dist: "Soreng District",
    desc: "A peaceful Himalayan town with Buddhist heritage, village walks and expansive mountain views." },
  { d: "soreng", name: "Varsey Rhododendron Sanctuary", cats: ["Wildlife"], photo: "barsey", time: "Full day", dist: "Hilley trailhead", permit: "Forest entry permit at Hilley; RAP applies to foreign visitors",
    desc: "A protected forest known for rhododendron diversity and trekking trails. Bloom is typically strongest in March and April, but varies by year; entry requires a current forest permit." },
  { d: "soreng", name: "Hilley", cats: ["Nature"], photo: "hilley", time: "Stop or overnight", dist: "Varsey trailhead",
    desc: "A mountain settlement and trailhead for Varsey Rhododendron Sanctuary; the forest entry check post is at Hilley." },
  { d: "soreng", name: "Kaluk", cats: ["Nature", "Natural"], photo: "kaluk", time: "Overnight", dist: "Soreng District",
    desc: "A scenic mountain settlement near Rinchenpong with views toward the Himalayan range." },
  { d: "soreng", name: "Chakung Monastery", cats: ["Spiritual"], photo: "chakungMonastery", time: "Half day", dist: "Chakung",
    desc: "A Buddhist monastery in Chakung, a Soreng district village, offering a quiet place for prayer and reflection. Follow local monastery customs." },
  { d: "soreng", name: "Rinchenpong Monastery", cats: ["Spiritual"], photo: "rinchenpongMonastery", time: "Half day", dist: "Rinchenpong",
    desc: "Sang Ngag Yangtse Monastery, founded around 1730, is known for its rare Ati Buddha statue and tranquil setting above Rinchenpong." },
  { d: "soreng", name: "Poison Lake (Bikh Pokhari)", cats: ["Historical"], photo: "poisonLake", time: "Short walk", dist: "Rinchenpong",
    desc: "A small pond associated with a local story about resistance to British forces. Treat the poisoning account as local tradition; do not drink or enter the water." },
  { d: "soreng", name: "Okhrey Village", cats: ["Heritage"], photo: "okhrey", time: "Overnight", dist: "Soreng District",
    desc: "A traditional mountain village and base for local homestays and nature walks near the Varsey route." },
  { d: "soreng", name: "Daramdin", cats: ["Heritage"], photo: "daramdin", time: "Half day", dist: "Soreng District",
    desc: "A culturally significant settlement in the district with local traditions and rural heritage." },
  { d: "soreng", name: "Sombaria", cats: ["Town"], photo: "sombaria", time: "Half day", dist: "Soreng District",
    desc: "A small town surrounded by agricultural slopes, green hills and rural landscapes." },
  { d: "soreng", name: "Sribadam Village", cats: ["Heritage"], photo: "sribadam", time: "Overnight", dist: "Soreng District",
    desc: "A peaceful agrarian village with Buddhist monasteries, streams, forest and mountain scenery." },
  { d: "soreng", name: "Chuli Dara Viewpoint", cats: ["Viewpoint"], photo: "chuliDara", time: "Half day", dist: "Soreng",
    desc: "A hilltop viewpoint reached by a walk from Soreng, identified by the district administration as a local scenic spot." },
  { d: "soreng", name: "Deythang Village", cats: ["Heritage"], photo: "deythang", time: "Half day", dist: "Soreng District",
    desc: "A rural village in the Mangalbarey area of Soreng District, offering a glimpse of local village life and Sikkimese culture." },
  { d: "soreng", name: "Zoom Village", cats: ["Nature"], photo: "zoomVillage", time: "Half day", dist: "Soreng District",
    desc: "A village in Soreng District’s Zoom revenue block, near Rock Garden Zoom, a local sightseeing spot. Soreng’s terraced slopes and countryside landscapes frame the area." },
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
    { route: "Gangtok – Geyzing – Pelling – Yuksom", via: "Ravangla / Jorethang", status: "open", note: "Long drive (5–6 hrs); start early." }
  ]
};

/* ---- Home page dining feature background carousel (exterior slides; add restaurant photos here when supplied) ---- */
export const diningSlides = [
  {
    src: photos.hotelExterior,
    sm: "/hotel/facade/IMG_6854-sm.webp",
    alt: "Exterior facade of Hotel Golden Pagoda on M.G. Marg, Gangtok"
  },
  {
    src: photos.hotelExterior,
    sm: "/hotel/facade/IMG_6854-sm.webp",
    alt: "Exterior facade of Hotel Golden Pagoda on M.G. Marg, Gangtok"
  }
];

/* ---- Helpers ---- */
import { optimizedImageFiles } from "./optimizedImages.js";
const imageAssetPaths = new Set(optimizedImageFiles);
const resolveImagePath = (value) => {
  if (typeof value !== "string" || !value.trim()) return null;
  if (Object.hasOwn(photos, value)) return photos[value];
  if (value.startsWith("/")) return value;
  if (/^(?:https?:|data:|blob:)/i.test(value)) return value;
  return null;
};
const responsiveCandidates = (source) => {
  if (!source || !/^\/(?!\/)/.test(source)) return [];
  if (/\.(?:jpe?g|png)$/i.test(source)) {
    const stem = source.replace(/\.(?:jpe?g|png)$/i, "");
    return [400, 800, 1200, 1920].map(width => `${stem}-${width}.webp`).filter(path => imageAssetPaths.has(path)).map(path => ({ path, width: Number(path.match(/-(\d+)\.webp$/)[1]) }));
  }
  const stem = source.replace(/\.(?:webp|avif)$/i, "");
  return [400, 800, 1200, 1920].map(width => `${stem}-${width}.webp`).filter(path => imageAssetPaths.has(path)).map(path => ({ path, width: Number(path.match(/-(\d+)\.webp$/)[1]) }));
};
export const P = (key, w, h) => {
  const source = resolveImagePath(key);
  if (!source) {
    if (import.meta.env.DEV) console.warn(`[images] Unresolved image reference:`, key);
    return "";
  }
  const candidates = responsiveCandidates(source);
  const candidate = candidates.find(item => item.width >= (w || 800)) || candidates.at(-1);
  return img(candidate?.path || source, w, h);
};
// Accept photo keys and URLs in all image components; emit only candidates present in public/.
export const imageSet = (value) => {
  const source = resolveImagePath(value);
  if (!source) {
    if (import.meta.env.DEV) console.warn(`[images] Unresolved image reference:`, value);
    return { src: "", srcSet: undefined };
  }
  const candidates = responsiveCandidates(source);
  if (!candidates.length) return { src: source, srcSet: undefined };
  const preferred = candidates.find(item => item.width >= 800) || candidates.at(-1);
  return {
    src: preferred.path,
    srcSet: candidates.map(item => `${item.path} ${item.width}w`).join(", "),
  };
};
export const distOf = slug => districts.find(d => d.slug === slug);
