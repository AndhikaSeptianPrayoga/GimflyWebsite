export type ClientLogo = {
  src: string
  alt: string
}

export const CLIENT_LOGOS: ClientLogo[] = [
  { src: '/images/client/1.png', alt: 'Client 01' },
  { src: '/images/client/2.png', alt: 'Client 02' },
  { src: '/images/client/3.png', alt: 'Client 03' },
  { src: '/images/client/4.png', alt: 'Client 04' },
]

export type PortfolioItem = {
  id: string
  title: string
  category: string
  image: string
  description: string
  gallery: string[]
  video: string
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'the-tainted-shadow',
    title: 'The Tainted Shadow',
    category: 'Hack and Slash',
    image: '/images/portfolio/The Thainted Shadow/1.png',
    description: 'The Tainted Shadow is a narrative single-player hack and slash game inspired by Indonesian history. Players embark on a journey through a dark, mythical version of the archipelago, battling supernatural entities and uncovering ancient secrets.',
    gallery: [
      '/images/portfolio/The Thainted Shadow/1.png',
      '/images/portfolio/The Thainted Shadow/2.png',
      '/images/portfolio/The Thainted Shadow/3.png',
      '/images/portfolio/The Thainted Shadow/4.png',
    ],
    video: 'https://www.youtube.com/embed/Hs8cjZYtQYc',
  },
  {
    id: 'shadow-hops',
    title: 'Shadow Hops ',
    category: 'Mobile Game',
    image: '/images/portfolio/MobileGames/1 (2).png',
    description: 'Shadow Hops is an engaging endless runner mobile game that challenges players to navigate through a dark, atmospheric environment while overcoming obstacles and collecting rewards.',
    gallery: [
      '/images/portfolio/MobileGames/1 (2).png',
      '/images/portfolio/MobileGames/2 (2).png',
      '/images/portfolio/MobileGames/3 (2).png',
      '/images/portfolio/MobileGames/4 (1).png',
    ],
    video: 'https://www.youtube.com/embed/cgt1tK3MiD4',
  },
  {
    id: 'kenal-hardware',
    title: 'Kenal Hardware',
    category: 'VR Simulation',
    image: '/images/portfolio/Kenal Hardware/1.png',
    description: 'Kenal Hardware is an immersive VR educational game that teaches players how to assemble a personal computer. From installing the CPU to cable management, users learn about hardware components in a safe, interactive virtual environment.',
    gallery: [
      '/images/portfolio/Kenal Hardware/1.png',
      '/images/portfolio/Kenal Hardware/2.png',
      '/images/portfolio/Kenal Hardware/3.png',
      '/images/portfolio/Kenal Hardware/4.png',
    ],
    video: 'https://www.youtube.com/embed/LSMV37xW-tw',
  },
  {
    id: 'mitigasi-bencana',
    title: 'Mitigasi Bencana',
    category: 'VR Education',
    image: '/images/portfolio/Mitigasi Bencana/1.png',
    description: 'Mitigasi Bencana is a VR simulation designed to train users in disaster preparedness and response. Through realistic scenarios, players learn critical survival skills and safety protocols for various natural disasters.',
    gallery: [
      '/images/portfolio/Mitigasi Bencana/1.png',
      '/images/portfolio/Mitigasi Bencana/2.png',
      '/images/portfolio/Mitigasi Bencana/3.png',
      '/images/portfolio/Mitigasi Bencana/4.png',
    ],
    video: 'https://www.youtube.com/embed/PPf6dlhC0TY',
  },
  {
    id: 'arcade-game',
    title: 'Jurrasic Park Arcade',
    category: 'Arcade Game',
    image: '/images/portfolio/Game Arcade/1.png',
    description: 'Jurrasic Park Arcade is a simulation designed to train users in disaster preparedness and response. Through realistic scenarios, players learn critical survival skills and safety protocols for natural disasters.',
    gallery: [
      '/images/portfolio/Game Arcade/1.png',
      '/images/portfolio/Game Arcade/2.png',
      '/images/portfolio/Game Arcade/3.png',
      '/images/portfolio/Game Arcade/4.png',
    ],
    video: 'https://www.youtube.com/embed/1QGw_WDRbto',
  },
    {
    id: 'jakasembung-game',
    title: 'Jakasembung Game',
    category: 'Open World',
    image: '/images/portfolio/Jaksembung Game/1.png',
    description: 'Jakasembung Game is a open world game designed to train users in disaster preparedness and response. Through realistic scenarios, players learn critical survival skills and safety protocols for natural disasters.',
    gallery: [
      '/images/portfolio/Jaksembung Game/1.png',
      '/images/portfolio/Jaksembung Game/2.png',
      '/images/portfolio/Jaksembung Game/3.png',
      '/images/portfolio/Jaksembung Game/4.png',
    ],
    video: 'https://www.youtube.com/embed/g8eL64kUdEo',
  },
      {
    id: 'side-scroller',
    title: 'Side Scroller',
    category: 'Linear Scrollers',
    image: '/images/portfolio/Side Scroller Game/1 (2).png',
    description: 'Side Scroller is a linear scroller game designed to train users in disaster preparedness and response. Through realistic scenarios, players learn critical survival skills and safety protocols for natural disasters.',
    gallery: [
      '/images/portfolio/Side Scroller Game/1 (2).png',
      '/images/portfolio/Side Scroller Game/2 (2).png',
      '/images/portfolio/Side Scroller Game/3 (2).png',
      '/images/portfolio/Side Scroller Game/4 (1).png',
    ],
    video: 'https://www.youtube.com/embed/rxtyqDrWwLg',
  },
  
]
