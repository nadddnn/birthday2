/**
 * ============================================================================
 *  "A Little Journey Through Our Memories" — Personalization Config
 * ============================================================================
 *  Edit anything in this file to make this birthday surprise truly yours!
 *  - Change the secret password below (it is NEVER displayed on the website).
 *  - Replace the recipient's name, stories, dates, captions, and letter.
 *  - Drop your own photos into the `photos/` folder and update the file paths.
 * ============================================================================
 */

window.BIRTHDAY_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. SECRET ACCESS SETTINGS (Never shown anywhere on the website)
  // --------------------------------------------------------------------------
  security: {
    // Change this to your secret password (e.g., an inside joke, date, or nickname)
    password: "ourlittlejourney",
    // Set to true if uppercase/lowercase must match exactly
    caseSensitive: false,
  },

  // --------------------------------------------------------------------------
  // 2. GENERAL DETAILS & BACKGROUND MUSIC
  // --------------------------------------------------------------------------
  meta: {
    pageTitle: "A Little Journey Through Our Memories",
    recipientName: "My Favorite Person", // e.g., "Clara", "Alex", "My Love"
    senderName: "Yours Always",          // Your name or signature
  },

  music: {
    // Path to your song (starts automatically right after unlocking)
    src: "audio/our-song.mp3",
    title: "Our Song",
    // Playback volume (0.0 to 1.0)
    targetVolume: 0.85,
    // Fade-in duration in seconds when starting or restarting a loop
    fadeInSeconds: 3.0,
    // Fade-out duration in seconds before the end of the song (loops smoothly)
    fadeOutSeconds: 4.5,
    // Quick smooth fade when manually pausing/resuming
    toggleFadeSeconds: 0.8,
  },

  // --------------------------------------------------------------------------
  // 3. STAGE 1 — THE SECRET GATE
  // --------------------------------------------------------------------------
  gate: {
    eyebrow: "A Little Keepsake",
    heading: "Hey, you. Before we begin...",
    subheading:
      "I have something special prepared for you, but first, you have to unlock it.",

    // Step 1: Yes / No Quiz
    quizQuestion: "Are you ready to take a little trip down memory lane?",
    yesButton: "YES, LET'S GO!",
    noButton: "NO, I'M NOT READY.",
    noResponses: [
      "Too bad, there's no escaping this one. Try again! ♡",
      "Nice try, birthday person — you know you're curious. Try again! ♡",
      "I promise it's worth it. Just one tiny click on YES! ♡",
    ],
    yesTransitionMessage: "I knew you'd say yes ♡",

    // Step 2: Password Protection
    passwordPrompt: "One last thing... prove that you're the right person.",
    passwordPlaceholder: "Type the secret word...",
    passwordButton: "Unlock ♡",
    wrongPasswordMessage:
      "Hmm... that's not quite right. Try again, birthday person!",
    unlockSuccessMessage: "Unlocked. Welcome in ♡",
  },

  // --------------------------------------------------------------------------
  // 4. STAGE 2 — THE BEGINNING OF OUR STORY
  // --------------------------------------------------------------------------
  welcome: {
    eyebrow: "A Little Time Capsule",
    heading: "Well, look who's here!",
    subheading:
      "Every little moment has brought us here. So, let's start from the beginning.",
    buttonText: "START OUR JOURNEY →",
  },

  // --------------------------------------------------------------------------
  // 5. STAGE 3 — OUR JOURNEY (INTERACTIVE TIMELINE)
  //    Add, remove, or edit as many chapters as you like!
  // --------------------------------------------------------------------------
  journey: {
    eyebrow: "Our Memory Book",
    title: "A Little Journey Through Our Memories",
    subtitle:
      "Take your time. Every chapter holds a moment I never want to forget.",
    continueButton: "There's One More Page Waiting →",

    chapters: [
      {
        number: "CHAPTER 01",
        title: "The Beginning",
        date: "Where It All Began",
        story: [
          "Every story has a beginning. And this is where ours started...",
          "Back then, I didn't know just how much one simple hello would come to mean to me. Funny how the quietest beginnings often turn into the brightest chapters of our lives.",
        ],
        marginNote: "the very first page ♡",
        photos: [
          {
            src: "photos/memory-01.jpg",
            alt: "Two warm coffee cups in soft morning sunlight",
            caption: "where a simple hello turned into something unforgettable",
            date: "THE START",
            rotation: -2.2,
            tape: "blush",
          },
        ],
      },
      {
        number: "CHAPTER 02",
        title: "Getting to Know You",
        date: "Day by Day",
        story: [
          "Somehow, little by little, you became someone I wanted to know more about.",
          "It was in the small details — the way you laugh when something genuinely catches you off guard, the stories you tell late at night, and how effortlessly time disappears whenever we're talking.",
        ],
        marginNote: "slowly, then all at once",
        photos: [
          {
            src: "photos/memory-02.jpg",
            alt: "A sunlit blossom-lined pathway at golden hour",
            caption: "golden afternoons that always felt too short",
            date: "GOLDEN DAYS",
            rotation: 1.8,
            tape: "cream",
          },
        ],
      },
      {
        number: "CHAPTER 03",
        title: "The Little Things",
        date: "Quiet Moments",
        story: [
          "Maybe they seemed ordinary at the time, but those little moments became memories worth keeping.",
          "Shared playlists, warm drinks, random check-ins in the middle of a busy day, and quiet pauses where we didn't even need words — somehow those are the pieces I treasure most.",
        ],
        marginNote: "the sweetest kind of ordinary",
        photos: [
          {
            src: "photos/memory-03.jpg",
            alt: "Dried blush wildflowers and teacups on soft linen",
            caption: "little details tucked safely in my memory",
            date: "KEEPSAKES",
            rotation: -1.6,
            tape: "kraft",
          },
        ],
      },
      {
        number: "CHAPTER 04",
        title: "Our Favorite Memories",
        date: "Laughter & Light",
        story: [
          "A collection of moments, laughter, random conversations, and everything in between.",
          "If I could bottle up the feeling of our favorite days together — the inside jokes nobody else would understand, the spontaneous detours, and the warmth of simply being side by side — I'd keep it on my shelf forever.",
        ],
        marginNote: "my favorite highlight reel ♡",
        photos: [
          {
            src: "photos/memory-04.jpg",
            alt: "A cozy sunlit picnic blanket with wildflowers",
            caption: "sunlight, laughter, and nowhere else we'd rather be",
            date: "FAVORITE DAY",
            rotation: 2.1,
            tape: "rose",
          },
          {
            src: "photos/memory-06.jpg",
            alt: "Vintage instant camera on a soft cream blanket with fairy lights",
            caption: "capturing little pieces of time together",
            date: "SNAPSHOTS",
            rotation: -2.4,
            tape: "blush",
          },
        ],
      },
      {
        number: "CHAPTER 05",
        title: "Where We Are Today",
        date: "Right Here, Right Now",
        story: [
          "And here we are, after everything we've experienced and shared.",
          "Looking back on how far we've come only makes me more grateful for the person you are today — and even more excited for every unwritten chapter still waiting ahead of us.",
        ],
        marginNote: "and the best is still ahead ✨",
        photos: [
          {
            src: "photos/memory-05.jpg",
            alt: "Pastel twilight sky with warm glowing fairy lights",
            caption: "here's to every tomorrow we get to share",
            date: "TODAY",
            rotation: -1.4,
            tape: "cream",
          },
        ],
      },
    ],

    // Scrapbook Photo Gallery at the end of Stage 3
    gallery: {
      eyebrow: "The Scrapbook Wall",
      title: "Little Snapshots I Keep Close",
      subtitle:
        "A few frozen moments I never get tired of looking back on. Click any photo to view it up close.",
      photos: [
        {
          src: "photos/memory-01.jpg",
          alt: "Morning coffee together",
          caption: "slow mornings & warm coffee",
          date: "MEMORY 01",
          note: "The kind of calm morning I always hope to share with you.",
          rotation: -2.5,
          tape: "blush",
        },
        {
          src: "photos/memory-02.jpg",
          alt: "Walking under blossom trees",
          caption: "wandering with no rush at all",
          date: "MEMORY 02",
          note: "Every walk feels softer when you're right beside me.",
          rotation: 1.9,
          tape: "cream",
        },
        {
          src: "photos/memory-03.jpg",
          alt: "Flowers and afternoon tea",
          caption: "the quiet little things",
          date: "MEMORY 03",
          note: "Saving all the tiny, lovely details in my heart.",
          rotation: -1.4,
          tape: "kraft",
        },
        {
          src: "photos/memory-04.jpg",
          alt: "Golden hour picnic",
          caption: "chasing the golden hour",
          date: "MEMORY 04",
          note: "My favorite afternoons always look a little bit like this.",
          rotation: 2.3,
          tape: "rose",
        },
        {
          src: "photos/memory-06.jpg",
          alt: "Instant camera and fairy lights",
          caption: "frames I never want to lose",
          date: "MEMORY 05",
          note: "Every snapshot tells a story only we truly know.",
          rotation: -2.1,
          tape: "cream",
        },
        {
          src: "photos/memory-05.jpg",
          alt: "Evening sky with fairy lights",
          caption: "under soft evening lights",
          date: "MEMORY 06",
          note: "Thank you for making even ordinary evenings glow.",
          rotation: 1.5,
          tape: "blush",
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 6. STAGE 4 — A LITTLE PAUSE BEFORE THE SURPRISE
  // --------------------------------------------------------------------------
  pause: {
    eyebrow: "One Last Moment",
    heading: "Before you go...",
    subheading: "There's one more thing I want you to know.",
    envelopeTo: "For the Birthday Person",
    envelopeHint: "Tap the seal or button to open",
    buttonText: "OPEN YOUR SURPRISE ♡",
  },

  // --------------------------------------------------------------------------
  // 7. STAGE 5 — THE BIRTHDAY LETTER
  // --------------------------------------------------------------------------
  letter: {
    dateStamp: "On Your Birthday",
    heading: "Happy Birthday!",
    // If left empty, automatically uses "Dearest <recipientName>,"
    salutation: "Dearest My Favorite Person,",
    paragraphs: [
      "Today is all about celebrating you — not just another year around the sun, but the warmth, kindness, and quiet magic you bring into the world simply by being yourself.",
      "Putting this little journey together made me realize just how many of my favorite memories have you right at the center of them. From the smallest ordinary moments to the laughter that made time stand still, every piece of our story is something I hold so close to my heart.",
      "I hope this new chapter of your life brings you gentle mornings, wild joy, dreams that bloom right on time, and every bit of love you so effortlessly give to the people around you.",
      "No matter where the next year takes us, I hope you always remember how deeply cherished, admired, and loved you are — today and every single day after.",
    ],
    closing: "With all my heart, always,",
    signature: "Yours Forever ♡",
    ps: "P.S. Thank you for being my favorite memory, my favorite conversation, and my favorite person.",
    wishButtonText: "Make a Birthday Wish ✨",
    wishConfirmedText: "Your wish is floating among the stars ✨",
    revisitButtonText: "Revisit Our Memories",
    replayEnvelopeButtonText: "Fold & Open Letter Again",
  },
};
