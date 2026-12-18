const A = (p) => import.meta.env.BASE_URL + p;
/**
 * ==============================================================================
 * 🎂 HER BIRTHDAY WEBSITE CONFIGURATION
 * ==============================================================================
 * All customizable names, dates, birthday messages, letter text, photos/videos,
 * music, and Christmas holiday details live here in one clean file.
 * ==============================================================================
 */

export const BIRTHDAY_CONFIG = {
  // ==========================================
  // 1. HER NAME & NICKNAME
  // ==========================================
  // 👇 REPLACE HER_NAME HERE:
  HER_NAME: "Beautiful", // e.g. replace with her real name
  HER_NICKNAME: "Birthday Star",

  // ==========================================
  // 2. IMPORTANT BIRTHDAY DATE
  // ==========================================
  // Born: 19 December 2009
  BIRTHDAY_DATE: "2009-12-19", // Format: YYYY-MM-DD (used by live countdown)
  BIRTHDAY_DISPLAY: "19/Dec/2009",
  BIRTHDAY_AGE_TITLE: "Celebrating You",
  BIRTHDAY_COUNTDOWN: {
    label: "Days Until Your Birthday",
    todayTitle: "Today is your day 🎂",
    todaySubtitle:
      "Happy Birthday! Wishing you the warmest, happiest day filled with smiles and December magic.",
  },

  // ==========================================
  // 3. LANDING PAGE MESSAGES
  // ==========================================
  // 👇 REPLACE BIRTHDAY_MESSAGE HERE:
  LANDING_TITLE: "Happy Birthday, Beautiful ✨",
  LANDING_SUBTITLE: "19/Dec/2009",
  LANDING_QUOTE:
    "Today is a special day — celebrating the smile, kindness, and light you bring into the world.",
  LANDING_CTA: "Open Your Gift ✨",

  // ==========================================
  // 4. BIRTHDAY CELEBRATION SECTION
  // ==========================================
  BIRTHDAY_SECTION: {
    badge: "19/Dec/2009 • Her Special Day",
    title: "Happy Birthday, Beautiful",
    description:
      "Every single day since 19/Dec/2009 has been a little brighter because you're in the world. Today is all about celebrating the wonderful person you are.",
    cakePrompt: "Make a wish and blow out the candles 🕯️",
    wishes: [
      {
        icon: "✨",
        title: "Endless Joy",
        text: "May this new year bring you endless happiness, bright mornings, and reasons to smile every single day.",
      },
      {
        icon: "🌸",
        title: "All Your Dreams",
        text: "May every quiet dream you keep in your heart bloom into something even more wonderful than you imagined.",
      },
      {
        icon: "💫",
        title: "Keep Shining Bright",
        text: "Never lose the warmth, humor, and gentle sparkle that make you so effortlessly special.",
      },
    ],
  },

  // ==========================================
  // 5. ALL ABOUT HER — GALLERY & MOMENTS
  // ==========================================
  // 👇 REPLACE MEMORY_IMAGES HERE:
  // Photos live in `public/images/`, videos in `public/videos/`.
  // Categories:
  //   "Cutest Moments" | "Her Smile" | "Little Things" | "Her Favorites" | "Beautiful Memories"
  MEMORIES: [
    {
      id: "puppy-filter",
      title: "Cutest Little Puppy Filter",
      date: "",
      location: "",
      tag: "Cutest Moments",
      image: A("images/memory-1.webp"),
      width: 900,
      height: 1200,
      position: "center 40%",
      featured: true,
      caption:
        "Puppy ears, sparkles, and that effortlessly sweet smile — proof that every filter looks ten times cuter on you.",
      quote: "Effortlessly adorable.",
    },
    {
      id: "mustache-era",
      title: "The Mustache Era",
      date: "",
      location: "",
      tag: "Little Things",
      image: A("images/memory-2.webp"),
      width: 900,
      height: 1579,
      position: "center 18%",
      featured: false,
      caption:
        "Pink cap, big glasses, and a very serious beard — your playful, funny side brings laughter wherever you go.",
      quote: "Still radiant, even with a beard.",
    },
    {
      id: "little-bear",
      title: "Little Bear Photobooth",
      date: "",
      location: "",
      tag: "Little Things",
      image: A("images/memory-3.webp"),
      width: 900,
      height: 1200,
      position: "center 35%",
      featured: false,
      caption:
        "A tiny bear filter snapped right in front of the laptop — turning the most ordinary moment into something super cute.",
      quote: "Pure cozy bear energy.",
    },
    {
      id: "no-filter",
      title: "Just You, Naturally Bright",
      date: "",
      location: "",
      tag: "Her Smile",
      image: A("images/memory-4.webp"),
      width: 720,
      height: 1280,
      position: "center 50%",
      featured: false,
      caption:
        "No ears, no sparkles, no effects needed — just your natural beauty and gentle expression shining all on its own.",
      quote: "Naturally radiant.",
    },
    {
      id: "our-clip",
      title: "Picnic Under the Trees",
      date: "",
      location: "",
      tag: "Beautiful Memories",
      video: A("videos/memory-clip.mp4"),
      image: A("images/memory-clip-poster.webp"),
      width: 576,
      height: 1024,
      position: "center 65%",
      featured: false,
      caption:
        "A sunny afternoon outdoors under the shade with warm company and good food. Tap to watch the clip with sound.",
      quote: "Simple, happy days.",
    },
    {
      id: "little-bear-video",
      title: "Sleepy Bear & Flying Chick",
      date: "",
      location: "",
      tag: "Cutest Moments",
      video: A("videos/memory-clip-2.mp4"),
      image: A("images/memory-clip-2-poster.webp"),
      width: 576,
      height: 1024,
      position: "center 38%",
      featured: false,
      caption:
        "Fluffy bear ears, soft sparkles, and a tiny yellow bird circling around — an impossibly cute clip to replay.",
      quote: "Too cute for words.",
    },
    {
      id: "totoro-sparkles",
      title: "Totoro & Starlight",
      date: "",
      location: "",
      tag: "Cutest Moments",
      image: A("images/memory-5.webp"),
      width: 720,
      height: 1280,
      position: "center 32%",
      featured: false,
      caption:
        "Floppy ears, a tiny Totoro sticker, and shimmering stardust — playful, sweet, and unmistakably you.",
      quote: "Full of sparkle.",
    },
    {
      id: "double-puppy",
      title: "Twice The Smile",
      date: "",
      location: "",
      tag: "Her Smile",
      image: A("images/memory-6.webp"),
      width: 720,
      height: 1280,
      position: "center 35%",
      featured: false,
      caption:
        "A sweet double frame catching that soft, happy smile twice over — guaranteed to brighten anyone's day.",
      quote: "Double the brightness.",
    },
    {
      id: "little-baby-you",
      title: "Where It All Began",
      date: "",
      location: "",
      tag: "Beautiful Memories",
      image: A("images/memory-7.webp"),
      width: 900,
      height: 1200,
      position: "center 42%",
      featured: false,
      caption:
        "A precious throwback to the tiny girl with big bright eyes who grew into someone so kind and wonderful.",
      quote: "Cute since 19/Dec/2009.",
    },
    {
      id: "totoro-bus-stop",
      title: "Under Totoro's Umbrella",
      date: "",
      location: "",
      tag: "Her Favorites",
      image: A("images/memory-8.webp"),
      width: 900,
      height: 1599,
      position: "center 55%",
      featured: false,
      caption:
        "A cozy Studio Ghibli corner surrounded by green plants and warm daylight — whimsical, peaceful, and charming.",
      quote: "A little touch of magic.",
    },
    {
      id: "cozy-kitten-vibes",
      title: "Cozy Mood & Funny Kitten",
      date: "",
      location: "",
      tag: "Little Things",
      image: A("images/memory-9.webp"),
      width: 900,
      height: 1600,
      position: "center 58%",
      featured: false,
      caption:
        "Pastel green ribbon, relaxed afternoon vibes, and the funniest little kitten peeking up from the corner.",
      quote: "Charming in every random snap.",
    },
    {
      id: "lotus-morning",
      title: "Lotus Blossoms & Grace",
      date: "",
      location: "",
      tag: "Beautiful Memories",
      image: A("images/memory-10.webp"),
      width: 900,
      height: 1208,
      position: "center 38%",
      featured: false,
      caption:
        "Fresh pink and green lotus buds, a floral tiffin, and peaceful grace in white — a snapshot of your gentle spirit.",
      quote: "Soft, kind, and graceful.",
    },
    {
      id: "car-ride-coffee",
      title: "Iced Drink & Woven Sleeve",
      date: "",
      location: "",
      tag: "Her Favorites",
      image: A("images/memory-11.webp"),
      width: 900,
      height: 507,
      position: "center 40%",
      featured: false,
      caption:
        "A cute woven cup holder with a tiny pink origami flower and an iced drink in hand — enjoying the sweet little treats of the day.",
      quote: "Little joys, big smiles.",
    },
    {
      id: "bamboo-view",
      title: "Quiet View Among Bamboo",
      date: "",
      location: "",
      tag: "Her Smile",
      image: A("images/memory-12.webp"),
      width: 900,
      height: 583,
      position: "center 48%",
      featured: false,
      caption:
        "Polka dots, tall green bamboo, and a calm moment overlooking the misty hills — serene and effortlessly lovely.",
      quote: "Even prettier than the view.",
    },
    {
      id: "plaid-garden-walk",
      title: "Soft Plaid & Garden Stroll",
      date: "",
      location: "",
      tag: "Her Favorites",
      image: A("images/memory-13.webp"),
      width: 900,
      height: 507,
      position: "center 35%",
      featured: false,
      caption:
        "Soft blush plaid, gentle sunlight, and a slow walk along a leafy garden path — calm, bright, and full of warmth.",
      quote: "Always blooming with warmth.",
    },
    {
      id: "at-cafe-clip",
      title: "Sunny Garden Café Moment",
      date: "",
      location: "",
      tag: "Little Things",
      video: A("videos/memory-clip-3.mp4"),
      image: A("images/memory-clip-3-poster.webp"),
      width: 1024,
      height: 576,
      position: "center 45%",
      featured: false,
      caption:
        "A sunlit candid moment at the garden café — playful, warm, and full of easygoing charm. Tap to watch the clip with sound.",
      quote: "Playful sunshine.",
    },
    {
      id: "cafe-koi-pond",
      title: "Koi Pond at the Café",
      date: "",
      location: "",
      tag: "Beautiful Memories",
      video: A("videos/memory-clip-4.mp4"),
      image: A("images/memory-clip-4-poster.webp"),
      width: 1024,
      height: 576,
      position: "center 50%",
      featured: false,
      caption:
        "Bright koi swimming peacefully beneath lush green ferns at a cozy garden café. Tap to watch the clip with sound.",
      quote: "Calm, cozy garden vibes.",
    },
  ],

  // ==========================================
  // 6. REASONS YOU'RE SPECIAL
  // ==========================================
  REASONS: [
    {
      number: "01",
      title: "Your Bright Smile",
      short: "Your smile has a way of lighting up every room you walk into.",
      detail:
        "There is something genuinely warm and uplifting about the way you smile — it makes ordinary days feel instantly brighter.",
      badge: "Pure Sunshine",
    },
    {
      number: "02",
      title: "Your Kind Heart",
      short: "You carry a gentle kindness that makes people feel cared for.",
      detail:
        "The thoughtfulness and empathy you show so naturally is one of the rarest and most admirable things about who you are.",
      badge: "Pure Kindness",
    },
    {
      number: "03",
      title: "Your Playful Side",
      short: "Your silly expressions and little jokes make life so much fun.",
      detail:
        "Whether it's a goofy filter, a funny sticker, or a spontaneous laugh, you never forget how to find joy in the small moments.",
      badge: "Joyful Spirit",
    },
    {
      number: "04",
      title: "Your Genuine Laugh",
      short: "Your laugh is the happiest, most contagious sound around.",
      detail:
        "Whenever you laugh from the heart, it brings an effortless lightness and warmth that everyone around you can feel.",
      badge: "Brightest Sound",
    },
    {
      number: "05",
      title: "Your Quiet Grace",
      short: "You bring a calm, comforting energy wherever you go.",
      detail:
        "Even in quiet, unhurried moments, your gentle presence feels peaceful, sincere, and genuinely refreshing.",
      badge: "Gentle Grace",
    },
    {
      number: "06",
      title: "Simply Being You",
      short: "You are wonderfully, unapologetically one of a kind.",
      detail:
        "Everything from your sweet habits to the dreams you hold makes you worth celebrating — not only on 19/Dec/2009, but every single day.",
      badge: "One Of A Kind",
    },
  ],

  // ==========================================
  // 7. A BIRTHDAY LETTER FOR HER
  // ==========================================
  // 👇 REPLACE LOVE_LETTER HERE:
  LOVE_LETTER: {
    recipient: "Dear Birthday Girl,",
    date: "19/Dec/2009",
    salutation: "Happy Birthday ✨",
    paragraphs: [
      "On 19/Dec/2009, the world became a much brighter, warmer place the moment you were born. Today is your day — a day dedicated entirely to celebrating the wonderful person you are.",
      "You bring so much light into everyday life through your bright smile, your playful sense of humor, and the genuine kindness you carry in your heart. Even the smallest moments seem happier simply because you're part of them.",
      "As you step into a brand-new year of your life, may it be filled with exciting adventures, proud achievements, cozy December evenings, and people who appreciate every bit of your warmth.",
      "Never forget how special, loved, and valued you are. Keep laughing loudly, dreaming boldly, and shining in your own unmistakable way.",
    ],
    closing: "Wishing you the brightest year ahead,",
    sender: "Happy Birthday ✨",
    postscript:
      "P.S. Don't forget to make a big birthday wish today — you deserve every wonderful thing coming your way.",
  },

  // ==========================================
  // 8. FINAL SURPRISE SECTION
  // ==========================================
  SURPRISE: {
    sectionBadge: "One Last Birthday Surprise 🎁",
    buttonText: "Open Your Surprise ✨",
    cardTitle: "Happy Birthday! 🎂✨",
    finalMessage:
      "I hope this little website reminds you how truly special, appreciated, and wonderful you are.",
    subMessage:
      "Every detail here was made just to celebrate you today. Wishing you the happiest 19/Dec/2009 birthday and a magical December! 🎄✨",
    promiseBadge: "Birthday Wishes For Your Year",
    promises: [
      "May your days be filled with genuine laughter and reasons to smile.",
      "May every dream you're working toward unfold beautifully.",
      "May you always feel cherished, supported, and celebrated.",
      "May this December — and every month after — sparkle with warmth and joy.",
    ],
  },

  // ==========================================
  // 9. BACKGROUND MUSIC
  // ==========================================
  // 👇 REPLACE BACKGROUND_MUSIC HERE:
  BACKGROUND_MUSIC: {
    title: "Sia – Snowman",
    artist: "Sia",
    src: A("music/snowman.mp3"), // Mastered smooth looping MP3 in public/music/
    enableSynthesizerFallback: false,
  },

  // ==========================================
  // 10. CHRISTMAS BIRTHDAY ATMOSPHERE
  // ==========================================
  //   SHOW_CHRISTMAS: true   → Always show the Christmas magic & snow
  //   SHOW_CHRISTMAS: false  → Disable the Christmas theme in one line
  //   SHOW_CHRISTMAS: "auto" → Automatically show only between Dec 1 and Dec 31
  CHRISTMAS: {
    SHOW_CHRISTMAS: true,
    SHOW_SANTA: true,
    navLabel: "Christmas Magic",
    mobileNavLabel: "Xmas",
    badge: "December Birthday & Holiday Magic",
    heroGreeting: "Winter Birthday Magic",
    title: "Christmas Birthday Magic 🎄",
    quote:
      "Born right in the most magical season of the year — may December always sparkle extra bright for you.",
    countdownLabel: "Days Until Christmas",
    countdownTodayTitle: "Merry Christmas! 🎄",
    countdownTodaySubtitle: "Wishing you the warmest, most magical holiday season.",
    countdownAfterTitle: "Hope you had a magical Christmas 🎄",
    countdownAfterSubtitle:
      "Wishing you a cozy end of December and a bright, joyful new year ahead.",
    hint: "Tap any glowing ornament for a secret birthday wish — or tap the golden star on top ✨",
    starWishTitle: "Your Brightest December Star ⭐",
    starWishMessage:
      "Being born in December means the whole world lights up with fairy lights and celebration right around your birthday. May your year shine just as brightly!",
    nextCta: "One Last Surprise 🎁",
    toggleLabelOn: "Snow On",
    toggleLabelOff: "Snow Off",
    santaDeliveryText: "Special delivery!",
    santaDefaultBubble:
      "Tap any glowing ornament and I'll read you a secret birthday wish!",
    coupleScene: {
      instruction: "Let's build a snowman together! ☃️",
      caption: "Building little snowmen, making little memories. ☃️",
      names: "Mean ♡ Yuth",
      modes: {
        auto: "Auto Build",
        manual: "Build It Myself",
      },
      autoControls: {
        pause: "Pause",
        resume: "Resume",
        skip: "Skip Step",
      },
      manualControls: {
        switchToMean: "Switch to Mean",
        switchToYuth: "Switch to Yuth",
        playingYuth: "Playing: Yuth",
        playingMean: "Playing: Mean",
        scoop: "Scoop ❄️",
        place: "Place ☃️",
        decorate: "Decorate ✨",
        moveLeft: "Walk left",
        moveRight: "Walk right",
      },
      manualHints: {
        walkToSnow: "Walk to a snow patch ← / → (or tap ground)",
        scoopSnow: "Scoop snow!",
        carryToCenter: "Carry the snowball to the center →",
        carryToCenterLeft: "← Carry the snowball to the center",
        placeBase: "Place the base snowball! (Space / Place)",
        placeMid: "Place the middle snowball! (Space / Place)",
        placeHead: "Place the snowman head! (Space / Place)",
        decorate: "Tap a decoration or press Space to dress up the snowman! ✨",
        complete: "Snowman complete! Celebrate with Cute Moment ♡",
      },
      stages: {
        collect: {
          label: "Collect Snow",
          status: "Yuth scoops fresh snow while Mean rolls a snowball.",
          cta: "Roll Bigger Snowballs",
        },
        build: {
          label: "Build Snowman",
          statusBase: "Yuth pushes the big base snowball to the center!",
          statusMid: "Mean helps stack the middle snowball on top!",
          statusHead: "Together they place the little snowman head!",
          ctaBase: "Push Base Snowball",
          ctaMid: "Stack Middle Snowball",
          ctaHead: "Place Top Snowball",
        },
        decorate: {
          label: "Decorate",
          status: "Tap each decoration to dress up your snowman together!",
          ctaAll: "Add Next Decoration",
        },
        complete: {
          label: "Finished!",
          status: "Your snowman is ready — Mean & Yuth are celebrating! ✨",
          ctaInteract: "Cute Moment ♡",
          ctaReset: "Build Again",
        },
      },
      interactions: [
        "Mean & Yuth cheer together beside their cozy snowman! ✨",
        "A warm winter lean and rosy smiles in the falling snow. ♡",
        "Yuth tosses a fluffy snow puff and makes Mean giggle! ❄️",
      ],
    },
    santaMessages: [
      "Ho ho ho! The North Pole list is official — the birthday girl born on 19/Dec/2009 takes the #1 spot for sweetest smile!",
      "Santa checked his list twice and packed extra joy, warm cocoa, and cozy December magic just for your birthday.",
      "Special North Pole birthday note: someone this kind and radiant deserves an unforgettable year ahead!",
      "Even Rudolph's nose can't outshine your bright smile. Wishing you the happiest birthday & coziest Christmas!",
      "From the sleigh above: may every secret wish you make this December come true in the most wonderful way!",
      "I packed my whole sack full of fairy lights, sweet surprises, and bright new beginnings — all addressed to you!",
    ],
    ornaments: [
      {
        id: "ornament-1",
        label: "Warmth",
        color: "#b32a3e",
        highlight: "#e86c7e",
        title: "December's Brightest Light",
        message:
          "Twinkling fairy lights and crisp winter nights feel twice as cheerful during your birthday season.",
      },
      {
        id: "ornament-2",
        label: "Joy",
        color: "#cfa15a",
        highlight: "#f7dfad",
        title: "A Year Full Of Laughter",
        message:
          "Wishing you a year overflowing with genuine laughs, happy surprises, and unforgettable memories.",
      },
      {
        id: "ornament-3",
        label: "Cozy",
        color: "#d47387",
        highlight: "#f7bfd0",
        title: "Cozy Winter Days",
        message:
          "Warm drinks, soft blankets, glowing lights, and peaceful moments — may your December feel wonderfully cozy.",
      },
      {
        id: "ornament-4",
        label: "Magic",
        color: "#9e2638",
        highlight: "#de5a6f",
        title: "Brighter Than Any Star",
        message:
          "The tree glows with golden ornaments, yet your smile still outshines every single light on it.",
      },
      {
        id: "ornament-5",
        label: "Dreams",
        color: "#c69b61",
        highlight: "#f4e1bc",
        title: "Bold New Chapters",
        message:
          "May this brand-new chapter bring exciting opportunities, sweet victories, and everything you've been wishing for.",
      },
      {
        id: "ornament-6",
        label: "Celebrate",
        color: "#c24f68",
        highlight: "#f5a9ba",
        title: "Born To Sparkle",
        message:
          "Here's to celebrating 19/Dec/2009 and the amazing person you continue to grow into every single year!",
      },
    ],
  },
};

/**
 * Determines whether the Christmas theme is active:
 * - SHOW_CHRISTMAS === false  → always off
 * - SHOW_CHRISTMAS === true   → forced on any month
 * - otherwise ("auto"/unset)  → active automatically between Dec 1 and Dec 31
 */
export function isChristmasSeasonEnabled(date = new Date()) {
  const flag = BIRTHDAY_CONFIG.CHRISTMAS?.SHOW_CHRISTMAS;
  if (flag === false) return false;
  if (flag === true) return true;
  const month = date.getMonth(); // 11 = December (0-indexed)
  const day = date.getDate();
  return month === 11 && day >= 1 && day <= 31;
}

/**
 * Determines whether the Santa Claus features are active:
 * Requires Christmas theme to be active AND SHOW_SANTA !== false.
 */
export function isSantaEnabled(date = new Date()) {
  if (!isChristmasSeasonEnabled(date)) return false;
  return BIRTHDAY_CONFIG.CHRISTMAS?.SHOW_SANTA !== false;
}
