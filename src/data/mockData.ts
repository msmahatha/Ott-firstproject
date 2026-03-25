import { MovieItem } from '../types';

export const HERO_DATA: MovieItem[] = [
  {
    id: 'h1',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2825&auto=format&fit=crop',
    title: 'AVATAR: The Way of Water',
    tags: ['Action', 'Sci-Fi', 'Blockbuster', '2022'],
    description: 'Jake Sully lives with his newfound family formed on the extrasolar moon Pandora.',
  },
  {
    id: 'h2',
    image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2670&auto=format&fit=crop',
    title: 'INTERSTELLAR',
    tags: ['Sci-Fi', 'Drama', 'Adventure'],
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
  },
  {
    id: 'h3',
    image: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=2574&auto=format&fit=crop',
    title: 'THE DARK KNIGHT',
    tags: ['Action', 'Crime', 'Drama'],
    description: 'When the menace known as the Joker wreaks havoc on the people of Gotham, Batman must accept one of the greatest tests.',
  },
];

// Use first hero for backward compatibility
export const HERO_MOCK = HERO_DATA[0];

export const MOCK_DATA_TRENDING: MovieItem[] = [
  { id: 't1', image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2670&auto=format&fit=crop', isPremium: true, title: 'Interstellar' },
  { id: 't2', image: 'https://images.unsplash.com/photo-1534809027769-b00d750a6bac?q=80&w=2574&auto=format&fit=crop', title: 'Inception' },
  { id: 't3', image: 'https://images.unsplash.com/photo-1505322022379-7c3353ee6291?q=80&w=2000&auto=format&fit=crop', isPremium: true, title: 'Tenet' },
  { id: 't4', image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=2000&auto=format&fit=crop', title: 'Dunkirk' },
  { id: 't5', image: 'https://images.unsplash.com/photo-1518715303843-586e350765b2?q=80&w=2000&auto=format&fit=crop', title: 'Oppenheimer' },
  { id: 't6', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2000&auto=format&fit=crop', isPremium: true, title: 'The Prestige' },
];

export const MOCK_DATA_RELEASES: MovieItem[] = [
  { id: 'r1', image: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=2574&auto=format&fit=crop', title: 'Dark Knight' },
  { id: 'r2', image: 'https://images.unsplash.com/photo-1616530940355-351fabd9524b?q=80&w=2000&auto=format&fit=crop', isPremium: true, title: 'Memento' },
  { id: 'r3', image: 'https://images.unsplash.com/photo-1535016120720-40c746a6580c?q=80&w=2000&auto=format&fit=crop', title: 'Batman Begins' },
  { id: 'r4', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2000&auto=format&fit=crop', isPremium: true, title: 'Prestige' },
  { id: 'r5', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2825&auto=format&fit=crop', title: 'Avatar' },
];

export const MOCK_DATA_POPULAR: MovieItem[] = [
  { id: 'p1', image: 'https://images.unsplash.com/photo-1598816922250-9ec87db4e7a2?q=80&w=2670&auto=format&fit=crop', title: 'Bigg Boss' },
  { id: 'p2', image: 'https://images.unsplash.com/photo-1508344928928-7137b2f3dd06?q=80&w=2670&auto=format&fit=crop', isPremium: true, title: 'Sports Night' },
  { id: 'p3', image: 'https://images.unsplash.com/photo-1518605368461-1e1296223ebd?q=80&w=2000&auto=format&fit=crop', title: 'Cricket Live' },
  { id: 'p4', image: 'https://images.unsplash.com/photo-1461896836934-ffe607fa8211?q=80&w=2670&auto=format&fit=crop', isPremium: true, title: 'Olympics' },
];

export const CATEGORIES = ['For You', 'Movies', 'Sports', 'TV Shows', 'Premium', 'News', 'Kids'];
