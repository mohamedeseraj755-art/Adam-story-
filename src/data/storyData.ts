export interface QuranVerse {
  ref: string;
  arabic: string;
  english: string;
}

export interface PictureItem {
  emoji: string;
  label: string;
}

export interface StoryPage {
  number: number;
  badge: string;
  title: string;
  body: string;
  verse?: QuranVerse;
  verse2?: QuranVerse;
  verse3?: QuranVerse;
  pictures: PictureItem[];
  talkWithMum: string;
  image?: string;
  imageAlt: string;
  sceneType?: 'angels_light' | 'honor_crown' | 'pride_warning' | 'fire_clay' | 'leaving_path' | 'whisper_leaves';
}

export interface SurahItem {
  en: string;
  ar: string;
}

export interface CardQuestion {
  q: string;
  options: string[];
  correct: number; // 0-based
  explain: string;
}

export interface OrderItem {
  id: number;
  emoji: string;
  title: string;
  desc: string;
}

export interface QuizQuestion {
  emoji: string;
  q: string;
  options: string[];
  correct: number; // 0-based
  explain: string;
}

export interface MemoryCardItem {
  pairId: number;
  text: string;
  icon: string;
}

export interface KhalifahCard {
  emoji: string;
  text: string;
  good: boolean;
  msg: string;
}

export interface ShieldDistraction {
  bad: string;
  good: string;
}

export interface SpeakerRound {
  badge: string;
  arabic: string;
  clue: string;
  speaker: 'Allah' | 'Iblis';
  explain: string;
}

export interface HumilityPairItem {
  pairId: number;
  type: 'pride' | 'humble';
  text: string;
  badge: string;
}

export interface ConveyorCard {
  emoji: string;
  text: string;
  type: 'whisper' | 'guidance';
  msg: string;
}

export interface DuaBlock {
  step: number;
  en: string;
  ar: string;
}

export interface VocabCard {
  emoji: string;
  word: string;
  arabic: string;
  meaning: string;
}

export interface HomeworkItem {
  id: number;
  question: string;
  answer: string;
}

export const STORY_IMAGES = {
  coverGarden: '/src/assets/images/cover_storybook_garden_1798145248888.jpg',
  quranLantern: '/src/assets/images/quran_lantern_desk_1798145249956.jpg',
  clayVessel: '/src/assets/images/clay_vessel_nature_1798145249399.jpg',
  forbiddenTree: '/src/assets/images/forbidden_tree_boundary_1798145251570.jpg',
  forgivenessSky: '/src/assets/images/forgiveness_mercy_sky_1798145251343.jpg',
  earthCompass: '/src/assets/images/earth_compass_path_1798145249539.jpg',
} as const;

export const storyPages: StoryPage[] = [
  {
    number: 1,
    badge: 'Introduction',
    title: 'A Special Story in 7 Surahs',
    body: 'The story of Prophet Adam (AS) —the father of all human beings—is told in the Noble Quran in 7 different Surahs . Together, these 7 places fit like puzzle pieces to tell one complete, clear story filled with great lessons for us!',
    pictures: [
      { emoji: '📖', label: 'The Quran' },
      { emoji: '7️⃣', label: 'Seven Surahs' },
      { emoji: '🧩', label: 'One story' },
    ],
    talkWithMum: 'What do you already know about Prophet Adam (AS)?',
    image: STORY_IMAGES.quranLantern,
    imageAlt: 'An open gilded book on a carved wooden stand beside a glowing brass lantern beneath seven shining stars.',
  },
  {
    number: 2,
    badge: 'Part 1',
    title: 'News of a Caretaker (Khalifah)',
    body: 'Allah told the angels about a brand-new creation who would live on Earth: Prophet Adam (AS) . Allah informed the angels that He would place a Khalifah (caretaker) on the Earth to take care of it, set its affairs right, and make things good.',
    verse: {
      ref: 'Surah Al-Baqarah: 30 • سورة البقرة: 30',
      arabic: '﴿ وإذ قال ربك للملائكة إني جاعل في الأرض خليفة ﴾',
      english: '"And when your Lord said to the angels: Indeed, I will make upon the earth a caretaker (Khalifah)."',
    },
    pictures: [
      { emoji: '✨', label: 'Allah tells the angels' },
      { emoji: '🌍', label: 'The Earth' },
      { emoji: '🌱', label: 'Taking care' },
    ],
    talkWithMum: 'How can you take care of the Earth at home today?',
    sceneType: 'angels_light',
    imageAlt: 'A luminous golden starlit sky shining softly over a peaceful green Earth and growing sprout.',
  },
  {
    number: 3,
    badge: 'Part 2',
    title: 'Created From Clay (Tin)',
    body: 'Next, Allah announced to the angels what this new human being would be created from. The Noble Quran tells us clearly that Allah created Prophet Adam (AS) from clay (Tin) .',
    verse: {
      ref: 'Surah Sad: 71 • سورة ص: 71',
      arabic: '﴿ إذ قال ربك للملائكة إني خالق بشرا من طين ﴾',
      english: '"When your Lord said to the angels: Indeed, I am going to create a human being from clay."',
    },
    verse2: {
      ref: 'Surah Al-Hijr: 28 • سورة الحجر: 28',
      arabic: '﴿ وإذ قال ربك للملائكة إني خالق بشرا من صلصال من حمإ مسنون ﴾',
      english: '"And when your Lord said to the angels: I will create a human being out of clay from molded earth."',
    },
    pictures: [
      { emoji: '🟤', label: 'Clay' },
      { emoji: '🏺', label: 'Shaped clay' },
      { emoji: '🌱', label: 'A new creation' },
    ],
    talkWithMum: 'Look around: what did Allah create that you love?',
    image: STORY_IMAGES.clayVessel,
    imageAlt: 'Natural brown clay, a handmade earthenware jar and bowl, and a tiny green sprout on stone.',
  },
  {
    number: 4,
    badge: 'Part 3',
    title: 'Allah Honored Prophet Adam (AS)',
    body: 'To celebrate this brand-new creation and show how honored and special Prophet Adam (AS) was, Allah commanded the angels to bow down (Sujood) to him. This command to bow down to Prophet Adam (AS) is repeated in 7 places in the Noble Quran—showing the great honor and respect Allah gave him!',
    verse: {
      ref: 'Surah Al-Baqarah: 34 • سورة البقرة: 34',
      arabic: '﴿ وإذ قلنا للملائكة اسجدوا لآدم ﴾',
      english: '"And when We said to the angels: Bow down to Adam."',
    },
    pictures: [
      { emoji: '🌟', label: 'Honor' },
      { emoji: '✨', label: 'The angels obey' },
      { emoji: '🤲', label: 'Obeying Allah' },
    ],
    talkWithMum: 'How do we show that we obey Allah?',
    sceneType: 'honor_crown',
    imageAlt: 'Seven glowing golden geometric stars arranged around a radiant emblem of honor.',
  },
  {
    number: 5,
    badge: 'Part 4',
    title: 'Iblis Refused Because of His Arrogance',
    body: 'In all 7 places where Allah commanded the angels to bow down to Prophet Adam (AS), the angels obeyed—except Iblis , who refused! Why did Iblis refuse? He refused because of his arrogance (Kibr)! He was proud, disobeyed Allah\'s command, and became one of the disbelievers.',
    verse: {
      ref: 'Surah Al-Baqarah: 34 • سورة البقرة: 34',
      arabic: '﴿ إلا إبليس أبى واستكبر وكان من الكافرين ﴾',
      english: '"Except Iblis; he refused and was arrogant and became of the disbelievers."',
    },
    verse2: {
      ref: 'Surah Al-A\'raf: 11 • سورة الأعراف: 11',
      arabic: '﴿ فسجدوا إلا إبليس لم يكن من الساجدين ﴾',
      english: '"So they bowed down, except Iblis. He was not of those who bowed down."',
    },
    pictures: [
      { emoji: '✅', label: 'Angels obeyed' },
      { emoji: '🚫', label: 'Iblis refused' },
      { emoji: '⚠️', label: 'Pride' },
    ],
    talkWithMum: 'What can we say or do when we feel proud?',
    sceneType: 'pride_warning',
    imageAlt: 'A calm balance scale contrasting obedience in emerald light with a tilted pride symbol.',
  },
  {
    number: 6,
    badge: 'Part 4 (Continued)',
    title: 'Iblis\'s Weak Excuse',
    body: 'When Iblis refused to bow down, he gave a very weak excuse . Because of his arrogance, he claimed he was better than Prophet Adam (AS) because Allah created him from fire and created Prophet Adam (AS) from clay.',
    verse: {
      ref: 'Surah Al-A\'raf: 12 • سورة الأعراف: 12',
      arabic: '﴿ أنا خير منه خلقتني من نار وخلقته من طين ﴾',
      english: '"I am better than him. You created me from fire and created him from clay."',
    },
    verse2: {
      ref: 'Surah Al-Hijr: 33 • سورة الحجر: 33',
      arabic: '﴿ لم أكن لأسجد لبشر خلقته من صلصال من حمإ مسنون ﴾',
      english: '"Never would I bow down to a human whom You created out of clay from molded earth."',
    },
    pictures: [
      { emoji: '🔥', label: 'Fire' },
      { emoji: '🟤', label: 'Clay' },
      { emoji: '❌', label: 'A weak excuse' },
    ],
    talkWithMum: 'Why is it wrong to think we are better than others?',
    sceneType: 'fire_clay',
    imageAlt: 'A symbolic storybook panel contrasting a flickering flame with steady earth clay and a growing green leaf.',
  },
  {
    number: 7,
    badge: 'Part 5',
    title: 'Part 5: Saying No & Staying Strong',
    body: 'What happened after Iblis refused to obey Allah ✨ سورة الأعراف: 13 • Surah Al-A\'raf: 13 ﴿ قال فاهبط منها فما يكون لك أن تتكبر فيها فاخرج إنك من الصاغرين ﴾ Because Iblis was too proud to obey, Allah told him to leave Paradise. Pride doesn\'t belong where everyone loves and obeys Allah. ⚠️ سورة الأعراف: 16 • Surah Al-A\'raf: 16 ﴿ قال فبما أغويتني لأقعدن لهم صراطك المستقيم ﴾ Iblis didn\'t accept his choice and said he would try to distract humans on the straight path. 🛡️ سورة الحجر: 42 • Surah Al-Hijr: 42 ﴿ إن عبادي ليس لك عليهم سلطان إلا من اتبعك من الغاوين ﴾ Allah gave us good news: Iblis has no power to force people who care about Allah. He can only whisper to those who choose to listen.',
    pictures: [
      { emoji: '🚪', label: 'Iblis must leave' },
      { emoji: '💨', label: 'Whispers' },
      { emoji: '🛡️', label: 'Allah protects' },
    ],
    talkWithMum: 'What helps you say no to a bad idea?',
    sceneType: 'leaving_path',
    imageAlt: 'A radiant protective emerald shield standing firm along a straight stone path.',
  },
  {
    number: 8,
    badge: 'Card 8 • Part 6',
    title: 'Allah\'s Loving Warning',
    body: 'Before anything happened in Paradise, Allah lovingly warned Prophet Adam (AS) and his wife about Iblis. 💡 What Does This Verse Mean? 1. "Indeed, this is an enemy to you and to your wife": Allah told them clearly that Iblis is their enemy and does not want what is good for them. 2. "Do not let him get you out of Paradise, or you will have a hard time": In Paradise, life was peaceful and easy. Allah warned them not to listen to Iblis so they wouldn\'t lose Paradise and face hard trouble.',
    verse: {
      ref: 'Surah Taha: 117 • سورة طه: 117',
      arabic: '﴿ فقلنا يا آدم إن هذا عدو لك ولزوجك فلا يخرجنكما من الجنة فتشقى ﴾',
      english: '"So We said: O Adam, indeed this is an enemy to you and to your wife. Do not let him get you both out of Paradise, or you will have a hard time."',
    },
    pictures: [
      { emoji: '🌳', label: 'Paradise' },
      { emoji: '⚠️', label: 'A warning' },
      { emoji: '🛡️', label: 'Stay safe' },
    ],
    talkWithMum: 'Who gives you loving warnings to keep you safe?',
    image: STORY_IMAGES.coverGarden,
    imageAlt: 'A serene lush botanical garden archway with glowing lantern and fountain.',
  },
  {
    number: 9,
    badge: 'Card 9 • Part 7',
    title: 'Do Not Even Go Near the Tree',
    body: 'In Paradise, Allah let Prophet Adam (AS) and his wife enjoy everything—except one special tree. 💡 What Does This Verse Mean? 1. "Do not even come near this tree": Notice Allah did not only say "don\'t eat from it"—Allah said "don\'t even go near it!" Just getting close to something wrong can make it easy to fall into a mistake. 2. "Or you will be among those who do wrong": Staying far away from temptation early keeps us safe and helps us obey Allah!',
    verse: {
      ref: 'Surah Al-Baqarah: 35 • سورة البقرة: 35',
      arabic: '﴿ ولا تقربا هذه الشجرة فتكونا من الظالمين ﴾',
      english: '"And do not even come near this tree, or you will be among those who do wrong."',
    },
    pictures: [
      { emoji: '🌳', label: 'The tree' },
      { emoji: '🚧', label: 'Do not go near' },
      { emoji: '👣', label: 'Step away' },
    ],
    talkWithMum: 'What should we stay far away from?',
    image: STORY_IMAGES.forbiddenTree,
    imageAlt: 'A stone border pathway clearly separating a wildflower meadow from a distant glowing orchard tree across a stream.',
  },
  {
    number: 10,
    badge: 'Card 10 • Part 8',
    title: 'Iblis\'s Whisper & The Mistake',
    body: 'Iblis did not leave them alone—he came with tricky whispers to tempt them. 💡 What Do These Verses Mean? 1. "Shaytan whispered to him...": Iblis whispered big, tricky promises to Prophet Adam (AS)—about a tree of living forever and a kingdom that never ends . 2. "So they ate from it...": Prophet Adam (AS) forgot Allah\'s warning and ate from the tree with his wife. 3. "...covered themselves with leaves from Paradise": Right away, they felt shy and began covering themselves with leaves from Paradise , realizing they had disobeyed Allah.',
    verse: {
      ref: 'Surah Taha: 120–121 • سورة طه: 120–121',
      arabic: '﴿ فوسوس إليه الشيطان قال يا آدم هل أدلك على شجرة الخلد وملك لا يبلى * فأكلا منها فبدت لهما سوآتهما وطفقا يخصفان عليهما من ورق الجنة وعصى آدم ربه فغوى ﴾',
      english: '"Then Shaytan whispered to him, saying: O Adam, shall I show you the tree of living forever and a kingdom that never ends? So they ate from it, felt shy, and began covering themselves with leaves from Paradise—and Adam disobeyed his Lord and made a mistake."',
    },
    pictures: [
      { emoji: '💨', label: 'A whisper' },
      { emoji: '🌳', label: 'The mistake' },
      { emoji: '🍃', label: 'Leaves' },
    ],
    talkWithMum: 'What can you do when someone asks you to do something wrong?',
    sceneType: 'whisper_leaves',
    imageAlt: 'Gentle floating green garden leaves drifting away from wispy grey whisper clouds.',
  },
  {
    number: 11,
    badge: 'Card 11 • Part 9',
    title: 'Saying Sorry & Allah\'s Forgiveness',
    body: 'When we make a mistake, what should we do? Prophet Adam (AS) and his wife show us the best way! 💡 What Do These Verses Mean? 1. Allah reminded them (Al-A\'raf: 22): Allah called to them and reminded them that He had forbidden that tree and warned them Shaytan is a clear enemy. 2. They said sorry right away (Al-A\'raf: 23): Instead of hiding or blaming others, they said: "Our Lord, we wronged ourselves! Please forgive us and have mercy on us." 3. Allah forgave & guided them (Al-Baqarah: 37 & Taha: 122): Allah taught Adam (AS) words of repentance, accepted his apology, and guided him—because Allah is At-Tawwab (Most Forgiving) and Ar-Rahim (Most Merciful) !',
    verse: {
      ref: 'Surah Al-A\'raf: 22–23 • سورة الأعراف: 22–23',
      arabic: '﴿ وناداهما ربهما ألم أنهكما عن تلكما الشجرة وأقل لكما إن الشيطان لكما عدو مبين * قالا ربنا ظلمنا أنفسنا وإن لم تغفر لنا وترحمنا لنكونن من الخاسرين ﴾',
      english: '"Their Lord called to them: Did I not forbid you from that tree and tell you that Shaytan is a clear enemy to you? They said: Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy on us, we will surely be among the losers."',
    },
    verse2: {
      ref: 'Surah Al-Baqarah: 37 • سورة البقرة: 37',
      arabic: '﴿ فتلقى آدم من ربه كلمات فتاب عليه إنه هو التواب الرحيم ﴾',
      english: '"Then Adam received words from his Lord, and Allah forgave him. Indeed, He is the Most Forgiving, the Most Merciful."',
    },
    verse3: {
      ref: 'Surah Taha: 122 • سورة طه: 122',
      arabic: '﴿ ثم اجتباه ربه فتاب عليه وهدى ﴾',
      english: '"Then his Lord chose him, accepted his repentance, and guided him."',
    },
    pictures: [
      { emoji: '🤲', label: 'Asking Allah' },
      { emoji: '💚', label: 'Forgiveness' },
      { emoji: '🌧️', label: 'Mercy' },
    ],
    talkWithMum: 'Can each of us say a time we said sorry?',
    image: STORY_IMAGES.forgivenessSky,
    imageAlt: 'Gentle raindrops falling on fresh green leaves and jasmine blossoms with golden sunbeams and a soft rainbow mist.',
  },
  {
    number: 12,
    badge: 'Card 12 • Part 10',
    title: 'Moving to Earth With Allah\'s Guidance',
    body: 'Next, Prophet Adam (AS) and his wife moved down from Paradise to begin human life on Earth . 💡 What Does This Verse Mean? 1. "Go down from it, all of you, as enemies to one another": They moved to live on Earth, and Allah reminded them to always watch out because Iblis stays an enemy to humans. 2. "Whoever follows My guidance will not get lost and will not be unhappy": Allah gave us a clear map: follow Allah\'s guidance (Huda) , and you will stay on the right path and never get lost! ✨ Big Lesson: Across the whole story, truth and goodness stand against whispers and tricks—and coming back to Allah always opens the door!',
    verse: {
      ref: 'Surah Taha: 123 • سورة طه: 123',
      arabic: '﴿ قال اهبطا منها جميعا بعضكم لبعض عدو فإما يأتينكم مني هدى فمن اتبع هداي فلا يضل ولا يشقى ﴾',
      english: '"He said: Go down from it, all of you, as enemies to one another. When guidance comes to you from Me, whoever follows My guidance will not get lost and will not be unhappy."',
    },
    pictures: [
      { emoji: '🌍', label: 'Life on Earth' },
      { emoji: '🧭', label: 'Guidance' },
      { emoji: '🛤️', label: 'Straight path' },
    ],
    talkWithMum: 'What is one thing we will do to follow Allah’s guidance?',
    image: STORY_IMAGES.earthCompass,
    imageAlt: 'A sunlit straight stone path leading across green hills with a vintage brass compass in the wildflowers.',
  },
];

export const surahsList: SurahItem[] = [
  { en: 'Al-Baqarah', ar: 'البقرة' },
  { en: "Al-A'raf", ar: 'الأعراف' },
  { en: 'Al-Hijr', ar: 'الحِجر' },
  { en: 'Al-Isra', ar: 'الإسراء' },
  { en: 'Taha', ar: 'طه' },
  { en: 'Al-Kahf', ar: 'الكهف' },
  { en: 'Sad', ar: 'ص' },
];

/** Keyed by story page number (8..12) */
export const cardQuestionsData: Record<number, CardQuestion[]> = {
  8: [
    {
      q: '1. Who did Allah warn Prophet Adam (AS) and his wife about?',
      options: ['The Angels', 'Iblis, their enemy', 'A cloud'],
      correct: 1,
      explain: 'Yes! Allah warned them clearly that Iblis is an enemy to both of them.',
    },
    {
      q: '2. Why did Allah give them this loving warning?',
      options: ['So they stay safe in Paradise and do not face hard trouble', 'So they go to sleep', 'To start a race'],
      correct: 0,
      explain: 'Right! Allah warned them so Iblis would not get them out of Paradise into hard trouble.',
    },
  ],
  9: [
    {
      q: '1. What did Allah tell Prophet Adam (AS) and his wife about that one tree?',
      options: ['Climb it', 'Do not even go near it', 'Sit under it'],
      correct: 1,
      explain: 'Correct! Allah said "do not even go near" that tree.',
    },
    {
      q: '2. Why did Allah say "do not even go near it" instead of only "do not eat"?',
      options: ['Because just getting close can lead us into a mistake!', 'Because the tree was too tall', 'Because it was raining'],
      correct: 0,
      explain: 'Smart! Staying far away from something forbidden early keeps us safe!',
    },
  ],
  10: [
    {
      q: '1. How did Iblis trick Prophet Adam (AS)?',
      options: ['He whispered big promises like "living forever!"', 'He shouted loudly', 'He gave him a book'],
      correct: 0,
      explain: 'Yes! Iblis whispered tricky promises about living forever and a kingdom that never ends.',
    },
    {
      q: '2. What did Prophet Adam (AS) and his wife use to cover themselves when they felt shy?',
      options: ['Sand', 'Leaves from Paradise', 'Snow'],
      correct: 1,
      explain: 'Right! They began covering themselves with leaves from Paradise.',
    },
  ],
  11: [
    {
      q: '1. What did Prophet Adam (AS) and his wife do after they realized their mistake?',
      options: ['They hid and blamed others', 'They said sorry and asked Allah to forgive them and have mercy', 'They ran away'],
      correct: 1,
      explain: 'MashaAllah! They turned right back to Allah and asked for His forgiveness and mercy.',
    },
    {
      q: "2. What do Allah's beautiful names At-Tawwab and Ar-Rahim mean?",
      options: ['The Most Forgiving and the Most Merciful', 'The Fastest and Tallest', 'The Quietest'],
      correct: 0,
      explain: 'Yes! Allah is At-Tawwab (Most Forgiving) and Ar-Rahim (Most Merciful), and He forgave and guided them!',
    },
  ],
  12: [
    {
      q: '1. Where did Allah tell Prophet Adam (AS) and his wife to move and live next?',
      options: ['On the Moon', 'On Earth', 'In the clouds'],
      correct: 1,
      explain: 'Correct! They moved down from Paradise to live on Earth.',
    },
    {
      q: '2. What did Allah promise to anyone who follows His guidance (Huda)?',
      options: ['They will never get lost and will not be unhappy', 'They will never sleep', 'They will fly'],
      correct: 0,
      explain: "Awesome! Following Allah's guidance keeps us safe, guided, and happy!",
    },
  ],
};

export const orderItemsMaster: OrderItem[] = [
  { id: 1, emoji: '🌍', title: 'News of a Khalifah', desc: 'Allah tells the angels He will put a caretaker on Earth.' },
  { id: 2, emoji: '🟤', title: 'Created from Clay', desc: 'Allah creates Prophet Adam (AS) from clay (Tin).' },
  { id: 3, emoji: '🚫', title: 'Angels Bow & Iblis Refuses', desc: 'The angels bow to honor Adam, but Iblis refuses out of arrogance and leaves Paradise.' },
  { id: 4, emoji: '🌳', title: 'Warning About the Tree', desc: 'Allah warns Adam and his wife not to go near the tree, and Iblis whispers to them.' },
  { id: 5, emoji: '💚', title: 'Saying Sorry & Forgiveness', desc: 'Adam and his wife ask Allah for forgiveness, and Allah forgives and guides them.' },
  { id: 6, emoji: '🧭', title: 'Guidance on Earth', desc: "They move to Earth with Allah's promise: follow His guidance and you won't get lost." },
];

export const quizQuestions: QuizQuestion[] = [
  {
    emoji: '👨‍👩‍👧‍👦',
    q: 'Who is the father of all human beings (أبو البشر)?',
    options: ['Prophet Adam (AS)', 'The Angels', 'A Tree', 'The Sun'],
    correct: 0,
    explain: 'Yes! Prophet Adam (AS) is the father of all human beings.',
  },
  {
    emoji: '🌍',
    q: 'What did Allah tell the angels He would place on Earth?',
    options: ['A Giant Mountain', 'A Khalifah (caretaker)', 'A River', 'A Star'],
    correct: 1,
    explain: 'Correct! Allah said He is placing a Khalifah (caretaker) on the Earth.',
  },
  {
    emoji: '🤝',
    q: 'What does a Khalifah do on the Earth?',
    options: ['Sleeps all day', 'Takes care of it and makes things good', 'Hides away', 'Breaks things'],
    correct: 1,
    explain: 'That is right! A Khalifah takes care of the Earth, sets its affairs right, and makes things good.',
  },
  {
    emoji: '🟤',
    q: 'What did Allah create Prophet Adam (AS) from?',
    options: ['Water', 'Wood', 'Clay (Tin)', 'Gold'],
    correct: 2,
    explain: 'Awesome! The Noble Quran tells us Allah created Prophet Adam (AS) from clay (Tin).',
  },
  {
    emoji: '✨',
    q: 'Why did Allah command the angels to bow down to Prophet Adam (AS)?',
    options: ['To play a game', 'To celebrate and show great honor for him', 'Because it was nighttime', 'To build a house'],
    correct: 1,
    explain: 'Yes! It showed the great celebration, honor, and respect for this new creation.',
  },
  {
    emoji: '📖',
    q: 'In how many places in the Noble Quran is the story of Prophet Adam (AS) and the command to bow down mentioned?',
    options: ['2 places', '4 places', '7 places', '1 place'],
    correct: 2,
    explain: 'MashaAllah! It is mentioned in 7 Surahs in the Noble Quran!',
  },
  {
    emoji: '🚫',
    q: 'Who refused to bow down to Prophet Adam (AS)?',
    options: ['The Angels', 'Iblis', 'The Trees', 'The Clouds'],
    correct: 1,
    explain: 'Correct! All the angels bowed down, except Iblis, who refused.',
  },
  {
    emoji: '⚠️',
    q: 'Why did Iblis refuse to obey Allah and bow down?',
    options: ['Because of his arrogance (Kibr)', 'Because he was tired', 'Because he did not know', 'Because he was busy'],
    correct: 0,
    explain: 'Yes! Iblis refused because of his arrogance (Kibr), and he became one of the disbelievers.',
  },
  {
    emoji: '🔥',
    q: 'What weak excuse did Iblis give for not bowing down?',
    options: ['"I am too small"', '"I am better than him; You created me from fire and him from clay"', '"It is raining"', '"I want to play"'],
    correct: 1,
    explain: 'Right! Iblis proudly said he was better because he was created from fire and Adam from clay—a weak excuse!',
  },
  {
    emoji: '🚪',
    q: 'Because Iblis was too proud to obey, what did Allah tell him to do?',
    options: ['Stay in Paradise', 'Leave Paradise', 'Take a nap', 'Build a wall'],
    correct: 1,
    explain: "Yes! Allah told Iblis to leave Paradise. Pride doesn't belong where everyone loves and obeys Allah.",
  },
  {
    emoji: '🛤️',
    q: 'After being told to leave Paradise, what did Iblis say he would try to do?',
    options: ['Help people be kind', 'Try to distract humans on the straight path', 'Say sorry right away', 'Go to sleep'],
    correct: 1,
    explain: "Correct! Iblis didn't accept his choice and said he would try to distract humans on the straight path.",
  },
  {
    emoji: '🛡️',
    q: 'What good news did Allah give us about Iblis in Surah Al-Hijr (42)?',
    options: ['Iblis can force everyone', 'Iblis has no power to force people who care about Allah', 'Iblis is stronger than angels', 'Nobody can say no'],
    correct: 1,
    explain: 'MashaAllah! Iblis has no power to force people who care about Allah—he can only whisper to those who choose to listen!',
  },
  {
    emoji: '🚧',
    q: 'What did Allah tell Adam and his wife about the special tree in Paradise?',
    options: ['Climb to the top of it', 'Do not even go near that tree', 'Pick one leaf every day', 'Sleep under it'],
    correct: 1,
    explain: 'Yes! Allah said "don\'t even go near" the tree. Staying away from temptation early keeps us safe!',
  },
  {
    emoji: '💚',
    q: 'What did Adam and his wife do after making a mistake?',
    options: ['Blamed someone else', 'Hid forever', 'Said sorry and asked Allah to forgive them', 'Got angry'],
    correct: 2,
    explain: 'MashaAllah! They asked Allah for forgiveness and mercy, and Allah accepted their repentance and guided them!',
  },
  {
    emoji: '🧭',
    q: 'What clear promise did Allah give when they moved to Earth?',
    options: ["Follow Allah's guidance and you will not get lost or stay unhappy", 'Never look at the sky', 'Forget everything', 'Listen to whispers'],
    correct: 0,
    explain: "Awesome! Following Allah's guidance keeps us safe, guided, and happy.",
  },
];

export const memoryPairsMaster: MemoryCardItem[] = [
  { pairId: 1, text: 'Prophet Adam (AS)', icon: '🌟' },
  { pairId: 1, text: 'Father of all humans', icon: '👨‍👩‍👧‍👦' },
  { pairId: 2, text: 'Khalifah', icon: '🌍' },
  { pairId: 2, text: 'Caretaker of Earth', icon: '🌱' },
  { pairId: 3, text: 'Tin (طين)', icon: '🟤' },
  { pairId: 3, text: 'Clay', icon: '🏺' },
  { pairId: 4, text: 'Sujood', icon: '✨' },
  { pairId: 4, text: 'Great honor & respect', icon: '🏅' },
  { pairId: 5, text: '7 Surahs', icon: '📖' },
  { pairId: 5, text: 'Places in the Quran', icon: '⭐' },
  { pairId: 6, text: "Al-Mala'ikah", icon: '💫' },
  { pairId: 6, text: 'The Angels', icon: '🌙' },
  { pairId: 7, text: 'Iblis', icon: '🚫' },
  { pairId: 7, text: 'Refused to bow down', icon: '❌' },
  { pairId: 8, text: 'Kibr (Arrogance)', icon: '⚠️' },
  { pairId: 8, text: 'Thinking "I am better"', icon: '🔥' },
];

export const khalifahCards: KhalifahCard[] = [
  { emoji: '🌱', text: 'Watering a plant and taking care of nature', good: true, msg: 'Yes! Taking care of plants makes the Earth better.' },
  { emoji: '🗑️', text: 'Throwing trash on the ground at the park', good: false, msg: 'Right! A good Khalifah keeps the Earth clean.' },
  { emoji: '🧹', text: 'Helping clean up and keeping things neat', good: true, msg: 'Awesome! Keeping things clean and right is being a good Khalifah.' },
  { emoji: '💧', text: 'Leaving the water tap running and wasting water', good: false, msg: 'Correct! We take care of the Earth by not wasting water.' },
  { emoji: '🤝', text: 'Being kind and helping others around you', good: true, msg: 'MashaAllah! Spreading goodness makes the Earth a better place.' },
  { emoji: '🐦', text: 'Being gentle and kind to animals', good: true, msg: 'Yes! A good Khalifah cares for all creatures on Earth.' },
];

export const shieldDistractions: ShieldDistraction[] = [
  { bad: 'Interrupting', good: 'Take turns' },
  { bad: 'Blaming Others', good: 'Say sorry' },
  { bad: 'Bragging', good: 'Stay humble' },
  { bad: 'Not Sharing', good: "Let's share" },
  { bad: 'Saying "I\'m Better"', good: 'Be kind' },
  { bad: 'Being Rude', good: 'Kind words' },
];

export const speakerRounds: SpeakerRound[] = [
  {
    badge: "Surah Al-A'raf: 13",
    arabic: '﴿ قال فاهبط منها فما يكون لك أن تتكبر فيها فاخرج إنك من الصاغرين ﴾',
    clue: 'Clue: "Leave Paradise! Pride doesn\'t belong where everyone loves and obeys Allah.',
    speaker: 'Allah',
    explain: 'Yes! Allah told Iblis to leave Paradise because he was too proud to obey.',
  },
  {
    badge: "Surah Al-A'raf: 16",
    arabic: '﴿ قال فبما أغويتني لأقعدن لهم صراطك المستقيم ﴾',
    clue: 'Clue: "I will try to distract humans on the straight path."',
    speaker: 'Iblis',
    explain: "Right! Iblis didn't accept his choice and said he would try to distract humans.",
  },
  {
    badge: 'Surah Al-Hijr: 42',
    arabic: '﴿ إن عبادي ليس لك عليهم سلطان إلا من اتبعك من الغاوين ﴾',
    clue: 'Clue: "You have no power to force people who care about Allah!"',
    speaker: 'Allah',
    explain: 'MashaAllah! Allah gave us this wonderful good news in Surah Al-Hijr: 42.',
  },
];

export const humilityPairsMaster: HumilityPairItem[] = [
  { pairId: 1, type: 'pride', text: '"I\'m better than everyone"', badge: '🌟' },
  { pairId: 1, type: 'humble', text: '"Everyone is special"', badge: '🌟' },
  { pairId: 2, type: 'pride', text: '"Mine! You can\'t play"', badge: '🤝' },
  { pairId: 2, type: 'humble', text: '"Let\'s share"', badge: '🤝' },
  { pairId: 3, type: 'pride', text: '"It\'s all your fault!"', badge: '💛' },
  { pairId: 3, type: 'humble', text: '"I\'m sorry, let\'s fix it"', badge: '💛' },
  { pairId: 4, type: 'pride', text: '"I won\'t listen"', badge: '🏅' },
  { pairId: 4, type: 'humble', text: '"I will listen and obey"', badge: '🏅' },
];

export const conveyorCards: ConveyorCard[] = [
  { emoji: '🤫', text: '"Forever secret! Just take a bite!"', type: 'whisper', msg: 'Tricky Whisper! Iblis made big fake promises (Taha: 120).' },
  { emoji: '💚', text: 'Say sorry & ask Allah for mercy', type: 'guidance', msg: 'Safe Guidance! Coming back to Allah opens the door to forgiveness.' },
  { emoji: '👉', text: '"Blame your friend instead of saying sorry!"', type: 'whisper', msg: 'Tricky Whisper! Good Muslims own up to mistakes instead of blaming others.' },
  { emoji: '🧭', text: "Follow Allah's guidance on Earth", type: 'guidance', msg: "Safe Guidance! Follow Allah's guidance and you won't get lost (Taha: 123)." },
  { emoji: '🚧', text: 'Stay far away from trouble early', type: 'guidance', msg: "Safe Guidance! Don't even go near what Allah warned against (Al-Baqarah: 35)." },
  { emoji: '👀', text: '"Go closer to the forbidden tree—just peek!"', type: 'whisper', msg: 'Tricky Whisper! Getting close to temptation leads to mistakes.' },
  { emoji: '🤲', text: 'Ask Allah: "Our Lord, forgive us!"', type: 'guidance', msg: 'Safe Guidance! Allah is At-Tawwab—the Most Forgiving!' },
  { emoji: '🙈', text: '"Hide your mistake and never ask forgiveness"', type: 'whisper', msg: 'Tricky Whisper! Never give up—always return to Allah.' },
];

export const duaBlocksMaster: DuaBlock[] = [
  { step: 0, en: 'Our Lord,', ar: 'رَبَّنَا' },
  { step: 1, en: 'we wronged ourselves,', ar: 'ظَلَمْنَا أَنفُسَنَا' },
  { step: 2, en: 'and if You do not forgive us', ar: 'وَإِن لَّمْ تَغْفِرْ لَنَا' },
  { step: 3, en: 'and have mercy on us,', ar: 'وَتَرْحَمْنَا' },
  { step: 4, en: 'we will surely be among the losers.', ar: 'لَنَكُونَنَّ مِنَ الْخَاسِرِينَ' },
];

export const vocabCards: VocabCard[] = [
  { emoji: '🌟', word: 'Prophet Adam (AS)', arabic: 'آدَم عليه السلام', meaning: 'The father of all human beings, created by Allah.' },
  { emoji: '🌍', word: 'Khalifah', arabic: 'خَلِيفَة', meaning: 'A caretaker on Earth who sets its affairs right and makes things good.' },
  { emoji: '🟤', word: 'Tin (Clay)', arabic: 'طِين', meaning: 'Clay — what Allah created Prophet Adam (AS) from.' },
  { emoji: '💫', word: "Al-Mala'ikah", arabic: 'المَلَائِكَة', meaning: 'The Angels, whom Allah told about creating Prophet Adam (AS).' },
  { emoji: '🏅', word: 'Sujood', arabic: 'السُّجُود', meaning: 'Bowing down — Allah commanded the angels to do this to honor Prophet Adam (AS).' },
  { emoji: '📖', word: '7 Places', arabic: 'سَبْعَةُ مَوَاطِن', meaning: 'The 7 Surahs in the Noble Quran where the story of Prophet Adam (AS) appears.' },
  { emoji: '🚫', word: 'Iblis', arabic: 'إِبْلِيس', meaning: 'He refused to obey Allah and did not bow down to Prophet Adam (AS).' },
  { emoji: '⚠️', word: 'Kibr (Arrogance)', arabic: 'الكِبْر', meaning: 'Pride and thinking "I am better than others." This is why Iblis refused Allah\'s command.' },
  { emoji: '🛤️', word: 'Straight Path', arabic: 'الصِّرَاط المُسْتَقِيم', meaning: 'The straight, good path of loving and obeying Allah.' },
  { emoji: '🛡️', word: 'No Power (Sultan)', arabic: 'لَيْسَ لَكَ عَلَيْهِمْ سُلْطَان', meaning: "Allah's good news: Iblis has no power to force people who care about Allah." },
  { emoji: '🚧', word: 'Do Not Go Near', arabic: 'لَا تَقْرَبَا هَٰذِهِ الشَّجَرَةَ', meaning: "Allah's loving rule to stay away from temptation early so we stay safe." },
  { emoji: '💨', word: 'Waswasah (Whisper)', arabic: 'وَسْوَسَة', meaning: 'Tricky whispers from Iblis trying to distract us with fake promises.' },
  { emoji: '💚', word: 'Tawbah (Repentance)', arabic: 'التَّوْبَة', meaning: 'Saying sorry to Allah and turning back to Him—Allah is At-Tawwab (Most Forgiving).' },
  { emoji: '🧭', word: 'Huda (Guidance)', arabic: 'هُدًى', meaning: "Allah's clear map for living on Earth so we never get lost or stay unhappy." },
];

export const homeworkItems: HomeworkItem[] = [
  { id: 1, question: 'Who is the father of all human beings?', answer: 'Prophet Adam (AS).' },
  { id: 2, question: 'What was he created from?', answer: 'Clay (Tin).' },
  { id: 3, question: 'Who refused to bow down, and why?', answer: 'Iblis, because of his arrogance.' },
  { id: 4, question: 'What did Allah say about the tree?', answer: 'Do not even go near it.' },
  { id: 5, question: 'What did they do after their mistake?', answer: 'They asked Allah for forgiveness and mercy.' },
];

export const gamesList = [
  { id: 1, title: 'Story Order', subtitle: 'Tap 6 cards in order', emoji: '🧩' },
  { id: 2, title: 'Star Quiz', subtitle: '15 story questions', emoji: '⭐' },
  { id: 3, title: 'Memory Match', subtitle: 'Find 8 matching pairs', emoji: '🃏' },
  { id: 4, title: 'Good Khalifah', subtitle: 'Good or Not Good', emoji: '🌍' },
  { id: 5, title: 'Shield of Good Choices', subtitle: 'Turn 8 bubbles good', emoji: '🛡️' },
  { id: 6, title: 'Who Said It?', subtitle: 'Allah or Iblis', emoji: '📖' },
  { id: 7, title: 'Pride vs Humility', subtitle: 'Match the 4 pairs', emoji: '💛' },
  { id: 8, title: 'Stay Off the Border', subtitle: 'Catch 8 stars safely', emoji: '🏮' },
  { id: 9, title: 'Whisper vs Guidance', subtitle: 'Sort 8 message cards', emoji: '🧭' },
  { id: 10, title: 'Build the Dua', subtitle: 'Put the forgiveness dua in order', emoji: '🤲' },
] as const;

export type GameId = (typeof gamesList)[number]['id'];
