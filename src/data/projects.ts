export interface Project {
  id: string;
  title: string;
  description: string;
  url: string;
  image: string;
  alt: string;
  buttonText: string;
  siteUrl?: string;
  siteButtonText?: string;
}

export const PROJECTS: Project[] = [

{
  id: 'amsterdammetro',
  title: 'Amsterdam Metro Live',
  description: 'A 3D, orbitable live map of Amsterdam’s GVB metro. Real trains move on real track geometry using GTFS-realtime data, with live delays, station departure boards, clickable trains, motion trails, and dark/light themes.',
  url: 'https://amsterdammetro.nl/',
  image: '/images/amsterdammetro2.webp',
  alt: '3D live Amsterdam metro map with real-time trains',
  buttonText: 'Open Amsterdam Metro Live'
},
{
  id: 'wondersandhope',
  title: 'Wonders and Hope',
  description:
    'An offline Bible app of 178 wonders and miracles, each with its passage beside the card. Read or listen with highlighted scrolling text, keep verses with colour and notes, share quote images, and browse the full World English Bible. No account, no ads, no tracking.',
  url: 'https://play.google.com/store/apps/details?id=com.raimonvibe.wonders',
  image: '/images/wonders-and-hope.webp',
  alt: 'Wonders and Hope Bible app with miracle cards and highlighted scripture',
  buttonText: 'Get it on Play Store',
  siteUrl: '/apps/wonders-and-hope',
  siteButtonText: 'App info & privacy',
},
{
  id: 'gloss',
  title: 'Gloss: Beautiful Words',
  description:
    'A lexicon of lovely language: 134 rare English words with plain-language explanations, etymology, read aloud, and a little quiz. No account, no ads, no tracking.',
  url: 'https://play.google.com/store/apps/details?id=com.raimonvibe.beautiful_words',
  image: '/images/gloss.webp',
  alt: 'Gloss, a lexicon of lovely language',
  buttonText: 'Get it on Play Store',
  siteUrl: '/apps/gloss',
  siteButtonText: 'App info & privacy',
},
{
  id: 'animal-guesses',
  title: 'Animal Guesses',
  description:
    'Free educational animal quiz for kids and families. 21 animals, photos and sounds, true/false questions. No ads, no in-app purchases.',
  url: 'https://play.google.com/store/apps/details?id=com.raimonvibe.animalguesses2',
  image: '/images/animal_guesses.webp',
  alt: 'Animal Guesses app on Google Play',
  buttonText: 'Get it on Play Store',
  siteUrl: '/apps/animal-guesses',
  siteButtonText: 'App info & privacy',
},
{
  id: 'music-guesses',
  title: 'Music Guesses',
  description:
    'Free educational music quiz for Android. Listen to instrument sounds, look at pictures, and answer true/false questions. No ads, no in-app purchases.',
  url: 'https://play.google.com/store/apps/details?id=com.raimonvibe.musicguesses',
  image: '/images/music_guesses.webp',
  alt: 'Music Guesses app on Google Play',
  buttonText: 'Get it on Play Store',
  siteUrl: '/apps/music-guesses',
  siteButtonText: 'App info & privacy',
},
  {
    id: 'periodic-table',
    title: 'The Periodic Table',
    description: 'Not just rows and columns, but a silent map of everything. Every element has a story: iron in our blood, carbon in our breath, gold in our dreams.',
    url: 'https://periodic-table-eight-swart.vercel.app/',
    image: '/images/periodic-table.png',
    alt: 'An interactive periodic table',
    buttonText: 'Visit The Periodic Table'
  },
  {
    id: 'prayer-chat',
    title: 'Prayer-Chat',
    description: 'Turns the website of a church, ministry or business into an AI chat assistant. Enter a web address and get a chatbot that answers visitors\' questions from the site\'s own content, with a fitting Bible verse if you like. Built with Java, Spring Boot and Next.js.',
    url: 'https://prayer-chat.com/',
    image: '/images/prayer-chat.webp',
    alt: 'Prayer-Chat home page: Christian AI chatbots with biblical wisdom',
    buttonText: 'Visit Prayer-Chat'
  },
  {
    id: 'open-cosmology',
    title: 'Open Cosmology',
    description: 'A free, open programme in physics and mathematics that leads to cosmology, rewritten in plain language from MIT OpenCourseWare. With interactive graphs, worked examples, quizzes, flashcards and read-aloud. No ads and no paid features.',
    url: 'https://opencosmology.eu/',
    image: '/images/open-cosmology.webp',
    alt: 'Open Cosmology home page with a diagram of the expanding universe',
    buttonText: 'Visit Open Cosmology'
  },
  {
    id: 'holy-bible-reader',
    title: 'Holy Bible Reader',
    description: 'Read the complete Old and New Testament online in the World English Bible: all 66 books and 1,189 chapters. With full-text search, read-aloud and a guided tour of key events.',
    url: 'https://bible-old-and-new-testament.vercel.app/',
    image: '/images/bible.webp',
    alt: 'Holy Bible Reader home page',
    buttonText: 'Visit Holy Bible Reader'
  },
];
