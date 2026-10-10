import { Route } from '../types';

export const mockRoutes: Route[] = [
  // --- RAJGAD ROUTES ---
  {
    id: 'route-rajgad-gunjavane',
    fortId: 'fort-rajgad',
    name: 'Main Route via Gunjavane (Chor Darwaza)',
    difficulty: 'Moderate',
    distanceKm: 7.8,
    elevationGainM: 620,
    durationHours: '4h 10m',
    startPoint: 'Gunjavane Base Village',
    summitPoint: 'Balekilla (Highest Citadel)',
    description: 'The classic ascent offering thrilling rock patches, scenic ridge traverses, and entry through the historic hidden Chor Darwaza directly onto Padmavati Machi.',
    isMainRoute: true,
    waypoints: [
      { id: 'wp-r1', name: 'Gunjavane Base Village', type: 'BASE', elevationM: 740, coordinates: { lat: 18.2580, lng: 73.6820 }, order: 1 },
      { id: 'wp-r2', name: 'Rock Patch Traverse', type: 'DANGER_ZONE', elevationM: 980, coordinates: { lat: 18.2530, lng: 73.6845 }, order: 2, description: 'Slightly slippery during monsoons; iron railings installed.' },
      { id: 'wp-r3', name: 'Padmavati Temple & Water Tanks', type: 'WATER_SOURCE', elevationM: 1220, coordinates: { lat: 18.2460, lng: 73.6828 }, order: 3, description: 'Sweet potable water available throughout the year.' },
      { id: 'wp-r4', name: 'Sanjivani Machi Viewpoint', type: 'VIEWPOINT', elevationM: 1290, coordinates: { lat: 18.2410, lng: 73.6740 }, order: 4, description: 'Spectacular double-fortified defensive wall stretch.' },
      { id: 'wp-r5', name: 'Balekilla Citadel Summit', type: 'SUMMIT', elevationM: 1376, coordinates: { lat: 18.2475, lng: 73.6815 }, order: 5, description: 'Highest point offering a 360-degree panorama of Sahyadris.' }
    ],
    pathCoordinates: [
      [18.2580, 73.6820],
      [18.2555, 73.6835],
      [18.2530, 73.6845],
      [18.2495, 73.6835],
      [18.2460, 73.6828],
      [18.2440, 73.6800],
      [18.2410, 73.6740],
      [18.2475, 73.6815]
    ]
  },
  {
    id: 'route-rajgad-pali',
    fortId: 'fort-rajgad',
    name: 'Pali Darwaza Royal Gateway Route (Family Route)',
    difficulty: 'Easy',
    distanceKm: 5.4,
    elevationGainM: 380,
    durationHours: '2h 50m',
    startPoint: 'Pali Base Village',
    summitPoint: 'Padmavati Machi',
    description: 'A wide stone-paved stairway route built for royal cavalry. Ideal for beginners, families, and night treks.',
    isMainRoute: false,
    waypoints: [
      { id: 'wp-rp1', name: 'Pali Base Parking', type: 'BASE', elevationM: 820, coordinates: { lat: 18.2610, lng: 73.6640 }, order: 1 },
      { id: 'wp-rp2', name: 'Grand Pali Darwaza', type: 'VIEWPOINT', elevationM: 1180, coordinates: { lat: 18.2505, lng: 73.6730 }, order: 2 },
      { id: 'wp-rp3', name: 'Padmavati Plateau', type: 'SUMMIT', elevationM: 1220, coordinates: { lat: 18.2460, lng: 73.6828 }, order: 3 }
    ],
    pathCoordinates: [
      [18.2610, 73.6640],
      [18.2560, 73.6690],
      [18.2505, 73.6730],
      [18.2460, 73.6828]
    ]
  },
  {
    id: 'route-rajgad-suvela',
    fortId: 'fort-rajgad',
    name: 'Suvela Machi & Nedhe Needle-Eye Ridge',
    difficulty: 'Hard',
    distanceKm: 9.4,
    elevationGainM: 740,
    durationHours: '5h 15m',
    startPoint: 'Gunjavane via Sakhar Path',
    summitPoint: 'Nedhe (Natural Rock Hole)',
    description: 'Technical trail exploring the dramatic knife-edge Suvela bastion and the iconic natural wind hole (Nedhe).',
    isMainRoute: false,
    waypoints: [
      { id: 'wp-rs1', name: 'Sakhar Base', type: 'BASE', elevationM: 730, coordinates: { lat: 18.2490, lng: 73.6980 }, order: 1 },
      { id: 'wp-rs2', name: 'Nedhe Natural Hole', type: 'VIEWPOINT', elevationM: 1310, coordinates: { lat: 18.2450, lng: 73.6930 }, order: 2 },
      { id: 'wp-rs3', name: 'Suvela Machi Bastion', type: 'SUMMIT', elevationM: 1330, coordinates: { lat: 18.2435, lng: 73.6960 }, order: 3 }
    ],
    pathCoordinates: [
      [18.2490, 73.6980],
      [18.2470, 73.6950],
      [18.2450, 73.6930],
      [18.2435, 73.6960]
    ]
  },

  // --- HARISHCHANDRAGAD ROUTES ---
  {
    id: 'route-hgad-khireshwar',
    fortId: 'fort-harishchandragad',
    name: 'Khireshwar via Tolar Khind',
    difficulty: 'Moderate',
    distanceKm: 8.9,
    elevationGainM: 720,
    durationHours: '4h 45m',
    startPoint: 'Khireshwar Dam Base',
    summitPoint: 'Konkan Kada Cliff & Taramati Peak',
    description: 'Famous forest ascent passing through Tolar Khind rock patch with iron railings, leading to ancient Harishchandra temple and the monumental crescent cliff of Konkan Kada.',
    isMainRoute: true,
    waypoints: [
      { id: 'wp-h1', name: 'Khireshwar Dam Base', type: 'BASE', elevationM: 700, coordinates: { lat: 19.3780, lng: 73.7910 }, order: 1 },
      { id: 'wp-h2', name: 'Tolar Khind Rock Pass', type: 'DANGER_ZONE', elevationM: 1040, coordinates: { lat: 19.3830, lng: 73.7840 }, order: 2 },
      { id: 'wp-h3', name: 'Ancient Harishchandreshwar Temple', type: 'TEMPLE', elevationM: 1250, coordinates: { lat: 19.3870, lng: 73.7760 }, order: 3 },
      { id: 'wp-h4', name: 'Konkan Kada Overhang Viewpoint', type: 'VIEWPOINT', elevationM: 1320, coordinates: { lat: 19.3890, lng: 73.7660 }, order: 4 },
      { id: 'wp-h5', name: 'Taramati Peak Summit', type: 'SUMMIT', elevationM: 1424, coordinates: { lat: 19.3835, lng: 73.7710 }, order: 5 }
    ],
    pathCoordinates: [
      [19.3780, 73.7910],
      [19.3805, 73.7880],
      [19.3830, 73.7840],
      [19.3855, 73.7800],
      [19.3870, 73.7760],
      [19.3890, 73.7660]
    ]
  },
  {
    id: 'route-hgad-pachnai',
    fortId: 'fort-harishchandragad',
    name: 'Pachnai Village Direct Route',
    difficulty: 'Easy',
    distanceKm: 4.8,
    elevationGainM: 350,
    durationHours: '2h 20m',
    startPoint: 'Pachnai Village Base',
    summitPoint: 'Harishchandreshwar Temple Complex',
    description: 'Easiest route with well-marked stone steps and scenic waterfalls during the monsoon season.',
    isMainRoute: false,
    waypoints: [
      { id: 'wp-hp1', name: 'Pachnai Village', type: 'BASE', elevationM: 950, coordinates: { lat: 19.4040, lng: 73.7780 }, order: 1 },
      { id: 'wp-hp2', name: 'Water Stream & Gorge', type: 'WATERFALL', elevationM: 1100, coordinates: { lat: 19.3960, lng: 73.7770 }, order: 2 },
      { id: 'wp-hp3', name: 'Temple Plateau', type: 'SUMMIT', elevationM: 1250, coordinates: { lat: 19.3870, lng: 73.7760 }, order: 3 }
    ],
    pathCoordinates: [
      [19.4040, 73.7780],
      [19.3960, 73.7770],
      [19.3910, 73.7765],
      [19.3870, 73.7760]
    ]
  },
  {
    id: 'route-hgad-nalichi-vat',
    fortId: 'fort-harishchandragad',
    name: 'Nalichi Vat (Gorge Route) Extreme Climb',
    difficulty: 'Extreme',
    distanceKm: 11.2,
    elevationGainM: 980,
    durationHours: '7h 30m',
    startPoint: 'Belpada Village',
    summitPoint: 'Konkan Kada Plateau',
    description: 'One of Maharashtra’s most challenging rock-scrambling gorge routes with 7 technical rock patches and 80-degree vertical gullies.',
    isMainRoute: false,
    waypoints: [
      { id: 'wp-hn1', name: 'Belpada Village', type: 'BASE', elevationM: 340, coordinates: { lat: 19.3900, lng: 73.7400 }, order: 1 },
      { id: 'wp-hn2', name: 'First Rock Patch (30ft)', type: 'DANGER_ZONE', elevationM: 780, coordinates: { lat: 19.3895, lng: 73.7510 }, order: 2 },
      { id: 'wp-hn3', name: 'Konkan Kada Ridge', type: 'SUMMIT', elevationM: 1320, coordinates: { lat: 19.3890, lng: 73.7660 }, order: 3 }
    ],
    pathCoordinates: [
      [19.3900, 73.7400],
      [19.3895, 73.7510],
      [19.3892, 73.7590],
      [19.3890, 73.7660]
    ]
  },

  // --- SINHAGAD ROUTES ---
  {
    id: 'route-sinhagad-kalyan',
    fortId: 'fort-sinhagad',
    name: 'Kalyan Darwaza Trek Route',
    difficulty: 'Moderate',
    distanceKm: 4.2,
    elevationGainM: 450,
    durationHours: '2h 10m',
    startPoint: 'Donje / Kalyan Base',
    summitPoint: 'Tanaji Malusare Memorial & Pune Viewpoint',
    description: 'The beloved classic morning hike of Pune trekkers, climbing through lush green slopes up to the historic Kalyan Darwaza.',
    isMainRoute: true,
    waypoints: [
      { id: 'wp-s1', name: 'Donje Footpath Base', type: 'BASE', elevationM: 860, coordinates: { lat: 18.3720, lng: 73.7540 }, order: 1 },
      { id: 'wp-s2', name: 'Midway Lemon Sherbet Stall', type: 'WATER_SOURCE', elevationM: 1080, coordinates: { lat: 18.3680, lng: 73.7550 }, order: 2 },
      { id: 'wp-s3', name: 'Kalyan Darwaza Arch', type: 'VIEWPOINT', elevationM: 1240, coordinates: { lat: 18.3650, lng: 73.7560 }, order: 3 },
      { id: 'wp-s4', name: 'Tanaji Smarak & Top Bastion', type: 'SUMMIT', elevationM: 1312, coordinates: { lat: 18.3630, lng: 73.7580 }, order: 4 }
    ],
    pathCoordinates: [
      [18.3720, 73.7540],
      [18.3700, 73.7545],
      [18.3680, 73.7550],
      [18.3650, 73.7560],
      [18.3630, 73.7580]
    ]
  },

  // --- LOHAGAD ROUTES ---
  {
    id: 'route-lohagad-steps',
    fortId: 'fort-lohagad',
    name: 'Lonavala Malavali Royal Staircase Trail',
    difficulty: 'Easy',
    distanceKm: 3.5,
    elevationGainM: 280,
    durationHours: '1h 45m',
    startPoint: 'Malavali / Lohagadwadi',
    summitPoint: 'Vinchukata (Scorpion Tail Bastion)',
    description: 'Perfect beginner fort trek with four successive ancient entrance gates and the breathtaking 1.5km long Vinchukata finger cliff.',
    isMainRoute: true,
    waypoints: [
      { id: 'wp-l1', name: 'Lohagadwadi Base Gate', type: 'BASE', elevationM: 760, coordinates: { lat: 18.7020, lng: 73.4790 }, order: 1 },
      { id: 'wp-l2', name: 'Ganesh Darwaza & Canon Outpost', type: 'VIEWPOINT', elevationM: 920, coordinates: { lat: 18.6980, lng: 73.4810 }, order: 2 },
      { id: 'wp-l3', name: 'Vinchukata Scorpion Ridge', type: 'SUMMIT', elevationM: 1033, coordinates: { lat: 18.6940, lng: 73.4720 }, order: 3 }
    ],
    pathCoordinates: [
      [18.7020, 73.4790],
      [18.6995, 73.4800],
      [18.6980, 73.4810],
      [18.6960, 73.4770],
      [18.6940, 73.4720]
    ]
  },

  // --- TORNA (PRACHANDAGAD) ---
  {
    id: 'route-torna-velhe',
    fortId: 'fort-torna',
    name: 'Velhe Ridge Ascent (The First Fort of Swarajya)',
    difficulty: 'Hard',
    distanceKm: 8.5,
    elevationGainM: 840,
    durationHours: '4h 50m',
    startPoint: 'Velhe Base Village',
    summitPoint: 'Mengai Devi Temple & Zunjar Machi',
    description: 'Steep, soaring ridge with thrilling rock sections and towering bastions. The highest hill fort in Pune district.',
    isMainRoute: true,
    waypoints: [
      { id: 'wp-t1', name: 'Velhe Village Trailhead', type: 'BASE', elevationM: 620, coordinates: { lat: 18.2830, lng: 73.6150 }, order: 1 },
      { id: 'wp-t2', name: 'Rocky Ridge Ridge Line', type: 'DANGER_ZONE', elevationM: 1080, coordinates: { lat: 18.2790, lng: 73.6180 }, order: 2 },
      { id: 'wp-t3', name: 'Bini Darwaza', type: 'VIEWPOINT', elevationM: 1320, coordinates: { lat: 18.2760, lng: 73.6210 }, order: 3 },
      { id: 'wp-t4', name: 'Zunjar Machi & Highest Peak', type: 'SUMMIT', elevationM: 1403, coordinates: { lat: 18.2740, lng: 73.6250 }, order: 4 }
    ],
    pathCoordinates: [
      [18.2830, 73.6150],
      [18.2810, 73.6165],
      [18.2790, 73.6180],
      [18.2760, 73.6210],
      [18.2740, 73.6250]
    ]
  },

  // --- PRATAPGAD ---
  {
    id: 'route-pratapgad-steps',
    fortId: 'fort-pratapgad',
    name: 'Mahabaleshwar Valley Heritage Trail',
    difficulty: 'Easy',
    distanceKm: 3.2,
    elevationGainM: 260,
    durationHours: '1h 30m',
    startPoint: 'Pratapgad Base Road',
    summitPoint: 'Bhavani Temple & Afzal Khan Bastion',
    description: 'Immaculately maintained hill fort overlooking the deep dense Jawali forest, birthplace of the legendary battle of Pratapgad.',
    isMainRoute: true,
    waypoints: [
      { id: 'wp-p1', name: 'Lower Car Park & Arch', type: 'BASE', elevationM: 820, coordinates: { lat: 17.9350, lng: 73.5780 }, order: 1 },
      { id: 'wp-p2', name: 'Bhavani Temple Sanctum', type: 'TEMPLE', elevationM: 1010, coordinates: { lat: 17.9330, lng: 73.5795 }, order: 2 },
      { id: 'wp-p3', name: 'Upper Citadel Flagpost', type: 'SUMMIT', elevationM: 1080, coordinates: { lat: 17.9315, lng: 73.5790 }, order: 3 }
    ],
    pathCoordinates: [
      [17.9350, 73.5780],
      [17.9340, 73.5788],
      [17.9330, 73.5795],
      [17.9315, 73.5790]
    ]
  },

  // --- RAIGAD (CAPITAL) ---
  {
    id: 'route-raigad-pachad',
    fortId: 'fort-raigad',
    name: 'Maha Darwaza 1,450 Stone Steps Path',
    difficulty: 'Moderate',
    distanceKm: 6.2,
    elevationGainM: 610,
    durationHours: '3h 15m',
    startPoint: 'Pachad Base Village',
    summitPoint: 'Royal Throne (Rajsabha) & Jagdishwar Temple',
    description: 'Walk the historic path of Chhatrapati Shivaji Maharaj’s coronation capital through the majestic Maha Darwaza and Takmak Tok cliff.',
    isMainRoute: true,
    waypoints: [
      { id: 'wp-rg1', name: 'Pachad Trailhead', type: 'BASE', elevationM: 210, coordinates: { lat: 18.2320, lng: 73.4410 }, order: 1 },
      { id: 'wp-rg2', name: 'Maha Darwaza Grand Gateway', type: 'VIEWPOINT', elevationM: 680, coordinates: { lat: 18.2340, lng: 73.4460 }, order: 2 },
      { id: 'wp-rg3', name: 'Holi Cha Mal & Throne Ruins', type: 'TEMPLE', elevationM: 810, coordinates: { lat: 18.2355, lng: 73.4490 }, order: 3 },
      { id: 'wp-rg4', name: 'Takmak Tok Execution Cliff', type: 'DANGER_ZONE', elevationM: 820, coordinates: { lat: 18.2390, lng: 73.4440 }, order: 4 },
      { id: 'wp-rg5', name: 'Shivaji Maharaj Samadhi', type: 'SUMMIT', elevationM: 840, coordinates: { lat: 18.2370, lng: 73.4520 }, order: 5 }
    ],
    pathCoordinates: [
      [18.2320, 73.4410],
      [18.2330, 73.4435],
      [18.2340, 73.4460],
      [18.2355, 73.4490],
      [18.2370, 73.4520]
    ]
  },

  // --- VISAPUR ---
  {
    id: 'route-visapur-waterfall',
    fortId: 'fort-visapur',
    name: 'Monsoon Waterfall Staircase Trek',
    difficulty: 'Moderate',
    distanceKm: 4.6,
    elevationGainM: 390,
    durationHours: '2h 30m',
    startPoint: 'Bhaja Village',
    summitPoint: 'Visapur Fort Plateau & Water Cisterns',
    description: 'Famous for trekking through flowing water cascades over stone steps during peak monsoons with panoramic views of neighboring Lohagad.',
    isMainRoute: true,
    waypoints: [
      { id: 'wp-v1', name: 'Bhaja Village Base', type: 'BASE', elevationM: 680, coordinates: { lat: 18.7240, lng: 73.4830 }, order: 1 },
      { id: 'wp-v2', name: 'Waterfall Step Cascade', type: 'WATERFALL', elevationM: 890, coordinates: { lat: 18.7210, lng: 73.4870 }, order: 2 },
      { id: 'wp-v3', name: 'Visapur Citadel Ruins', type: 'SUMMIT', elevationM: 1084, coordinates: { lat: 18.7180, lng: 73.4890 }, order: 3 }
    ],
    pathCoordinates: [
      [18.7240, 73.4830],
      [18.7225, 73.4850],
      [18.7210, 73.4870],
      [18.7180, 73.4890]
    ]
  },

  // --- PURANDAR ---
  {
    id: 'route-purandar-main',
    fortId: 'fort-purandar',
    name: 'Bini Darwaza to Kedareshwar Temple Trail',
    difficulty: 'Moderate',
    distanceKm: 5.8,
    elevationGainM: 490,
    durationHours: '3h 00m',
    startPoint: 'Purandar Base Garrison',
    summitPoint: 'Kedareshwar Peak Summit',
    description: 'Birthplace of Chhatrapati Sambhaji Maharaj, featuring twin hills of Purandar and Vajragad, misty cloud caps, and sweeping views of Saswad plains.',
    isMainRoute: true,
    waypoints: [
      { id: 'wp-pu1', name: 'Army Gate Base', type: 'BASE', elevationM: 950, coordinates: { lat: 18.2810, lng: 73.9780 }, order: 1 },
      { id: 'wp-pu2', name: 'Padmavati Lake & Church Ruins', type: 'WATER_SOURCE', elevationM: 1210, coordinates: { lat: 18.2780, lng: 73.9800 }, order: 2 },
      { id: 'wp-pu3', name: 'Kedareshwar Mahadev Temple', type: 'SUMMIT', elevationM: 1387, coordinates: { lat: 18.2750, lng: 73.9820 }, order: 3 }
    ],
    pathCoordinates: [
      [18.2810, 73.9780],
      [18.2795, 73.9790],
      [18.2780, 73.9800],
      [18.2750, 73.9820]
    ]
  },

  // --- SHIVNERI ---
  {
    id: 'route-shivneri-seven-gates',
    fortId: 'fort-shivneri',
    name: 'Seven Gates of Swarajya (Seven Darwazas Route)',
    difficulty: 'Easy',
    distanceKm: 3.8,
    elevationGainM: 310,
    durationHours: '2h 00m',
    startPoint: 'Junnar Base Arch',
    summitPoint: 'Shivaji Maharaj Birthplace & Badami Talav',
    description: 'The monumental birth fortress of Chhatrapati Shivaji Maharaj, featuring seven formidable stone gateways, ancient rock-cut caves, and panoramic Junnar valley views.',
    isMainRoute: true,
    waypoints: [
      { id: 'wp-sh1', name: 'Maha Darwaza Base', type: 'BASE', elevationM: 750, coordinates: { lat: 19.1980, lng: 73.8580 }, order: 1 },
      { id: 'wp-sh2', name: 'Hathi Darwaza (Elephant Gate)', type: 'VIEWPOINT', elevationM: 890, coordinates: { lat: 19.1960, lng: 73.8600 }, order: 2 },
      { id: 'wp-sh3', name: 'Shivai Devi Cave Temple', type: 'TEMPLE', elevationM: 940, coordinates: { lat: 19.1945, lng: 73.8610 }, order: 3 },
      { id: 'wp-sh4', name: 'Janmasthan Palace & Badami Talav', type: 'SUMMIT', elevationM: 1060, coordinates: { lat: 19.1930, lng: 73.8620 }, order: 4 }
    ],
    pathCoordinates: [
      [19.1980, 73.8580],
      [19.1970, 73.8590],
      [19.1960, 73.8600],
      [19.1945, 73.8610],
      [19.1930, 73.8620]
    ]
  }
];
