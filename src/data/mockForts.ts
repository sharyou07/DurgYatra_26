import { Fort } from '../types';

export const mockForts: Fort[] = [
  {
    id: 'fort-rajgad',
    name: 'Rajgad Fort',
    marathiName: 'राजगड किल्ला — दुर्गराज',
    district: 'Pune',
    state: 'Maharashtra',
    coordinates: { lat: 18.2475, lng: 73.6815 },
    altitudeM: 1376,
    difficulty: 'Moderate',
    distanceKm: 7.8,
    estimatedTime: '3h 45m',
    coverImage: 'https://images.unsplash.com/photo-1626014903708-309489569766?w=1200&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1626014903708-309489569766?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80'
    ],
    rating: 4.9,
    reviewCount: 342,
    baseVillage: 'Gunjavane (Swargate ST Bus 06:15 AM, 08:30 AM) / Pali (Paved)',
    isPopular: true,
    history: 'Rajgad served as the sovereign royal capital of the Maratha Empire under Chhatrapati Shivaji Maharaj for over 26 consecutive years before administration transferred to Raigad in 1672. Its strategic layout comprises three massive natural arms (Padmavati, Sanjivani, and Suvela Machis) crowned by the impregnable Balekilla citadel at 1,376 m.',
    description: 'Featuring a fortified perimeter exceeding 40 km, Rajgad stands as an architectural masterwork of Sahyadri hill fortification. The dramatic Sanjivani Machi features double-line defensive ramparts with stepped bastions descending along the sheer ridge.',
    bestSeason: 'July to February (Peak monsoon mist in July-Sept; clear winter panoramic visibility in Oct-Feb)',
    tips: [
      'Carry minimum 2.5 L water per person; fresh potable water is available year-round at Padmavati temple cistern.',
      'Gunjavane route features a Grade II rock traverse with steel support cables before Chor Darwaza.',
      'Pali route is stone-stepped, suitable for family ascents and night trekking.',
      'Local homestays in Gunjavane village provide authentic Pithla Bhakri and parking (₹30 two-wheeler / ₹60 four-wheeler).'
    ],
    safetyInfo: [
      'Chor Darwaza rock patch becomes slippery during heavy monsoon showers; maintain three points of contact.',
      'Do not approach the unfenced outermost tip of Suvela Machi in gale-force winds or dense fog.',
      'Balekilla steep stone ladder section requires cautious foot placement.'
    ],
    routeIds: ['route-rajgad-gunjavane', 'route-rajgad-pali', 'route-rajgad-suvela'],
    popularFeatures: ['Padmavati Temple', 'Balekilla Citadel', 'Sanjivani Machi Double Bastions', 'Nedhe (Natural Rock Hole)', 'Chor Darwaza', 'Ganga Sagar Cistern']
  },
  {
    id: 'fort-harishchandragad',
    name: 'Harishchandragad',
    marathiName: 'हरिश्चंद्रगड — कोकण कडा व तारामती',
    district: 'Ahmednagar',
    state: 'Maharashtra',
    coordinates: { lat: 19.3890, lng: 73.7660 },
    altitudeM: 1424,
    difficulty: 'Moderate',
    distanceKm: 8.9,
    estimatedTime: '4h 30m',
    coverImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80'
    ],
    rating: 4.95,
    reviewCount: 428,
    baseVillage: 'Khireshwar (via Tolar Khind) / Pachnai (Direct 3.2 km ascent)',
    isPopular: true,
    history: 'An ancient hill citadel dating back to the 6th-century Kalachuri dynasty, later mentioned in the Matsyapurana and Skandapurana. Celebrated for the monumental 1,800-foot concave vertical drop cliff of Konkan Kada, ancient rock-carved caves, and the Kedareshwar monolithic cave temple featuring four monolithic pillars representing the four Hindu Yugas.',
    description: 'The pinnacle trekking sanctuary in the Malshej Ghat sector of the Western Ghats. Highlights include the dramatic Konkan Kada overhang where vertical updrafts create reverse waterfalls and circular rainbow optical phenomena (Brocken Spectre).',
    bestSeason: 'August to March (August for reverse waterfall mist; October-February for clear horizon sunsets)',
    tips: [
      'Pachnai route is the shortest (3.2 km, ~1h 45m), ideal for beginners and winter campers.',
      'Khireshwar route via Tolar Khind offers a classic 8.9 km mountain trail passing through lush deciduous forest and rock patches.',
      'Camp in cave systems or hire local village tents near Harishchandreshwar temple complex.',
      'Taramati Peak (1,429 m) provides 360° dawn panoramas of Alang-Madan-Kulang and Ajoba peak.'
    ],
    safetyInfo: [
      'Konkan Kada is entirely unfenced with a 1,800-ft sheer drop; maintain minimum 5-meter safety buffer from edge in gusty winds.',
      'Tolar Khind rock patch is exposed; use installed iron railings and avoid hiking down in pitch darkness.',
      'Do not attempt wading in deep water zones inside Kedareshwar cave.'
    ],
    routeIds: ['route-hgad-khireshwar', 'route-hgad-pachnai', 'route-hgad-nalichi-vat'],
    popularFeatures: ['Konkan Kada Overhang', 'Kedareshwar Cave Temple', 'Taramati Peak (1429m)', 'Harishchandreshwar 11th-Century Temple', 'Pushkarni Water Tank']
  },
  {
    id: 'fort-sinhagad',
    name: 'Sinhagad Fort',
    marathiName: 'सिंहगड किल्ला — कोंढाणा',
    district: 'Pune',
    state: 'Maharashtra',
    coordinates: { lat: 18.3630, lng: 73.7580 },
    altitudeM: 1312,
    difficulty: 'Moderate',
    distanceKm: 4.2,
    estimatedTime: '1h 55m',
    coverImage: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=1200&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=1200&auto=format&fit=crop&q=80'
    ],
    rating: 4.7,
    reviewCount: 512,
    baseVillage: 'Donje (PMPML Bus Route 50 from Shaniwar Wada / Swargate) / Kalyan Village',
    isPopular: true,
    history: 'Originally documented as Kondhana, immortalized by the legendary 1670 night assault led by Subedar Tanaji Malusare, who scaled the impregnable Donagiri cliff face under cover of darkness. Following victory at the cost of Tanaji’s life, Shivaji Maharaj uttered the historic tribute: "Gad Aala Pan Sinha Gela" (The fort is won, but the lion is lost).',
    description: 'The iconic heritage trek overlooking the Pune urban valley and the serene backwaters of Khadakwasla Dam. The mountain path ascends through dry deciduous forest and stone-paved gateways, leading to rustic local food huts serving hot Matka Dahi and Pitla Bhakri.',
    bestSeason: 'Year-round (Monsoon for lush greenery; early mornings 05:30 AM in summer/winter)',
    tips: [
      'Start dawn hike from Donje base by 05:30 AM to witness sunrise cloud beds over Khadakwasla reservoir.',
      'Direct foot trail from Donje base has 450 m elevation gain over 4.2 km.',
      'Taste traditional wood-fired Pitla Bhakri, Thecha, and Matka Dahi at Tanaji Katta on top.'
    ],
    safetyInfo: [
      'Scree on steep direct bypass trails can cause slipping during descents; stick to main marked path.',
      'Beware of sudden wind gusts along the Wind Point ridge.'
    ],
    routeIds: ['route-sinhagad-kalyan'],
    popularFeatures: ['Tanaji Malusare Memorial', 'Kalyan Darwaza', 'Pune Darwaza', 'Devtaake Fresh Spring Cistern', 'Wind Point / Tanaji Kada']
  },
  {
    id: 'fort-lohagad',
    name: 'Lohagad Fort',
    marathiName: 'लोहगड किल्ला — लोहदुर्ग',
    district: 'Pune',
    state: 'Maharashtra',
    coordinates: { lat: 18.6940, lng: 73.4720 },
    altitudeM: 1033,
    difficulty: 'Easy',
    distanceKm: 3.5,
    estimatedTime: '1h 30m',
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80'
    ],
    rating: 4.8,
    reviewCount: 390,
    baseVillage: 'Malavali (Pune-Lonavala Local Train Stop) / Lohagadwadi',
    isPopular: true,
    history: 'An ancient hill stronghold with strategic control over the Bhor Ghat trade corridor, controlled consecutively by the Satavahanas, Rashtrakutas, Yadavas, Bahmanis, and the Maratha Empire. Shivaji Maharaj used Lohagad extensively to safeguard royal treasury captured during Surat expeditions.',
    description: 'Renowned for its remarkably intact four consecutive monumental stone gateways (Ganesh, Narayan, Hanuman, and Maha Darwaza) and the spectacular 1.5 km Vinchukata (Scorpion’s Tail) natural defensive basalt spur.',
    bestSeason: 'June to February (Monsoon cloud cover; cool winter breezes)',
    tips: [
      'Accessible via Malavali Railway Station (2.5 km walk to base, passing Bhaja Buddhist Caves).',
      'The 1.5 km walk along Vinchukata ridge provides unbroken 360° views of Pavana reservoir and Visapur Fort.'
    ],
    safetyInfo: [
      'Vinchukata spur narrows down to a few meters with steep vertical drops on both flanks; proceed with care in high wind.'
    ],
    routeIds: ['route-lohagad-steps'],
    popularFeatures: ['Vinchukata Natural Spur', 'Four Imperial Darwazas', 'Laxmi Talav Reservoir', 'Bhaja Rock Caves Base', 'Pavana Valley Vista']
  },
  {
    id: 'fort-torna',
    name: 'Torna Fort (Prachandagad)',
    marathiName: 'तोरणा किल्ला — प्रचंडगड',
    district: 'Pune',
    state: 'Maharashtra',
    coordinates: { lat: 18.2740, lng: 73.6250 },
    altitudeM: 1403,
    difficulty: 'Hard',
    distanceKm: 8.5,
    estimatedTime: '4h 30m',
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&auto=format&fit=crop&q=80'
    ],
    rating: 4.85,
    reviewCount: 295,
    baseVillage: 'Velhe (Direct ST Bus from Swargate, Pune)',
    isPopular: true,
    history: 'The first fort captured by 16-year-old Chhatrapati Shivaji Maharaj in 1646, marking the founding spark of the Hindavi Swarajya. Renamed "Prachandagad" (The Colossal Fort) due to its massive scale and towering elevation of 1,403 m.',
    description: 'A rugged, formidable mountain bastion with sweeping ridge fortifications. The narrow knife-edge paths of Budhla Machi and Zunjar Machi plunge sharply into surrounding valleys, creating an exhilarating trek for experienced mountaineers.',
    bestSeason: 'September to February (Post-monsoon wildflowers and clear winter panoramas)',
    tips: [
      'High endurance climb (+840 m net elevation gain); start from Velhe base by 06:00 AM.',
      'Trekkers can stay overnight inside Mengai Devi Temple on the summit plateau.',
      'Torna-Rajgad range trek is a grueling 14 km ridge traverse requiring 7-8 hours of endurance.'
    ],
    safetyInfo: [
      'Zunjar Machi descent features exposed rock scrambles with safety chains; avoid during rainstorms or high wind gusts.',
      'Dense fog sets in rapidly after 16:00 on high ridges; begin summit descent well before dusk.'
    ],
    routeIds: ['route-torna-velhe'],
    popularFeatures: ['Mengai Devi Temple', 'Budhla Machi Rock Formation', 'Zunjar Machi Ridge', 'Bini Darwaza', 'Kokan Darwaza']
  },
  {
    id: 'fort-raigad',
    name: 'Raigad Fort',
    marathiName: 'दुर्गराज रायगड — स्वराज्याची राजधानी',
    district: 'Raigad',
    state: 'Maharashtra',
    coordinates: { lat: 18.2370, lng: 73.4520 },
    altitudeM: 840,
    difficulty: 'Moderate',
    distanceKm: 6.2,
    estimatedTime: '2h 45m',
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80'
    ],
    rating: 4.98,
    reviewCount: 680,
    baseVillage: 'Pachad (Near Mahad on Mumbai-Goa Highway NH-66)',
    isPopular: true,
    history: 'The sovereign capital of the Maratha Empire, where Chhatrapati Shivaji Maharaj was formally crowned in the historic coronation ceremony (Rajyabhishek) on 6 June 1674. It was engineered under the supervision of Hiroji Indulkar as an impregnable capital citadel.',
    description: 'An expansive tableland fortress isolated by sheer 1,000-ft cliff drops on all sides. Houses the sacred Samadhi of Shivaji Maharaj, the Raj Sabha throne chamber, the Queen Palaces, and the 1,200-ft sheer precipice of Takmak Tok.',
    bestSeason: 'October to March (Clear skies and pleasant walking temperatures)',
    tips: [
      'Ascend via the 1,737 stone steps from Pachad base or opt for the 4-minute ropeway transit.',
      'Allocate minimum 4 hours on the tableland to examine the archaeological structures.',
      'Visit the historic market street (Bajar Peth) featuring elevated 22-shop dual arcades.'
    ],
    safetyInfo: [
      'Takmak Tok perimeter is fenced for safety; do not lean or sit on boundary railings.',
      'Stay hydrated; the high plateau has extensive sun exposure during midday.'
    ],
    routeIds: ['route-raigad-pachad'],
    popularFeatures: ['Raj Sabha (Coronation Throne)', 'Chhatrapati Shivaji Maharaj Samadhi', 'Maha Darwaza', 'Takmak Tok Cliff', 'Jagdishwar Temple', 'Ganga Sagar Talav', 'Bajar Peth Marketplace']
  },
  {
    id: 'fort-visapur',
    name: 'Visapur Fort',
    marathiName: 'विसापूर किल्ला — धबधब्यांची वाट',
    district: 'Pune',
    state: 'Maharashtra',
    coordinates: { lat: 18.7180, lng: 73.4890 },
    altitudeM: 1084,
    difficulty: 'Moderate',
    distanceKm: 4.6,
    estimatedTime: '2h 15m',
    coverImage: 'https://images.unsplash.com/photo-1533240332313-0db49b459ad6?w=1200&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1533240332313-0db49b459ad6?w=1200&auto=format&fit=crop&q=80'
    ],
    rating: 4.75,
    reviewCount: 310,
    baseVillage: 'Bhaja Village / Patan Village (near Malavali)',
    isPopular: false,
    history: 'Constructed between 1713 and 1720 CE by Balaji Vishwanath, the first Peshwa, rising higher than its companion twin Lohagad. Captured by British artillery under Colonel Prother in 1818.',
    description: 'Celebrated across Maharashtra as the premier monsoon waterfall trek, where seasonal mountain streams cascade down the ancient stone stairway, creating a thrilling wet-trail ascent.',
    bestSeason: 'July to September for monsoon water streams; October to February for clear plateau explorations',
    tips: [
      'Wear sturdy trekking shoes with drainage capability and non-slip rubber soles for water step climbing.',
      'Explore the ancient mortar-grinding stone mills and the grand Peshwa palace stone plinth on top.'
    ],
    safetyInfo: [
      'Stone steps are slippery under running water; trek in single file and avoid rushing down streams.'
    ],
    routeIds: ['route-visapur-waterfall'],
    popularFeatures: ['Monsoon Waterfall Staircase Trail', 'Peshwa Palace Ruins', 'Ancient Stone Grinding Wheels', 'Western Bastion Fortifications', 'Bhaja Caves Base']
  },
  {
    id: 'fort-purandar',
    name: 'Purandar Fort',
    marathiName: 'पुरंदर किल्ला — मुरारबाजींचे शौर्यपीठ',
    district: 'Pune',
    state: 'Maharashtra',
    coordinates: { lat: 18.2750, lng: 73.9820 },
    altitudeM: 1387,
    difficulty: 'Moderate',
    distanceKm: 5.8,
    estimatedTime: '2h 45m',
    coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&auto=format&fit=crop&q=80'
    ],
    rating: 4.72,
    reviewCount: 220,
    baseVillage: 'Purandar Base Garrison / Narayanpur (via Saswad)',
    isPopular: false,
    history: 'The birthplace of Chhatrapati Sambhaji Maharaj (14 May 1657) and the battleground of the epic 1665 defense led by Murarbaji Deshpande against the overwhelming Mughal forces of Diler Khan, leading to the Treaty of Purandar.',
    description: 'A dual-fortress complex consisting of Purandar and Vajragad (Rudra Mahal), featuring panoramic vistas of the Purandar valley and historic church and temple ruins atop the saddle.',
    bestSeason: 'August to February (Cool temperatures and rolling fog banks)',
    tips: [
      'Carry government photo ID as entry passes through the Indian Air Force and Army training establishment.',
      'Hike up to the highest point at Kedareshwar Temple (1,387 m) for panoramic views of Torna, Rajgad, and Sinhagad.'
    ],
    safetyInfo: [
      'Adhere strictly to designated tourist trail paths and respect military perimeter boundaries.'
    ],
    routeIds: ['route-purandar-main'],
    popularFeatures: ['Kedareshwar Peak Temple', 'Bini Darwaza', 'Murarbaji Deshpande Bronze Memorial', 'Padmavati Talav', 'Vajragad Twin Fort']
  },
  {
    id: 'fort-shivneri',
    name: 'Shivneri Fort',
    marathiName: 'शिवनेरी किल्ला — छत्रपतींची जन्मभूमी',
    district: 'Pune',
    state: 'Maharashtra',
    coordinates: { lat: 19.1930, lng: 73.8620 },
    altitudeM: 1060,
    difficulty: 'Easy',
    distanceKm: 3.8,
    estimatedTime: '1h 45m',
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80'
    ],
    rating: 4.9,
    reviewCount: 460,
    baseVillage: 'Junnar (Direct ST buses from Pune Shivajinagar / Mumbai Kalyan)',
    isPopular: true,
    history: 'The sacred birthplace of Chhatrapati Shivaji Maharaj on 19 February 1630. Fortified with seven impregnable defensive gates, the hill contains over 60 rock-cut Buddhist caves dating from the 1st century BCE.',
    description: 'A triangular hill citadel featuring the Janmasthan palace, where young Shivaji spent his early childhood under the tutelage of Rajmata Jijau. Features ancient rock-cut springs (Ganga-Jamuna) and the Shivai Devi rock temple.',
    bestSeason: 'Year-round (Especially lively during Shiv Jayanti celebrations in February)',
    tips: [
      'Clean paved stone pathways make this an ideal trek for all generations.',
      'Visit the Ganga-Jamuna perennial rock cisterns; cold water flows consistently year-round.'
    ],
    safetyInfo: [
      'Stone steps are clean and equipped with hand railings; watch for monkeys near the food stalls.'
    ],
    routeIds: ['route-shivneri-seven-gates'],
    popularFeatures: ['Janmasthan Palace (Birth Monument)', 'Seven Historical Gateways', 'Ganga-Jamuna Rock Cisterns', 'Shivai Devi Temple', 'Badami Talav', 'Koli Chauthara']
  }
];
