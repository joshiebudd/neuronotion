import { testimonials } from "../components/marketing/RomiTestimonials";

/*
 * All the copy for /adhd-app, in one place.
 *
 * The page uses the homepage sections in the homepage order. Only the words
 * change, so the two pages say the same thing without being near-duplicates.
 *
 * Rules for editing this file:
 *  - Written for one person with ADHD. Nothing about employers or clinics.
 *  - Only describe what the app does today. The homepage FAQ mentions phone
 *    calls from Romi and planning around energy; neither is live, so neither
 *    is here.
 *  - Study figures and user quotes are never reworded. Quotes are only reordered.
 */

export const SEO = {
  title: "ADHD App for Adults: Meet Romi, Your Personal Companion",
  description:
    "Romi is a personal ADHD app for adults. Just talk, and Romi helps you plan your day, break tasks down and feel calmer. Free for 7 days, no card needed.",
  canonical: "https://www.romiadhd.com/adhd-app",
};

export const HERO = {
  greeting: "This Is",
  headline: "Your Personal ADHD\u00a0App", // no-break space keeps "ADHD App" on one line
  subtitle:
    "Living with ADHD is hard work. Romi is the ADHD app that makes it a bit lighter. Just talk, and Romi helps you keep on top of things and feel better, both at home and at\u00a0work.",
};

export const STRUGGLES = {
  badge: "We've been there too",
  title: "ADHD can really wear you out.",
  body: "It can feel like you're putting in double the effort just to end up in the same place as everyone else. Most of your energy goes on holding your life together, so there isn't much left for anything else.",
  items: [
    { label: "Your mind won't slow down", detail: "A hundred thoughts at once, and no way to pause them." },
    { label: "You're just about coping", detail: "Everyone else seems to manage, and you're not sure how." },
    { label: "It all needs doing now", detail: "So picking one thing to start with feels impossible." },
    { label: "You go all in, then hit a wall", detail: "You can only focus when it's new, or when the deadline is today." },
    { label: "No ADHD app has ever stuck", detail: "Most of them were never really made for ADHD." },
    { label: "Good ideas slip away", detail: "They're gone before you can write them down." },
  ],
  handoff: "So we built an ADHD app that takes some of that weight off.",
};

export const HELPS = [
  {
    badge: "Plan it and do it",
    title: "Clear your head, just by talking.",
    bullets: [
      "Say what's on your mind out loud. Romi catches all of it.",
      "Tasks, events, moods, routines, notes. It all gets saved.",
      "Reminders that turn up right when you need them.",
    ],
  },
  {
    badge: "Feel calmer",
    title: "Settle yourself when it's all too much.",
    bullets: [
      "Notice you're overwhelmed before it turns into burnout.",
      "Feel steadier in minutes, with exercises made for ADHD.",
      "Romi learns what settles you, and gets better over time.",
    ],
  },
  {
    badge: "Know your patterns",
    title: "Make sense of your own ADHD.",
    titleNode: (
      <>
        Make sense of <span className="italic">your own</span> ADHD.
      </>
    ),
    bullets: [
      "Find out what's behind your good and hard days.",
      "Ask Romi about your past, and spot the patterns.",
      "Get a clearer picture of what really helps you.",
    ],
  },
  {
    badge: "Track your progress",
    title: "See the progress you've made.",
    bullets: [
      "Small changes add up, and you can see it week by week.",
      "Find out what's helping your sleep, focus and mood.",
      "See how changing one thing affects everything else.",
    ],
  },
];

export const IN_ACTION = { badgeLabel: "See how our ADHD app works" };

export const STATS = {
  badge: (
    <>
      Built on lived experience <span className="italic">and</span> science.
    </>
  ),
  headline: "ADHDers already have Romi on their side",
};

export const TESTIMONIALS = {
  badge: "Here's what people say...",
  title: "Busy, brilliant brains love Romi 💜",
  ctaLabel: "Get Romi on your side",
  // Same nine quotes, word for word, starting from a different one.
  items: [...testimonials.slice(3), ...testimonials.slice(0, 3)],
};

export const DIFFERENCE = {
  titleLine1: "Other ADHD apps have let you down.",
  titleLine2: "This one is different.",
  romiTitle: "Romi puts ADHD first:",
  romiList: [
    "Built by ADHD brains, for ADHD brains",
    "Clears away the small things that hold you up",
    "Gets to know you as you go",
    "Loves your brain exactly how it is",
  ],
  otherTitle: 'Most "ADHD-friendly" apps:',
  otherList: [
    "Made for neurotypical people, then adjusted",
    "Give you too many features and choices",
    "Only work if you keep them perfectly up to date",
    "See your ADHD as something to fix",
  ],
};

export const MISSION = {
  badge: "The people behind Romi",
  mission: "To give everyone with ADHD a fair chance to thrive.",
  bios: {
    Josh: [
      "Has ADHD himself",
      "More than 8 years in the ADHD space",
      "Building the support he never had",
    ],
    Vlad: [
      "The technical mind behind Romi",
      "Our resident Mad Scientist",
      "Plenty of personal experience with ADHD",
    ],
    "Dr James": [
      "Leading expert in adult ADHD",
      "Director of The Grove",
      "#1 bestselling ADHD author",
    ],
    "Dr Tony": [
      "Leading educator on adult ADHD",
      "Doctorate in ADHD care",
      "Former CEO of ADHD Foundation",
    ],
  },
};

export const PRICING = {
  title: "One ADHD app. One simple price.",
  subtitle: "You get everything, and you can use it as much as you like.",
  trialNote: "Free for 7 days. You don't need a card.",
  ctaLabel: "Try it free for 7 days",
  items: [
    "Talk to Romi as often as you like",
    "Full use of every AI feature",
    "AI that helps plan your day",
    "AI that helps you pick what comes first",
    "AI that splits big tasks into small ones",
    "AI journaling",
    "Your moods logged for you",
    "AI insights into your patterns",
    "Routines and protocols",
    "and the rest!",
  ],
};

export const FAQS = [
  {
    question: "What happens if I forget about it?",
    answer:
      "You probably will now and then, and that's fine. Forgetting is part of ADHD, so we planned for it. Romi is designed around how people really build habits with something digital, which gives you a much better chance of coming back than you'd have with most apps. Romi can also send you a nudge during the day, so remembering isn't all on you.",
  },
  {
    question: "I'm not great with tech. Will I find Romi hard to use?",
    answer:
      "No. If you can chat to a friend, you can use Romi. Say what's on your mind, and Romi does the rest.",
  },
  {
    question: "I give up on every ADHD app. Why would this one last?",
    answer:
      "We can't promise it will. What we can say is that we've done everything we can to make an ADHD app you'll keep using. Romi wasn't made for everyone else and then adjusted for ADHD. We spent years building it around the way ADHD brains really work.",
  },
  {
    question: "Will Romi get to know me?",
    answer:
      "Yes. The more you use it, the more Romi learns about your patterns, the way you talk and what really helps you. You don't have to change to fit the app. The app changes to fit you.",
  },
  {
    question: "I have other conditions as well as ADHD. Is Romi still for me?",
    answer:
      "Yes. ADHD is different for everyone, and it's only one part of who you are. Your personality, your preferences, and your good and bad days all count too. So Romi learns your own patterns instead of giving you the same plan as everyone else. You wouldn't be the only one, either. We've spent over 1,000 hours interviewing real people, and many of them also live with autism, OCD, dyslexia, PTSD, processing differences, anxiety and more. Romi is an ADHD app first, made with lots of different brains in mind.",
  },
  {
    question: "Does Romi work with the apps I already use?",
    answer:
      "Romi connects to Google Calendar today. Wearables and other task apps are on the way. We want Romi to fit in with what you already use, without giving you extra work.",
  },
  {
    question: "Will I get bombarded with notifications?",
    answer:
      "No. You choose how often Romi nudges you, from once a day to a few times a day, or you can turn nudges off completely. Any reminders you set on your own tasks will still come through.",
  },
  {
    question: "Does Romi work in other languages?",
    answer:
      "For now, Romi works best in English. We're working on more languages.",
  },
  {
    question: "Can Romi break big tasks down for me?",
    answer:
      "Yes, and it's one of the things Romi does best. Tell Romi about a task that feels too big, and you'll get a list of small steps, each with a rough time. If the first step still looks like too much, ask Romi to make it smaller. That way your energy goes on doing the task, not planning it.",
  },
];

export const CLOSE = {
  titleLine1: "Don't take on ADHD alone.",
  titleLine2: "Talk it through with Romi",
  subtitle: "Some days with ADHD are tough. With Romi, they get a little easier.",
  footerTagline: "The personal ADHD app for adults.",
};
