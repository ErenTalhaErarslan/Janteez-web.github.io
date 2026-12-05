/**
 * Janteez - Güncel Jant Kataloğu Veri Tabanı (27 Model - 8 Marka)
 * Türkiye Pazarı Satış Gücü, Ölçü, Bijon ve Araç Uyumluluk Verileri ile Entegre
 */

const TURKEY_VEHICLE_MAP = {
  "BMW": [
    "1 Serisi / M (E81, E82, E87, E88, F20, F21, F40, F70)",
    "2 Serisi / M2 (F22, F23, F44, F45, F46, F74, F78, U06, G42, F87, G87)",
    "3 Serisi / M3 (E46, E90, E91, E92, E93, F30, F31, F34, F35, F80, G20, G21, G28, G80, G81)",
    "4 Serisi / M4 (F32, F33, F36, F82, F83, G22, G23, G26, G82, G83)",
    "5 Serisi / M5 (E39, E60, E61, F07, F10, F11, F18, F90, G30, G31, G38, G60, G61, G68, G90, G99)",
    "6 Serisi / M6 (E63, E64, F06, F12, F13, G32)",
    "7 Serisi (E38, E65, E66, F01, F02, G11, G12, G70)",
    "8 Serisi / M8 (G14, G15, G16, F91, F92, F93)",
    "Z4 / Z4 M (E85, E86, E89, G29)",
    "X1 / M Performance (E84, F48, F49, U11)",
    "X2 / M Performance (F39, U10)",
    "X3 / X3 M (E83, F25, G01, G08, F97, G45)",
    "X4 / X4 M (F26, G02, F98)",
    "X5 / X5 M (E53, E70, F15, F85, G05, F95, G18)",
    "X6 / X6 M (E71, E72, F16, F86, G06, F96)",
    "X7 / M Performance (G07)",
    "XM (G09)"
  ],
  "Mercedes": [
    "A Serisi / AMG (W168, W169, W176, W177, V177)",
    "B Serisi (W245, W246, W247)",
    "C Serisi / AMG (W203, S203, CL203, W204, S204, C204, W205, S205, C205, A205, W206, S206)",
    "E Serisi / AMG (W210, S210, W211, S211, W212, S212, C207, A207, W213, S213, C238, A238, W214, S214)",
    "S Serisi / AMG (W220, V220, W221, V221, W222, V222, X222, W223, V223, Z223)",
    "CLA / AMG (C117, X117, C118, X118, C174, C178, X174, X178)",
    "CLS / AMG (C219, C218, X218, C257)",
    "CLK / AMG (C208, A208, C209, A209)",
    "CLE / AMG (C236, A236)",
    "GLA / AMG (X156, H247)",
    "GLB / AMG (X247, X248)",
    "GLC / AMG (X253, C253, X254, C254)",
    "ML / GLE / AMG (W163, W164, W166, W167, C292, C167)",
    "GL / GLS / AMG (X164, X166, X167)",
    "G Serisi / AMG (W463, W463A, W465)",
    "SLK / SLC / AMG (R170, R171, R172)",
    "SL / AMG (R129, R230, R231, R232)",
    "AMG GT (C190, R190, X290, C192)"
  ],
  "Porsche": [
    "911 Carrera / Turbo / GT2 / GT3 / RS (996, 997, 991, 992)",
    "718 Boxster / Spyder / RS (986, 987, 981, 982)",
    "718 Cayman / GT4 / RS (987, 981, 982)",
    "Cayenne / S / GTS / Turbo / GT (9PA 955/957, 92A 958, 9YA, 9YB)",
    "Cayenne Electric (K1 E4)",
    "Macan / S / GTS / Turbo (95B)",
    "Macan Electric / Turbo (XAB)",
    "Panamera / 4S / GTS / Turbo (970, 971, 976)",
    "Taycan / 4S / GTS / Turbo (Y1A, Y1B, Y1C)",
    "Carrera GT (980)",
    "918 Spyder (918)"
  ],
  "Ferrari": [
    "360 Modena / Spider / Challenge Stradale (F131)",
    "F430 / Spider / Scuderia / 16M (F131E)",
    "458 Italia / Spider / Speciale (F142)",
    "488 GTB / Spider / Pista (F142M)",
    "F8 Tributo / Spider (F142MFL)",
    "296 GTB / GTS / Speciale (F171)",
    "California / California T (F149, F149M)",
    "Portofino / Portofino M (F164)",
    "Roma / Roma Spider (F169)",
    "Amalfi (F169M)",
    "456 GT / GTA / M (F116)",
    "550 / 575M Maranello (F133)",
    "599 GTB / GTO / SA Aperta (F141)",
    "612 Scaglietti (F137)",
    "FF / GTC4Lusso / Lusso T (F151, F151M)",
    "F12berlinetta / F12tdf (F152)",
    "812 Superfast / GTS / Competizione (F152M)",
    "12Cilindri / Spider (F167)",
    "SF90 Stradale / Spider / XX (F173)",
    "849 Testarossa / Spider (F173M)",
    "Purosangue SUV (F175)",
    "Enzo Ferrari (F140)",
    "LaFerrari / Aperta (F150)",
    "Monza SP1 / SP2 (F152)",
    "Daytona SP3 (F251)",
    "F80 (F250)",
    "Luce Elektrikli (F222)"
  ],
  "Fiat": [
    "Egea / Tipo / Cross (356, 357)",
    "Linea (323)",
    "Albea / Siena (178, 172, 372)",
    "Palio / Weekend (178, 171, 173, 371)",
    "Punto / Grande Punto / Evo / Abarth (188, 199)",
    "Bravo / Brava (182, 198)",
    "Marea / Weekend (185)",
    "Stilo / Abarth (192)",
    "500 / 500C / Abarth (312)",
    "500e Elektrikli (332)",
    "500L / Trekking / Cross (330, 351, 352)",
    "500X / Cross / Sport (334)",
    "600 / 600e / Abarth (364, 365)",
    "Panda / 4x4 / Cross (141, 169, 312, 319)",
    "Grande Panda (325)",
    "Idea (350)",
    "Multipla (186)",
    "Sedici SUV (189)",
    "Freemont SUV (345)",
    "124 Spider / Abarth (348)",
    "Doblo / Cargo (119, 223, 263, 510, 511)",
    "Fiorino / Qubo (225)"
  ],
  "Renault": [
    "Clio / RS / GT (X65, X85, X98, XJA)",
    "Symbol / Thalia (LB, LU, L8)",
    "Megane / RS / GT (X64, X84, X95, XFB)",
    "Megane E-Tech Electric (BCB)",
    "Fluence / ZE (L38, L30)",
    "Taliant (LJI)",
    "Talisman / Initiale Paris (L47, LFD, KFD)",
    "Laguna / GT / Coupé (X56, X74, X91)",
    "Latitude (L43)",
    "Scenic / Grand Scenic (J64, J84, J95, JFA)",
    "Scenic E-Tech Electric (HCB)",
    "Captur / RS Line / Esprit Alpine (J87, HJB)",
    "Kadjar / Black Edition (HFE)",
    "Austral / Esprit Alpine (HHN)",
    "Arkana / RS Line / Esprit Alpine (LJC, LCM)",
    "Rafale / Esprit Alpine (DHN)",
    "Koleos / Initiale Paris (HY, HC)",
    "Espace / Initiale Paris / Esprit Alpine (X66, X81, JFC, RHN)",
    "Twingo / GT / RS (X06, X44, X07)",
    "Renault 4 E-Tech (X1316)",
    "Renault 5 E-Tech / Turbo 3E (X1315)",
    "Zoe (X10)",
    "Twizy (X09)",
    "Modus / Grand Modus (X77)",
    "Kangoo / Express / E-Tech (X76, X61, XFK)",
    "Trafic (X83, X82)",
    "Master / E-Tech (X70, X62, XDD)"
  ],
  "Citroen": [
    "C-Elysée (DD)",
    "C3 (FC, FN, SC, SX, CC21)",
    "C3 Aircross (A88, CC24)",
    "C4 / ë-C4 (LC, LA, NC, C41)",
    "C4 X / ë-C4 X (C43)",
    "C4 Cactus (0B, 0P)",
    "C4 Picasso / SpaceTourer (UD, UA, 3D, 3A)",
    "C5 (DC, DE, RC, RE, RD, RW)",
    "C5 Aircross (C84)",
    "Berlingo / Multispace (M49, M59, B9, K9)",
    "Saxo / VTR / VTS (S0, S1)",
    "Xsara / Picasso (N0, N1, N2, N68)"
  ],
  "Volkswagen": [
    "Polo / GTI / R-Line (9N, 6R, 6C, AW / BZ)",
    "Golf / GTI / R / GTD (Mk4 1J, Mk5 1K, Mk6 5K, Mk7 5G, Mk8 CD)",
    "Passat / Variant / Alltrack (B5 3B, B6 3C, B7 36, B8 3G, B9 3J)",
    "Passat CC / Arteon (357/358, 3H)",
    "Jetta / Bora (Bora 1J, Mk5 1K, Mk6 5C6, Mk7 BU3)",
    "Tiguan / Allspace (5N, AD1 / BW2, CT1)",
    "T-Roc / T-Roc R (A11, D11)",
    "T-Cross / Taigo (C11, CS1)",
    "Touareg (7L, 7P, CR)",
    "Touran (1T, 5T)",
    "Caddy / Caddy Cargo (2K, SB)",
    "Transporter / Caravelle (T4 70, T5 7H/7E, T6/T6.1, T7 Multivan ST)",
    "Amarok (2H, T1)",
    "Scirocco / R (137)",
    "Beetle (1C/9C, 5C)",
    "Lupo / Up! (6X/6E, 12/AA)"
  ],
  "Cupra": [
    "Leon / Sportstourer / VZ (KL1, KLD)",
    "Formentor / VZ / VZ5 (KM7)",
    "Born (K1)",
    "Ateca (KH7)",
    "Tavascan (KUV)",
    "Terramar (KP1)"
  ],
  "Seat": [
    "Ibiza / FR / Cupra (6L, 6J, KJ1)",
    "Leon / FR / Cupra (1M, 1P, 5F, KL1)",
    "Arona (KJ7)",
    "Ateca (KH7)",
    "Tarraco (KN2)",
    "Toledo (1M, 5P, KG3)",
    "Alhambra (7M, 710)",
    "Altea / Altea XL (5P)"
  ],
  "Honda": [
    "Civic / Type R / Sedan / Hatchback (EK, EP, FN/FK, FC/FK 10. Nesil, FL 11. Nesil)",
    "City (GM2/GM4, GM6, GN)",
    "Jazz / Crosstar (GD, GE, GK, GR)",
    "Accord (CG/CH, CL/CM, CU, CV)",
    "CR-V / e:HEV (RD, RE, RM, RW, RS)",
    "HR-V / e:NY1 (GH, RU, RV)",
    "ZR-V (RZ)",
    "S2000 (AP1, AP2)",
    "Prelude (BB)"
  ],
  "Audi": [
    "A1 / S1 Sportback (8X, GB)",
    "A3 / S3 / RS3 Sportback / Sedan (8L, 8P, 8V, 8Y)",
    "A4 / S4 / RS4 / Allroad (B5 8D, B6/B7 8E, B8 8K, B9 8W)",
    "A5 / S5 / RS5 Sportback / Coupé / Cabriolet (8T/8F, F5, FU)",
    "A6 / S6 / RS6 / Allroad (C5 4B, C6 4F, C7 4G, C8 4K)",
    "A7 / S7 / RS7 Sportback (4G8, 4K8)",
    "A8 / S8 (D2 4D, D3 4E, D4 4H, D5 4N)",
    "Q2 / SQ2 (GA)",
    "Q3 / Q3 Sportback / RS Q3 (8U, F3)",
    "Q4 e-tron / Q4 Sportback e-tron (F4)",
    "Q5 / SQ5 / Q5 Sportback (8R, FY, GU)",
    "Q7 / SQ7 (4L, 4M)",
    "Q8 / SQ8 / RS Q8 (4M8)",
    "e-tron / Q8 e-tron / Q8 Sportback e-tron (GE)",
    "e-tron GT / RS e-tron GT (F8)",
    "TT / TTS / TT RS (8N, 8J, FV 8S)",
    "R8 (42, 4S)"
  ]
};

const DEFAULT_WHEEL_PRODUCTS = [
  // --- BBS ---
  {
    id: "bbs-fir",
    
    url: "/urun/bbs/ci-r/",
    name: "FI-R Forged",
    brand: "BBS",
    category: "performans",
    categoryLabel: "Performans",
    badge: "Premium Ofset Lideri",
    marketPowerTitle: "Ultra Hafif Dövme Pist Mühendisliği",
    marketPowerDesc: "9.000+ ton basınçla dövülen 6000 serisi alüminyum gövdesi ve kollara açılan özel CNC hafifletme cepleri sayesinde yaylanmayan kütleyi minimuma indirir.",
    image: "assets/wheels-v2/bbs-fir/1.webp",
    images: ["assets/wheels-v2/bbs-fir/1.webp", "assets/wheels-v2/bbs-fir/2.webp"],
    price: 92000,
    priceFormatted: "₺92.000",
    stockStatus: "instock",
    stockCount: 8,
    rating: 5.0,
    description: "Kollarda açılan özel hafifletme yuvalarıyla havacılık mühendisliğinin sınırlarını zorlayan efsanevi tek parça dövme jant.",
    features: [
      "Tek Parça Dövme Alüminyum (Forged Monoblock)",
      "Kollarda Özel CNC Hafifletme Cepleri",
      "Staggered (Kademeli Ön/Arka) Ofset Uyumu",
      "Pist ve Yüksek Tork Onaylı"
    ],
    specs: {
      diameter: "19\" - 20\"",
      width: "9.0J - 11.5J",
      pcd: "5x112 / 5x120",
      et: "ET20 - ET45",
      material: "Havacılık Sınıfı Dövme Alüminyum",
      weight: "7.9 kg (20\")",
      finish: "Platinum Silver / Satin Black / Bronze",
      origin: "Almanya",
      compatibility: ["BMW (F30, G20, G30, 4 Serisi)", "Mercedes (W205, W206, W213)", "Cupra Formentor"]
    }
  },
  {
    id: "bbs-chr",
    
    url: "/urun/bbs/ch-r/",
    name: "CH-R Motorsport",
    brand: "BBS",
    category: "performans",
    categoryLabel: "Performans",
    badge: "Klasik Performans İkonu",
    marketPowerTitle: "Flow-Forming & Çelik Rim Koruma",
    marketPowerDesc: "BBS'in öncüsü olduğu flow-forming teknolojisiyle inceltilmiş iç çember, arka frezeli kollar ve değiştirilebilir paslanmaz çelik jant koruma halkası sunar.",
    image: "assets/wheels-v2/bbs-chr/1.webp",
    images: ["assets/wheels-v2/bbs-chr/1.webp", "assets/wheels-v2/bbs-chr/2.webp"],
    price: 54500,
    priceFormatted: "₺54.500",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.9,
    description: "Motorsporlarından ilham alan ikonik Y-kol geometrisi ve paslanmaz çelik jant koruma halkasıyla hem pist hem sokak kullanımına hazır.",
    features: [
      "Flow-Forming Hafif Üretim Teknolojisi",
      "Değiştirilebilir Paslanmaz Çelik Rim Protector",
      "Lazer İşlemeli Motorsport Yazısı",
      "TÜV Onaylı Yüksek Mukavemet"
    ],
    specs: {
      diameter: "18\" - 19\"",
      width: "8.0J - 10.5J",
      pcd: "5x112 / 5x120",
      et: "ET25 - ET48",
      material: "Flow-Formed Hafif Alaşım",
      weight: "9.6 kg (19\")",
      finish: "Satin Black / Brilliant Silver / Titanium",
      origin: "Almanya",
      compatibility: ["BMW (E90, F30)", "VW Golf 7/8", "Audi A3/A4", "Seat Leon", "Mercedes C Serisi"]
    }
  },
  {
    id: "bbs-lm",
    
    url: "/urun/bbs/lm/",
    name: "LM (Le Mans) 2-Piece",
    brand: "BBS",
    category: "performans",
    categoryLabel: "Performans",
    badge: "Fuar & Prestij Modeli",
    marketPowerTitle: "Le Mans Efsanesi 2 Parçalı Dövme",
    marketPowerDesc: "Le Mans 24 Saat yarışlarından doğan iki parçalı modüler dövme yapı; titanyum bağlantı vidaları ve elmas kesim parlak dış çemberiyle hem pist hem proje ikonu.",
    image: "assets/wheels-v2/bbs-lm/1.webp",
    images: ["assets/wheels-v2/bbs-lm/1.webp", "assets/wheels-v2/bbs-lm/2.webp"],
    price: 86000,
    priceFormatted: "₺86.000",
    stockStatus: "instock",
    stockCount: 8,
    rating: 5.0,
    description: "Le Mans 24 Saat yarışları için geliştirilen, elmas kesim derin lip yapılı iki parçalı dövme klasik.",
    features: [
      "2 Parçalı Dövme Alüminyum Yapı",
      "Titanyum Bağlantı Vidaları",
      "Elmas Kesim Parlak Lip",
      "Fuar & Özel Proje Uyumu"
    ],
    specs: {
      diameter: "19\" - 20\"",
      width: "8.5J - 11.0J",
      pcd: "5x112 / 5x120",
      et: "ET20 - ET45",
      material: "2-Piece Forged Alüminyum",
      weight: "9.2 kg (19\")",
      finish: "Diamond Silver / Gold / Diamond Black",
      origin: "Japonya / Almanya",
      compatibility: ["BMW (F10, F30)", "Mercedes E Serisi (W213)", "Audi A5"]
    }
  },
  {
    id: "bbs-sr",
    
    url: "/urun/bbs/sr/",
    name: "SR Series",
    brand: "BBS",
    category: "konfor",
    categoryLabel: "Konfor",
    badge: "OEM+ Konfor Serisi",
    marketPowerTitle: "Dört Mevsim OEM+ Alman Kalitesi",
    marketPowerDesc: "X-ray kontrollü düşük basınç döküm gövdesi ve kış koşullarına dayanıklı özel boyası ile günlük sürüşte konfor ve uzun ömürlü sağlamlık sunar.",
    image: "assets/wheels-v2/bbs-sr/1.webp",
    images: ["assets/wheels-v2/bbs-sr/1.webp", "assets/wheels-v2/bbs-sr/2.webp"],
    price: 36500,
    priceFormatted: "₺36.500",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.7,
    description: "Günlük kullanım ve dört mevsim sürüş konforu için optimize edilmiş, temizlenebilir ve dayanıklı Alman mühendisliği.",
    features: [
      "Dört Mevsim Dayanıklı Özel Kaplama",
      "Kışlık Takım & OEM+ Konfor Uyumu",
      "Kolay Temizlenen Çift Kollu Tasarım",
      "OEM Sensör (TPMS) Tam Uyumu"
    ],
    specs: {
      diameter: "17\" - 18\"",
      width: "7.5J - 8.5J",
      pcd: "5x112 / 5x114.3",
      et: "ET35 - ET48",
      material: "Düşük Basınç Döküm Alaşım",
      weight: "10.8 kg (18\")",
      finish: "Himalaya Grey Satin / Vulcano Grey",
      origin: "Almanya",
      compatibility: ["VW Golf", "Skoda Octavia/Superb", "Seat Leon", "Honda Civic"]
    }
  },
  {
    id: "bbs-xr",
    
    url: "/urun/bbs/xr/",
    name: "XR Design",
    brand: "BBS",
    category: "konfor",
    categoryLabel: "Konfor",
    badge: "OEM+ Konfor Serisi",
    marketPowerTitle: "Modern 7 Y-Kollu Design Serisi",
    marketPowerDesc: "İç içe geçen 7 Y-kollu dinamik geometrisi, yüksek yük kapasitesi ve opsiyonel paslanmaz çelik kenar korumasıyla şehir içi ve uzun yolda dengeli performans sağlar.",
    image: "assets/wheels-v2/bbs-xr/1.webp",
    images: ["assets/wheels-v2/bbs-xr/1.webp", "assets/wheels-v2/bbs-xr/2.webp"],
    price: 41000,
    priceFormatted: "₺41.000",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.8,
    description: "7 adet iç içe geçen Y koluyla klasik BBS karakterini modern VAG ve Honda platformlarına taşıyan konfor odaklı seri.",
    features: [
      "7 Y-Kollu Dinamik Geometri",
      "Paslanmaz Çelik Rim Koruma Opsiyonu",
      "Yüksek Darbe Emici Alaşım",
      "Sessiz & Dengeli Şehir İçi Sürüş"
    ],
    specs: {
      diameter: "17\" - 18\"",
      width: "8.0J - 8.5J",
      pcd: "5x112 / 5x114.3",
      et: "ET35 - ET45",
      material: "Özel Hafif Alaşım",
      weight: "10.4 kg (18\")",
      finish: "Platinum Silver / Gloss Black / Bronze",
      origin: "Almanya",
      compatibility: ["VW Golf", "Skoda Octavia/Superb", "Seat Leon", "Honda Civic"]
    }
  },

  // --- HRE ---
  {
    id: "hre-p101",
    
    url: "/urun/hre/p101/",
    name: "P101 Monoblok",
    brand: "HRE",
    category: "premium",
    categoryLabel: "Premium",
    badge: "Üst Segment Vitrin Ürünü",
    marketPowerTitle: "6061-T6 Havacılık Sınıfı Monoblok",
    marketPowerDesc: "ABD'de tek parça dövme bloktan CNC ile işlenen P101, yan kol frezeleri ve arka yüzey hafifletmeleriyle süper otomobiller için en düşük dönme ataletini sunar.",
    image: "assets/wheels-v2/hre-p101/1.webp",
    images: ["assets/wheels-v2/hre-p101/1.webp", "assets/wheels-v2/hre-p101/2.webp"],
    price: 118000,
    priceFormatted: "₺118.000",
    stockStatus: "instock",
    stockCount: 8,
    rating: 5.0,
    description: "Süper spor otomobillerin vazgeçilmezi. En hafif ve en rijit monoblok dövme mimarisiyle üst düzey prestij ve performans.",
    features: [
      "Tek Parça CNC Dövme Monoblok",
      "Maksimum Büyük Fren Kaliper Boşluğu",
      "Ultra İnce Ağırlık Azaltılmış Kollar",
      "Ömür Boyu Yapısal Garanti"
    ],
    specs: {
      diameter: "19\" - 20\"",
      width: "8.5J - 11.0J",
      pcd: "5x112 / 5x120",
      et: "ET20 - ET45",
      material: "6061-T6 Aerospace Forged",
      weight: "8.2 kg (20\")",
      finish: "Brushed Dark Clear / Satin Bronze / Gloss Black",
      origin: "ABD",
      compatibility: ["BMW (G20, G30, F10)", "Audi A4/A5/A6"]
    }
  },
  {
    id: "hre-ff01",
    
    url: "/urun/hre/ff01/",
    name: "FF01 FlowForm",
    brand: "HRE",
    category: "performans",
    categoryLabel: "Performans",
    badge: "En Çok Aranan HRE",
    marketPowerTitle: "Japonya Üretimi FlowForm Klasik",
    marketPowerDesc: "HRE'nin klasik çok kollu mesh tasarımını flow-forming iç çember sıkıştırmasıyla birleştirir; döküm jantlara kıyasla daha yüksek çekme mukavemeti ve hafiflik sunar.",
    image: "assets/wheels-v2/hre-ff01/1.webp",
    images: ["assets/wheels-v2/hre-ff01/1.webp", "assets/wheels-v2/hre-ff01/2.webp"],
    price: 52000,
    priceFormatted: "₺52.000",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.9,
    description: "HRE'nin FlowForm teknolojisiyle döküm fiyatına dövme jant dayanıklılığı ve ikonik çok kollu spor görünüm sunan modeli.",
    features: [
      "FlowForm Akış Şekillendirme",
      "Yüksek Sertlik ve Düşük Ağırlık",
      "Alman Grubu İçin İdeal Stok Ofseti",
      "TÜV ve JWL Sertifikalı"
    ],
    specs: {
      diameter: "18\" - 19\"",
      width: "8.5J - 10.0J",
      pcd: "5x112 / 5x120",
      et: "ET28 - ET45",
      material: "Flow-Formed Alüminyum",
      weight: "9.5 kg (19\")",
      finish: "Tarmac Black / Liquid Metal / Fog",
      origin: "ABD / Japonya",
      compatibility: ["BMW (E90, F30, 4 Serisi)", "Mercedes (W204, W205, CLA)", "Audi A4"]
    }
  },
  {
    id: "hre-ff10",
    
    url: "/urun/hre/ff10/",
    name: "FF10 FlowForm",
    brand: "HRE",
    category: "performans",
    categoryLabel: "Performans",
    badge: "Yeni Nesil Premium",
    marketPowerTitle: "Çok Pencereli Yeni Nesil FlowForm",
    marketPowerDesc: "İnce çoklu mesh geometrisi ve yüksek yük kapasitesiyle G-kasa sedanlardan performans SUV'larına kadar modern araçların büyük fren kaliperlerine tam uyum sağlar.",
    image: "assets/wheels-v2/hre-ff10/1.webp",
    images: ["assets/wheels-v2/hre-ff10/1.webp", "assets/wheels-v2/hre-ff10/2.webp"],
    price: 56000,
    priceFormatted: "₺56.000",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.9,
    description: "Karmaşık çok kollu mesh mimarisiyle G kasa BMW, yeni nesil Mercedes ve Tesla modellerine agresif bir duruş kazandırır.",
    features: [
      "Yeni Nesil FlowForm Mühendisliği",
      "Derin Konkav Merkez Yapısı",
      "Tesla & Elektrikli Araç Yük Uyumu",
      "Yüksek Fren Soğutma Açıklığı"
    ],
    specs: {
      diameter: "19\" - 20\"",
      width: "8.5J - 10.5J",
      pcd: "5x112 / 5x114.3",
      et: "ET25 - ET45",
      material: "Flow-Formed Alüminyum",
      weight: "9.8 kg (20\")",
      finish: "Liquid Metal / Tarmac / Stone Dark",
      origin: "ABD / Japonya",
      compatibility: ["BMW (G20, G30, G22)", "Mercedes (W206, C118)", "Tesla Model Y", "Audi A3/A5"]
    }
  },
  {
    id: "hre-ff11",
    
    url: "/urun/hre/ff11/",
    name: "FF11 FlowForm",
    brand: "HRE",
    category: "premium",
    categoryLabel: "Premium",
    badge: "Yeni Nesil Premium",
    marketPowerTitle: "Dövme Seriden İlham Alan Split-Mesh",
    marketPowerDesc: "HRE'nin özel dövme serilerinden uyarlanan çift kollu derin profilli mimarisiyle hem agresif görsel derinlik hem de günlük kullanımda yüksek dayanıklılık sunar.",
    image: "assets/wheels-v2/hre-ff11/1.webp",
    images: ["assets/wheels-v2/hre-ff11/1.webp", "assets/wheels-v2/hre-ff11/2.webp"],
    price: 58000,
    priceFormatted: "₺58.000",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.9,
    description: "Çift 5 kollu keskin hatlarıyla G kasa BMW, Mercedes W206 ve Tesla Model Y gövde çizgilerini kusursuz tamamlar.",
    features: [
      "Keskin Split 5-Spoke Tasarım",
      "FlowForm Hafifletilmiş Gövde",
      "Büyük Kaliperler İçin Geniş İç Hacim",
      "Özel HRE Merkez Kapağı"
    ],
    specs: {
      diameter: "19\" - 20\"",
      width: "8.5J - 10.5J",
      pcd: "5x112 / 5x114.3",
      et: "ET25 - ET45",
      material: "Flow-Formed Alüminyum",
      weight: "9.4 kg (20\")",
      finish: "Liquid Metal / Tarmac",
      origin: "ABD / Japonya",
      compatibility: ["BMW (G20, G30, G22)", "Mercedes (W206, C118)", "Tesla Model Y", "Audi A3/A5"]
    }
  },

  // --- OZ RACING ---
  {
    id: "oz-ultraleggera",
    
    url: "/urun/oz-racing/ultraleggera/",
    name: "Ultraleggera HLT",
    brand: "OZ RACING",
    category: "performans",
    categoryLabel: "Performans",
    badge: "Hafiflik & Pist Efsanesi",
    marketPowerTitle: "HLT Teknolojili 6 Çift Kollu İkon",
    marketPowerDesc: "Formula 1 tecrübesinden gelen HLT (High Light Technology) akış şekillendirme ile üretilen 6 çift ince kol, fren soğutmasını hızlandırır ve tepki süresini kısaltır.",
    image: "assets/wheels-v2/oz-ultraleggera/1.webp",
    images: ["assets/wheels-v2/oz-ultraleggera/1.webp", "assets/wheels-v2/oz-ultraleggera/2.webp"],
    price: 42500,
    priceFormatted: "₺42.500",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.9,
    description: "Formula 1 ve WRC şampiyonluklarının birikimiyle tasarlanmış HLT teknolojili ultra hafif İtalyan performans jantı.",
    features: [
      "HLT Akış Şekillendirme (High Light Tech)",
      "6 Çift İnce Yarış Kolu",
      "Üstün Fren Isı Tahliyesi",
      "TÜV Güvenlik Sertifikalı"
    ],
    specs: {
      diameter: "17\" - 18\"",
      width: "7.5J - 8.5J",
      pcd: "5x112 / 5x100 / 4x100",
      et: "ET35 - ET48",
      material: "HLT Özel Hafif Alaşım",
      weight: "8.4 kg (18\")",
      finish: "Matt Black / Race Gold / Grigio Corsa",
      origin: "İtalya",
      compatibility: ["VW Golf 7", "VW Polo", "Audi A3", "Renault Clio 5", "Ford Focus"]
    }
  },
  {
    id: "oz-superturismo-gt",
    
    url: "/urun/oz-racing/superturismo-gt/",
    name: "Superturismo GT",
    brand: "OZ RACING",
    category: "performans",
    categoryLabel: "Performans",
    badge: "Rally & Motorsport Tarzı",
    marketPowerTitle: "WRC Ralli Parkuru Mirası",
    marketPowerDesc: "Dünya Ralli Şampiyonası'ndan (WRC) ilham alan çok kollu yapısı ve ikonik merkez logosuyla bozuk zeminlerde yüksek darbe direnci ve sportif duruş sunar.",
    image: "assets/wheels-v2/oz-superturismo-gt/1.webp",
    images: ["assets/wheels-v2/oz-superturismo-gt/1.webp", "assets/wheels-v2/oz-superturismo-gt/2.webp"],
    price: 38900,
    priceFormatted: "₺38.900",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.8,
    description: "WRC ralli parkurlarının ikonik çok kollu jantı. Karbon fiber görünümlü merkez kapağı ve yüksek yapısal direnciyle tanınır.",
    features: [
      "Çok Kollu Ralli Mühendisliği",
      "Karbon Fiber Merkez Kapağı",
      "Yüksek Darbe ve Çukur Direnci",
      "İtalyan Tasarım & Üretim"
    ],
    specs: {
      diameter: "16\" - 18\"",
      width: "7.0J - 8.5J",
      pcd: "5x112 / 4x100 / 5x114.3",
      et: "ET35 - ET48",
      material: "Alüminyum Alaşım",
      weight: "9.8 kg (18\")",
      finish: "Grigio Corsa / Matt Black Red Lettering",
      origin: "İtalya",
      compatibility: ["Renault Megane 4", "Renault Clio 4", "Seat Leon", "VW Golf 8", "Cupra Formentor"]
    }
  },
  {
    id: "oz-superturismo-lm",
    
    url: "/urun/oz-racing/superturismo-lm/",
    name: "Superturismo LM",
    brand: "OZ RACING",
    category: "performans",
    categoryLabel: "Performans",
    badge: "Rally & Motorsport Tarzı",
    marketPowerTitle: "Le Mans Dayanıklılık Mühendisliği",
    marketPowerDesc: "24 Saat Le Mans yarışlarından türetilen göbek oyuntuları sayesinde GT serisine göre daha agresif bir merkez derinliği ve optimize edilmiş ağırlık dağılımı sunar.",
    image: "assets/wheels-v2/oz-superturismo-lm/1.webp",
    images: ["assets/wheels-v2/oz-superturismo-lm/1.webp", "assets/wheels-v2/oz-superturismo-lm/2.webp"],
    price: 44000,
    priceFormatted: "₺44.000",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.9,
    description: "Dayanıklılık yarışlarından gelen derin merkez kapağı ve hafifletilmiş HLT gövdesiyle GT serisinin daha agresif evrimi.",
    features: [
      "Derin Konkav Yarış Merkezi",
      "Optimize Edilmiş Kol Kesitleri",
      "Pist & Günlük Kullanım Dengesi",
      "Özel OZ Racing Yazı Detayı"
    ],
    specs: {
      diameter: "16\" - 18\"",
      width: "7.5J - 8.5J",
      pcd: "5x112 / 4x100 / 5x114.3",
      et: "ET35 - ET48",
      material: "Düşük Basınç Döküm + Isıl İşlem",
      weight: "9.3 kg (18\")",
      finish: "Matt Graphite / Matt Race Silver",
      origin: "İtalya",
      compatibility: ["Renault Megane 4", "Renault Clio 4", "Seat Leon", "VW Golf 8", "Cupra Formentor"]
    }
  },

  // --- ENKEI ---
  {
    id: "enkei-rpf1",
    
    url: "/urun/enkei/rpf1/",
    name: "Racing Series RPF1",
    brand: "ENKEI",
    category: "performans",
    categoryLabel: "Performans",
    badge: "JDM Pazar Lideri",
    marketPowerTitle: "F1 Kökenli MAT Teknolojili Hafiflik",
    marketPowerDesc: "Enkei'nin patentli MAT (Most Advanced Technology) dövme-haddeleme süreciyle üretilen ikonik çift kol yapısı, stresi eşit dağıtarak pist ve sokakta üstün çeviklik sağlar.",
    image: "assets/wheels-v2/enkei-rpf1/1.webp",
    images: ["assets/wheels-v2/enkei-rpf1/1.webp", "assets/wheels-v2/enkei-rpf1/2.webp"],
    price: 34200,
    priceFormatted: "₺34.200",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.9,
    description: "F1 teknolojisiyle geliştirilen, dünyanın en hafif ve en çok tercih edilen ikonik Japon yarış jantı.",
    features: [
      "MAT Dövme Teknolojisi",
      "Minimum Yaylanmayan Kütle",
      "Çift Kollu Eşit Yük Dağılımı",
      "Super GT ve Pist Onaylı"
    ],
    specs: {
      diameter: "16\" - 18\"",
      width: "7.5J - 9.5J",
      pcd: "5x114.3",
      et: "ET35 - ET45",
      material: "MAT Alaşım Dövme",
      weight: "7.8 kg (18\")",
      finish: "F1 Silver / Matte Black / Gold",
      origin: "Japonya",
      compatibility: ["Honda Civic (FD6, FC5, FE1)", "Toyota Corolla (E170, E210)"]
    }
  },
  {
    id: "enkei-ts10",
    
    url: "/urun/enkei/ts-10/",
    name: "Tuning Series TS-10",
    brand: "ENKEI",
    category: "performans",
    categoryLabel: "Performans",
    badge: "Modern Japon / Crossover",
    marketPowerTitle: "10 Kollu Temiz Tuning Mimarisi",
    marketPowerDesc: "Spec-E darbe testlerinden geçen MAT gövdesi ve jant kenarına kadar uzanan 10 ince koluyla modern spor sedan ve crossover'larda büyük ve hafif bir görünüm yaratır.",
    image: "assets/wheels-v2/enkei-ts10/1.webp",
    images: ["assets/wheels-v2/enkei-ts10/1.webp", "assets/wheels-v2/enkei-ts10/2.webp"],
    price: 36800,
    priceFormatted: "₺36.800",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.8,
    description: "10 ince ve temiz kol yapısıyla jant kenarına kadar uzanan, konkav profilli hafif MAT teknolojili performans jantı.",
    features: [
      "MAT (Most Advanced Tech) Üretim",
      "10 Kollu Temiz Yarış Tasarımı",
      "Spec-E Dayanıklılık Testinden Geçmiş",
      "Modern Crossover & Sedan Uyumu"
    ],
    specs: {
      diameter: "17\" - 18\"",
      width: "8.0J - 9.0J",
      pcd: "5x114.3",
      et: "ET35 - ET45",
      material: "MAT Flow-Formed Alaşım",
      weight: "8.7 kg (18\")",
      finish: "Storm Gray / Gloss Black / Copper",
      origin: "Japonya",
      compatibility: ["Toyota Corolla (E210)", "Toyota C-HR", "Honda Civic (FC5)", "Chery Omoda 5"]
    }
  },

  // --- VOSSEN ---
  {
    id: "vossen-hf5",
    
    url: "/urun/vossen/hf-5/",
    name: "Hybrid Forged HF-5",
    brand: "VOSSEN",
    category: "premium",
    categoryLabel: "Premium",
    badge: "Modern Concave Lideri",
    marketPowerTitle: "Dövme S21-01 Tasarımlı Hybrid Forged",
    marketPowerDesc: "Vossen'in tam dövme S21-01 modelinden türetilen cep frezeli Y-kolları ve akış şekillendirmeli monoblok gövdesiyle derin konkav profil ve yüksek rijitlik sunar.",
    image: "assets/wheels-v2/vossen-hf5/1.webp",
    images: ["assets/wheels-v2/vossen-hf5/1.webp", "assets/wheels-v2/vossen-hf5/2.webp"],
    price: 73500,
    priceFormatted: "₺73.500",
    stockStatus: "instock",
    stockCount: 8,
    rating: 5.0,
    description: "Vossen'in en popüler Y-kol tasarımının hafifletilmiş ve derin konkav profilli Hybrid Forged yorumu.",
    features: [
      "5 Çift Y-Kollu İkonik Stil",
      "Ağırlık Azaltıcı Kol Cep Detayları",
      "Geniş Fren Kaliper Açıklığı",
      "Vossen 5 Yıl Yapısal Garanti"
    ],
    specs: {
      diameter: "18\" - 20\"",
      width: "8.5J - 11.0J",
      pcd: "5x112 / 5x120 / 5x114.3",
      et: "ET20 - ET45",
      material: "Hybrid Forged Alüminyum",
      weight: "10.1 kg (20\")",
      finish: "Satin Black / Gloss Black / Anthracite",
      origin: "ABD",
      compatibility: ["BMW (F30, G20, G30)", "VW Passat/Tiguan", "Audi A4/A5/A6", "Tesla Model Y", "Togg T10F"]
    }
  },
  {
    id: "vossen-hf2",
    
    url: "/urun/vossen/hf-2/",
    name: "Hybrid Forged HF-2",
    brand: "VOSSEN",
    category: "premium",
    categoryLabel: "Premium",
    badge: "SUV & Sedan Joker Model",
    marketPowerTitle: "S17-01 Mirası Teknik Mesh Profil",
    marketPowerDesc: "Tam dövme S17-01 çizgilerini taşıyan Hybrid Forged HF-2, kademeli (staggered) ön/arka genişlik seçenekleriyle ağır sedan ve SUV hatlarını güçlü biçimde doldurur.",
    image: "assets/wheels-v2/vossen-hf2/1.webp",
    images: ["assets/wheels-v2/vossen-hf2/1.webp", "assets/wheels-v2/vossen-hf2/2.webp"],
    price: 69500,
    priceFormatted: "₺69.500",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.9,
    description: "Vossen'in dövme M2 tasarımından türetilen, cep frezeli kolları ve derin konkav yapısıyla öne çıkan Hybrid Forged modeli.",
    features: [
      "Hybrid Forged Akış Şekillendirme",
      "Frezelenmiş Kol Kenarları",
      "Derin Konkav Arka Fitment",
      "Ağır SUV & Sedan Yük Uyumu"
    ],
    specs: {
      diameter: "18\" - 20\"",
      width: "8.5J - 10.5J",
      pcd: "5x112 / 5x114.3",
      et: "ET25 - ET45",
      material: "Hybrid Forged Alüminyum",
      weight: "10.6 kg (20\")",
      finish: "Brushed Gloss Black / Tinted Matte Gunmetal",
      origin: "ABD",
      compatibility: ["Mercedes C/E Serisi", "Togg T10X", "Chery Tiggo 7/8 Pro", "Chery Omoda 5"]
    }
  },
  {
    id: "vossen-hf3",
    
    url: "/urun/vossen/hf-3/",
    name: "Hybrid Forged HF-3",
    brand: "VOSSEN",
    category: "premium",
    categoryLabel: "Premium",
    badge: "SUV & Sedan Joker Model",
    marketPowerTitle: "M-X2 Türevli Çok Katmanlı Tasarım",
    marketPowerDesc: "Dövme M-X2 modelinden ilham alan derin oyuntulu ve çift katmanlı kol geometrisiyle her açıdan üç boyutlu derinlik ve yüksek taşıma kapasitesi sağlar.",
    image: "assets/wheels-v2/vossen-hf3/1.webp",
    images: ["assets/wheels-v2/vossen-hf3/1.webp", "assets/wheels-v2/vossen-hf3/2.webp"],
    price: 71000,
    priceFormatted: "₺71.000",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.9,
    description: "Çift katmanlı kol geometrisi ve derin merkez oyuntusuyla SUV ve sedan araçların hatlarını çok iyi doldurur.",
    features: [
      "Çok Katmanlı Y-Kol Geometri",
      "Yüksek Yük Taşıma Kapasitesi",
      "Özel CNC İşlemeli Merkez",
      "Staggered (Ön/Arka Farklı) Fitment"
    ],
    specs: {
      diameter: "18\" - 20\"",
      width: "8.5J - 10.5J",
      pcd: "5x112 / 5x114.3",
      et: "ET25 - ET45",
      material: "Hybrid Forged Alüminyum",
      weight: "10.4 kg (20\")",
      finish: "Double Tinted Gloss Black / Anthracite",
      origin: "ABD",
      compatibility: ["Mercedes C/E Serisi", "Togg T10X", "Chery Tiggo 7/8 Pro", "Chery Omoda 5"]
    }
  },

  // --- ROTIFORM ---
  {
    id: "rotiform-rse",
    
    url: "/urun/rotiform/rse/",
    name: "RSE Cast Monoblock",
    brand: "ROTIFORM",
    category: "konfor",
    categoryLabel: "Konfor",
    badge: "VAG Grubu Stance Kültür",
    marketPowerTitle: "Kaliforniya Euro-Stance Kafes Tasarımı",
    marketPowerDesc: "Çoklu kafes (multi-mesh) yüzeyi ve ikonik altıgen merkez kapağıyla Avrupa tuning ve stance projelerinde agresif fitment ve yüksek görsel etki için tasarlanmıştır.",
    image: "assets/wheels-v2/rotiform-rse/1.webp",
    images: ["assets/wheels-v2/rotiform-rse/1.webp", "assets/wheels-v2/rotiform-rse/2.webp"],
    price: 39500,
    priceFormatted: "₺39.500",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.8,
    description: "Çok kollu Euro-stance karakteri ve ikonik altıgen merkez kapağıyla VW ve Audi projelerinin bir numaralı tercihidir.",
    features: [
      "İkonik Altıgen Merkez Kapak",
      "Air Süspansiyon & Stance Proje Uyumu",
      "Yüksek Şehir İçi Dayanıklılık",
      "Kaliforniya Tasarım Dili"
    ],
    specs: {
      diameter: "18\" - 19\"",
      width: "8.5J - 10.0J",
      pcd: "5x112",
      et: "ET35 - ET45",
      material: "Monoblock Düşük Basınç Döküm",
      weight: "11.0 kg (19\")",
      finish: "Gloss Silver / Matte Anthracite",
      origin: "ABD",
      compatibility: ["VW Golf 7", "VW Passat B8", "Audi A3 (8V/8Y)", "Audi A4/A5"]
    }
  },

  // --- ARCEO ---
  {
    id: "arceo-roma",
    
    url: "/urun/arceo/roma/",
    name: "Roma",
    brand: "ARCEO",
    category: "performans",
    categoryLabel: "Performans",
    badge: "En Yüksek Sirkülasyon (F/P)",
    marketPowerTitle: "AlSi11 Alaşım & 860 kg Yük Kapasitesi",
    marketPowerDesc: "FEA mühendislik simülasyonları ve ısıl işlem görmüş AlSi11 alaşımla üretilen Roma; ~9.7 kg başlangıç ağırlığı ve 860 kg'a varan yük kapasitesiyle SUV ve sedanlara uyumludur.",
    image: "assets/wheels-v2/arceo-roma/1.webp",
    images: ["assets/wheels-v2/arceo-roma/1.webp", "assets/wheels-v2/arceo-roma/2.webp"],
    price: 28900,
    priceFormatted: "₺28.900",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.9,
    description: "Flow Forming teknolojisi sayesinde hem hafif hem sağlam olan, Türkiye pazarında en yüksek sirkülasyona sahip F/P lideri.",
    features: [
      "Flow Forming Hafif & Sağlam Gövde",
      "Yüksek Talep Gören F/P Dengesi",
      "Dört Mevsim Dayanıklı Kaplama",
      "Orijinal Bijon & Göbek Uyumu"
    ],
    specs: {
      diameter: "18\" - 20\"",
      width: "8.0J - 9.5J",
      pcd: "5x112 / 5x120 / 5x114.3",
      et: "ET30 - ET45",
      material: "Flow-Formed Hafif Alaşım",
      weight: "9.8 kg (19\")",
      finish: "Gunmetal Machined / Gloss Black",
      origin: "Türkiye / Avrupa Standartları",
      compatibility: ["BMW (F30, G20, F10, G30)", "Togg (T10X, T10F)", "Chery (Tiggo 7/8 Pro)", "VW Tiguan"]
    }
  },
  {
    id: "arceo-valencia",
    
    url: "/urun/arceo/valencia/",
    name: "Valencia",
    brand: "ARCEO",
    category: "konfor",
    categoryLabel: "Konfor",
    badge: "Kitle Pazarı Yıldızı",
    marketPowerTitle: "870 kg Yük Dayanımlı Exclusive Seri",
    marketPowerDesc: "Düşük basınçlı alüminyum döküm ve ısıl işlemle TSE/TÜV standartlarında üretilen Valencia, 870 kg'a ulaşan yüksek taşıma kapasitesi ve TPMS sensör uyumuyla öne çıkar.",
    image: "assets/wheels-v2/arceo-valencia/1.webp",
    images: ["assets/wheels-v2/arceo-valencia/1.webp", "assets/wheels-v2/arceo-valencia/2.webp"],
    price: 26500,
    priceFormatted: "₺26.500",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.8,
    description: "Çok kollu şık tasarımı ve geniş bijon seçenekleriyle kapak janttan alaşım janta geçiş yapanların bir numaralı tercihidir.",
    features: [
      "Geniş Bijon & Araç Grubu Uyumu",
      "Yüksek Fren Soğutma Açıklığı",
      "Şehir İçi Darbelere Karşı Güçlendirilmiş",
      "Uzun Ömürlü Elektrostatik Boya"
    ],
    specs: {
      diameter: "16\" - 18\"",
      width: "7.0J - 8.5J",
      pcd: "5x112 / 5x114.3 / 5x98 / 4x100",
      et: "ET35 - ET45",
      material: "Hafif Alaşım",
      weight: "10.2 kg (17\")",
      finish: "Satin Gunmetal / Gloss Black",
      origin: "Türkiye / Avrupa Standartları",
      compatibility: ["VW Golf 7/8", "VW Passat B8", "Renault Megane 4", "Renault Clio 4/5", "Fiat Egea", "Seat Leon"]
    }
  },
  {
    id: "arceo-monaco",
    
    url: "/urun/arceo/monaco/",
    name: "Monaco",
    brand: "ARCEO",
    category: "premium",
    categoryLabel: "Premium",
    badge: "Mercedes & SUV Odaklı",
    marketPowerTitle: "~9.0 kg Hafiflik & Akdeniz Dinamizmi",
    marketPowerDesc: "Yaklaşık 9.0 kg'dan başlayan hafif gövdesi ve 810 kg yük kapasitesiyle estetik çok kollu tasarımı günlük kullanımda yüksek dayanıklılıkla birleştirir.",
    image: "assets/wheels-v2/arceo-monaco/1.webp",
    images: ["assets/wheels-v2/arceo-monaco/1.webp", "assets/wheels-v2/arceo-monaco/2.webp"],
    price: 32500,
    priceFormatted: "₺32.500",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.8,
    description: "Çok kollu şık tasarımıyla Mercedes sedanlar ve yeni nesil SUV modellerinde en hızlı devir hızına sahip Arceo serisidir.",
    features: [
      "Derin Konkav Profil",
      "Mercedes & SUV Odaklı Ofset",
      "Korozyona Dayanıklı Vernik",
      "TÜV & TSE Standartlı Üretim"
    ],
    specs: {
      diameter: "18\" - 19\"",
      width: "8.0J - 9.5J",
      pcd: "5x112 / 5x114.3",
      et: "ET30 - ET45",
      material: "Özel Alaşım",
      weight: "10.6 kg (19\")",
      finish: "Matte Bronze / Satin Black / Silver",
      origin: "Türkiye / Avrupa Standartları",
      compatibility: ["Mercedes C Serisi (W204, W205, W206)", "Mercedes E Serisi", "Mercedes CLA", "Chery Omoda 5"]
    }
  },
  {
    id: "arceo-marsillie",
    
    url: "/urun/arceo/marseille/",
    name: "Marseille",
    brand: "ARCEO",
    category: "konfor",
    categoryLabel: "Konfor",
    badge: "Ekonomik & Ticari Uyum",
    marketPowerTitle: "Zarif Çok Kollu & TPMS Uyumlu Yapı",
    marketPowerDesc: "~9.2 kg başlangıç ağırlığı, 750 kg yük kapasitesi ve X-ray kontrollü ısıl işlemli alüminyum gövdesiyle şehir içi ve ticari kullanımlarda uzun ömürlü performans sunar.",
    image: "assets/wheels-v2/arceo-marsillie/1.webp",
    images: ["assets/wheels-v2/arceo-marsillie/1.webp", "assets/wheels-v2/arceo-marsillie/2.webp"],
    price: 24900,
    priceFormatted: "₺24.900",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.7,
    description: "Günlük kullanım ve hafif ticari araçların yüksek yük ve dayanıklılık beklentilerine göre tasarlanmış ekonomik alaşım jant.",
    features: [
      "Hafif Ticari & Binek Yük Dayanımı",
      "Elmas Kesim Parlak Yüzey",
      "Yüksek Darbe Direnci",
      "Fiyat/Performans Odaklı Stil"
    ],
    specs: {
      diameter: "16\" - 17\"",
      width: "6.5J - 7.5J",
      pcd: "5x98 / 5x112",
      et: "ET35 - ET45",
      material: "Hafif Alaşım",
      weight: "10.1 kg (17\")",
      finish: "Machined Black / Hyper Silver",
      origin: "Türkiye / Avrupa Standartları",
      compatibility: ["Fiat Egea", "Fiat Doblo", "VW Caddy"]
    }
  },

  // --- CMS ---
  {
    id: "cms-c22",
    
    url: "/urun/cms/c22/",
    name: "C22 Diamond",
    brand: "CMS",
    category: "konfor",
    categoryLabel: "Konfor",
    badge: "Yerli & OEM Güvencesi",
    marketPowerTitle: "Avrupa OEM Standartlarında Yerli Üretim",
    marketPowerDesc: "Dünya otomotiv devlerinin OEM tedarikçisi CMS tarafından Türkiye'de X-ray ve ECE-R124/TÜV testleriyle üretilir; dört mevsim korozyon direnci ve fabrika kalitesi sunar.",
    image: "assets/wheels-v2/cms-c22/1.webp",
    images: ["assets/wheels-v2/cms-c22/1.webp", "assets/wheels-v2/cms-c22/2.webp"],
    price: 24500,
    priceFormatted: "₺24.500",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.7,
    description: "Avrupa'nın en büyük OEM tedarikçilerinden CMS güvencesiyle, fabrika çıkış kalitesinde konforlu ve dayanıklı çok kollu jant.",
    features: [
      "OEM Fabrika Standartlarında Üretim",
      "Kışlık & Filo Kullanımına Uygun",
      "Kış Koşullarına Dayanıklı Vernik",
      "Titreşimsiz Yüksek Hız Dengesi"
    ],
    specs: {
      diameter: "16\" - 17\"",
      width: "6.5J - 7.5J",
      pcd: "4x100 / 5x112 / 5x114.3 / 5x98",
      et: "ET38 - ET48",
      material: "Düşük Basınç Döküm Alüminyum",
      weight: "10.4 kg (17\")",
      finish: "Diamond Black / Silver",
      origin: "Türkiye",
      compatibility: ["Renault Clio/Megane", "Fiat Egea/Doblo", "VW Polo/Golf/Passat", "Toyota Corolla"]
    }
  },
  {
    id: "cms-c23",
    
    url: "/urun/cms/c23/",
    name: "C23 Dynamic",
    brand: "CMS",
    category: "konfor",
    categoryLabel: "Konfor",
    badge: "Yerli & OEM Güvencesi",
    marketPowerTitle: "Avrupa OEM Standartlarında Yerli Üretim",
    marketPowerDesc: "Dünya otomotiv devlerinin OEM tedarikçisi CMS tarafından Türkiye'de X-ray ve ECE-R124/TÜV testleriyle üretilir; dört mevsim korozyon direnci ve fabrika kalitesi sunar.",
    image: "assets/wheels-v2/cms-c23/1.webp",
    images: ["assets/wheels-v2/cms-c23/1.webp", "assets/wheels-v2/cms-c23/2.webp"],
    price: 25500,
    priceFormatted: "₺25.500",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.7,
    description: "Aerodinamik kol yapısıyla yakıt verimliliği ve OEM garanti standartlarını birleştiren yerli üretim jant.",
    features: [
      "Aerodinamik Düşük Sürtünme Tasarımı",
      "Filo & Kışlık Takım Uyumu",
      "X-Ray Kalite Kontrolünden Geçmiş",
      "Yüksek Yük Dayanımı"
    ],
    specs: {
      diameter: "16\" - 17\"",
      width: "6.5J - 7.5J",
      pcd: "4x100 / 5x112 / 5x114.3 / 5x98",
      et: "ET35 - ET48",
      material: "OEM Sınıfı Alüminyum Alaşım",
      weight: "10.2 kg (17\")",
      finish: "Gloss Black Machined / Titan",
      origin: "Türkiye",
      compatibility: ["Renault Clio/Megane", "Fiat Egea/Doblo", "VW Polo/Golf/Passat", "Toyota Corolla"]
    }
  },
  {
    id: "cms-c25",
    
    url: "/urun/cms/c25/",
    name: "C25 Sport",
    brand: "CMS",
    category: "konfor",
    categoryLabel: "Konfor",
    badge: "Yerli & OEM Güvencesi",
    marketPowerTitle: "Avrupa OEM Standartlarında Yerli Üretim",
    marketPowerDesc: "Dünya otomotiv devlerinin OEM tedarikçisi CMS tarafından Türkiye'de X-ray ve ECE-R124/TÜV testleriyle üretilir; dört mevsim korozyon direnci ve fabrika kalitesi sunar.",
    image: "assets/wheels-v2/cms-c25/1.webp",
    images: ["assets/wheels-v2/cms-c25/1.webp", "assets/wheels-v2/cms-c25/2.webp"],
    price: 26200,
    priceFormatted: "₺26.200",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.8,
    description: "5 çift kollu sportif formuyla kompakt hatchback ve sedan araçlara dinamik karakter kazandıran yerli CMS modeli.",
    features: [
      "5 Çift Kollu Sportif Çizgi",
      "Kolay Temizlenen Geniş Boşluklar",
      "ECE-R124 & TÜV Onaylı",
      "Run-Flat Lastik Uyumlu"
    ],
    specs: {
      diameter: "16\" - 17\"",
      width: "6.5J - 7.5J",
      pcd: "4x100 / 5x112 / 5x114.3 / 5x98",
      et: "ET38 - ET47",
      material: "Düşük Basınç Döküm Alüminyum",
      weight: "10.1 kg (17\")",
      finish: "Diamond Gloss Black / Metallic Silver",
      origin: "Türkiye",
      compatibility: ["Renault Clio/Megane", "Fiat Egea/Doblo", "VW Polo/Golf/Passat", "Toyota Corolla"]
    }
  },
  {
    id: "cms-c27",
    
    url: "/urun/cms/c27/",
    name: "C27 SUV & Sedan",
    brand: "CMS",
    category: "konfor",
    categoryLabel: "Konfor",
    badge: "Yerli & OEM Güvencesi",
    marketPowerTitle: "Avrupa OEM Standartlarında Yerli Üretim",
    marketPowerDesc: "Dünya otomotiv devlerinin OEM tedarikçisi CMS tarafından Türkiye'de X-ray ve ECE-R124/TÜV testleriyle üretilir; dört mevsim korozyon direnci ve fabrika kalitesi sunar.",
    image: "assets/wheels-v2/cms-c27/1.webp",
    images: ["assets/wheels-v2/cms-c27/1.webp", "assets/wheels-v2/cms-c27/2.webp"],
    price: 27900,
    priceFormatted: "₺27.900",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.8,
    description: "Filo araçları, kışlık takım arayanlar ve OEM kalitesinden ödün vermek istemeyen sürücüler için geliştirilmiş model.",
    features: [
      "Yüksek Aks Yükü Kapasitesi",
      "Güçlendirilmiş İç Çember",
      "Uzun Yol Konforu & Sessizlik",
      "OEM Sensör Hazır Yuva"
    ],
    specs: {
      diameter: "16\" - 17\"",
      width: "6.5J - 7.5J",
      pcd: "4x100 / 5x112 / 5x114.3 / 5x98",
      et: "ET35 - ET45",
      material: "Güçlendirilmiş Alüminyum Alaşım",
      weight: "10.5 kg (17\")",
      finish: "Diamond Black / Anthracite",
      origin: "Türkiye",
      compatibility: ["Renault Clio/Megane", "Fiat Egea/Doblo", "VW Polo/Golf/Passat", "Toyota Corolla"]
    }
  },
  {
    id: "cms-c32",
    
    url: "/urun/cms/c32/",
    name: "C32 Aero",
    brand: "CMS",
    category: "konfor",
    categoryLabel: "Konfor",
    badge: "Togg & SUV Özel Üretim",
    marketPowerTitle: "Ağır SUV & Elektrikli Araç Yük Mühendisliği",
    marketPowerDesc: "Yüksek aks yüküne sahip elektrikli araçlar ve SUV'lar için güçlendirilmiş 19 inç aerodinamik yapısıyla Togg T10X/T10F ve modern crossover'larda üstün denge sağlar.",
    image: "assets/wheels-v2/cms-c32/1.webp",
    images: ["assets/wheels-v2/cms-c32/1.webp", "assets/wheels-v2/cms-c32/2.webp"],
    price: 28500,
    priceFormatted: "₺28.500",
    stockStatus: "instock",
    stockCount: 8,
    rating: 4.8,
    description: "Yüksek taşıma kapasitesi ve yerli üretim avantajıyla Togg T10X, T10F ve Chery SUV modellerinde en çok tercih edilen 19 inç jant.",
    features: [
      "Togg & Ağır SUV Yüksek Taşıma Kapasitesi",
      "Düşük Rüzgar Direnci",
      "Kış Tuzuna Karşı Üstün Koruma",
      "TÜV Onaylı Güvenlik"
    ],
    specs: {
      diameter: "19\"",
      width: "8.0J - 8.5J",
      pcd: "5x114.3",
      et: "ET38 - ET45",
      material: "OEM Kalite Alüminyum",
      weight: "11.1 kg (19\")",
      finish: "Gloss Black Diamond / Matte Grey",
      origin: "Türkiye",
      compatibility: ["Togg T10X", "Togg T10F", "Chery Tiggo 7/8 Pro"]
    }
  }
];

// Admin paneli tarafından localStorage üzerinden güncellenen ürünleri yükle
const JANTEEZ_STORAGE_KEY = 'janteez_products_v1';
let WHEEL_PRODUCTS = (() => {
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(JANTEEZ_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    }
  } catch (e) {}
  return DEFAULT_WHEEL_PRODUCTS.map(p => ({ ...p }));
})();
