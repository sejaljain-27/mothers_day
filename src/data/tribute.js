/** Placeholder when images are missing — soft gradient frame */
export const PLACEHOLDER_IMG =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="640" viewBox="0 0 560 640">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#f8e1e8"/>
          <stop offset="50%" style="stop-color:#fde8d8"/>
          <stop offset="100%" style="stop-color:#e8dff5"/>
        </linearGradient>
      </defs>
      <rect width="560" height="640" fill="url(#g)" rx="24"/>
      <text x="50%" y="48%" text-anchor="middle" fill="#9a7a86" font-family="Georgia,serif" font-size="22">Your photo</text>
      <text x="50%" y="54%" text-anchor="middle" fill="#c4a8b0" font-family="Georgia,serif" font-size="14">Drop image in public/images</text>
    </svg>`
  );

export const mothers = [
  {
    id: "rekha",
    label: "FOR MY MOTHER",
    title: "Rekha — The Heartbeat of My Life",
    heart: true,
    alt: "Rekha — my mother",
    reverse: false,
    /** Animated collage — add your photos as public/images/rekha/rekha-1.png … rekha-4.png */
    photos: [
      {
        src: "/images/rekha/rekha-1.png",
        alt: "Rekha and her daughter — a quiet, heartfelt moment together",
      },
      {
        src: "/images/rekha/rekha-2.png",
        alt: "Rekha and her daughter outdoors — smiles and timeless bond",
      },
      {
        src: "/images/rekha/rekha-3.png",
        alt: "A treasured memory of Rekha in traditional grace",
      },
      {
        src: "/images/rekha/rekha-4.png",
        alt: "Celebration together — laughter, warmth, and love",
      },
    ],
    message: `Maa, no words are enough for what you are to me. You are my strength when I am weak, my light when I feel lost, and my peace in every storm. Everything good in me exists because of your love and sacrifices. You are not just my mother… you are my entire world. No matter how old I grow, I will always remain your child who needs your warmth and blessings. Thank you for loving me endlessly.`,
  },
  {
    id: "usha",
    label: "FOR MASI",
    title: "Usha Masi — A Mother Beyond Boundaries",
    heart: true,
    image: "/images/usha.jpg",
    alt: "Usha Masi",
    reverse: true,
    message: `You have always cared for me like your own child. Your kindness, support, and warmth have always made me feel protected and loved. Even while being an amazing mother to your own children, you still found space in your heart for me. That is what makes you truly special.`,
  },
  {
    id: "diksha",
    label: "FOR DIDI",
    title: "Diksha Didi — A Beautiful Mother and Inspiration",
    heart: true,
    image: "/images/diksha.jpg",
    alt: "Diksha Didi",
    reverse: false,
    message: `Seeing you care for your little child with so much patience and love is truly inspiring. You are balancing life, responsibilities, and motherhood so beautifully. Your child is lucky to have such a strong and loving mother. You make motherhood look powerful and beautiful.`,
  },
  {
    id: "aarchi",
    label: "FOR BHABHI",
    title: "Aarchi Bhabhi — The Glow of New Motherhood",
    heart: true,
    image: "/images/aarchi.jpg",
    alt: "Aarchi Bhabhi",
    reverse: true,
    message: `Watching you become a mother and care for your little baby with so much love is heartwarming. Your sleepless nights, sacrifices, and constant care show the purest form of love. You are doing an amazing job, and your child is blessed to have you.`,
  },
  {
    id: "sarika",
    label: "FOR MAMI",
    title: "Sarika Mami — Strength Wrapped In Love",
    heart: true,
    image: "/images/sarika.jpg",
    alt: "Sarika Mami",
    reverse: false,
    message: `You manage your family with endless care, patience, and love. The way you support everyone while raising your children is truly admirable. Your strength often goes unnoticed, but today this tribute is for you.`,
  },
  {
    id: "kanta",
    label: "FOR MAMI",
    title: "Kanta Mami — Pure Love and Endless Care",
    heart: true,
    image: "/images/kanta.jpg",
    alt: "Kanta Mami",
    reverse: true,
    message: `You spread warmth, care, and positivity wherever you go. Being a mother is never easy, yet you handle every responsibility with grace and strength. Thank you for being such a wonderful mother and human being.`,
  },
  {
    id: "saloni",
    label: "FOR DIDI",
    title: "Saloni Didi — A Sister and a Second Mother",
    heart: true,
    image: "/images/saloni/saloni-1.jpg",
    alt: "Saloni Didi",
    reverse: false,
    message: `You were never just an elder sister to me… In so many moments, you cared for me like a second mother. The way you always checked on me, supported me, understood me, and stood by my side — those are things I will never forget. No matter how busy life gets, you still make sure the people you love feel cared for. That warmth, that patience, and that selfless love is what makes you so special.`,
  },
];

export const galleryItems = [
  { src: "/images/gallery-01.jpg", caption: "Replace with your memory", alt: "Memory 1" },
  { src: "/images/gallery-02.jpg", caption: "Family warmth", alt: "Memory 2" },
  { src: "/images/gallery-03.jpg", caption: "Laughter & hugs", alt: "Memory 3" },
  { src: "/images/gallery-04.jpg", caption: "Home is Mom", alt: "Memory 4" },
  { src: "/images/gallery-05.jpg", caption: "Timeless bonds", alt: "Memory 5" },
  { src: "/images/gallery-06.jpg", caption: "Generations", alt: "Memory 6" },
];

export const voiceTracks = [
  { title: "Rekha (Maa)", src: "/media/voice-rekha.mp3" },
  { title: "Usha Masi", src: "/media/voice-usha.mp3" },
  { title: "Diksha Didi", src: "/media/voice-diksha.mp3" },
  { title: "Aarchi Bhabhi", src: "/media/voice-aarchi.mp3" },
  { title: "Sarika Mami", src: "/media/voice-sarika.mp3" },
  { title: "Kanta Mami", src: "/media/voice-kanta.mp3" },
];

export const quoteSlides = [
  "A mother’s love is the purest form of magic.",
  "Home is wherever Mom is.",
  "Mothers hold their children’s hands for a while, but their hearts forever.",
  "Behind every good human is a mother who believed first.",
  "A mother’s hug lasts long after she lets go.",
];

export const typedSubLines = [
  "A small tribute to the women who made my life beautiful.",
  "Luxury isn't gold — it's the warmth only a mother gives.",
];
