import { Badge } from '../types';

export const mockBadges: Badge[] = [
  {
    id: 'badge-10-forts',
    name: '10 Forts Explorer',
    marathiTitle: 'दशदुर्ग शिलेदार',
    icon: '🏆',
    description: 'Completed 10 unique fort summits across Maharashtra.',
    category: 'EXPLORATION',
    isUnlocked: true,
    unlockedDate: 'August 2024',
    progressPercentage: 100
  },
  {
    id: 'badge-waterfall-hunter',
    name: 'Waterfall Hunter',
    marathiTitle: 'जलप्रपात शोधक',
    icon: '💧',
    description: 'Discovered and logged 5 hidden monsoonal waterfalls.',
    category: 'SPECIAL',
    isUnlocked: true,
    unlockedDate: 'July 2024',
    progressPercentage: 100
  },
  {
    id: 'badge-peak-conqueror',
    name: 'Peak Conqueror',
    marathiTitle: 'शिखर विजेता',
    icon: '⛰️',
    description: 'Conquered 3 peaks higher than 1,400 meters (Harishchandragad, Torna, Kalsubai).',
    category: 'ELEVATION',
    isUnlocked: true,
    unlockedDate: 'June 2024',
    progressPercentage: 100
  },
  {
    id: 'badge-sahyadri-legend',
    name: 'Sahyadri Legend',
    marathiTitle: 'सह्याद्री महारथी',
    icon: '🔥',
    description: 'Logged over 100+ km of elevation trails and shared 10 verified discoveries.',
    category: 'DISTANCE',
    isUnlocked: true,
    unlockedDate: 'August 2024',
    progressPercentage: 100
  },
  {
    id: 'badge-night-camper',
    name: 'Night Camp Master',
    marathiTitle: 'रात्र छावणी वीर',
    icon: '⛺',
    description: 'Completed 5 overnight fort camps and registered starry summits.',
    category: 'SPECIAL',
    isUnlocked: false,
    progressPercentage: 60
  },
  {
    id: 'badge-trail-guardian',
    name: 'Trail Guardian',
    marathiTitle: 'दुर्ग रक्षक',
    icon: '🛡️',
    description: 'Cleaned up 10+ kg of trail plastic and reported 3 safety hazard alerts.',
    category: 'SPECIAL',
    isUnlocked: false,
    progressPercentage: 75
  }
];
