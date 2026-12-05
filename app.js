/* ==========================================================================
   UNIT 7 – PRONUNCIATION REVIEW INTERACTIVE LOGIC (11 EXERCISES + HISTORY)
   ========================================================================== */

const STORAGE_KEYS = {
  HISTORY: 'unit7_pronunciation_history_v1',
  PROFILE: 'unit7_student_profile_v1'
};

const STICKER_GIFS = {
  owl: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f989/512.gif',
  grad: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f393/512.gif',
  books: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f4da/512.gif',
  trophy: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f3c6/512.gif',
  starStruck: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f929/512.gif',
  party: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f389/512.gif',
  rocket: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f680/512.gif',
  bulb: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f4a1/512.gif',
  sparkles: 'https://fonts.gstatic.com/s/e/notoemoji/latest/2728/512.gif',
  fire: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f525/512.gif',
  biceps: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f4aa/512.gif',
  clap: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f44f/512.gif',
  hundred: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f4af/512.gif',
  pencil: 'https://fonts.gstatic.com/s/e/notoemoji/latest/270f_fe0f/512.gif',
  nerd: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f913/512.gif',
  thinking: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f914/512.gif',
  writing: 'https://fonts.gstatic.com/s/e/notoemoji/latest/270d_fe0f/512.gif',
  notes: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f3b6/512.gif',
  target: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f3af/512.gif',
  star: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f31f/512.gif'
};

// --- 1. SPEECH SYNTHESIS (TTS) WITH VISUAL SPEAKING INDICATOR ---
let activeAudioEl = null;

function speakWord(text, btnEl = null) {
  if (!('speechSynthesis' in window)) {
    showToast('Trình duyệt không hỗ trợ phát âm thanh.');
    return;
  }
  window.speechSynthesis.cancel();
  if (activeAudioEl) {
    activeAudioEl.classList.remove('is-speaking');
    activeAudioEl = null;
  }

  const cleanText = text.replace(/<[^>]*>/g, '').trim();
  const utter = new SpeechSynthesisUtterance(cleanText);
  utter.lang = 'en-GB';
  utter.rate = 0.88;
  const voices = window.speechSynthesis.getVoices();
  const gbVoice = voices.find(v => v.lang.includes('en-GB')) || voices.find(v => v.lang.startsWith('en'));
  if (gbVoice) utter.voice = gbVoice;

  if (btnEl) {
    activeAudioEl = btnEl;
    btnEl.classList.add('is-speaking');
  }
  utter.onend = () => {
    if (btnEl) btnEl.classList.remove('is-speaking');
    if (activeAudioEl === btnEl) activeAudioEl = null;
  };
  utter.onerror = () => {
    if (btnEl) btnEl.classList.remove('is-speaking');
    if (activeAudioEl === btnEl) activeAudioEl = null;
  };

  window.speechSynthesis.speak(utter);
}

// --- 2. DATASET FOR ALL 11 EXERCISES ---
const PHONEMES = ['/iː/', '/ɪ/', '/e/', '/æ/', '/ʌ/', '/ɑː/'];

const DATA = {
  ex1: [
    { id: 1, options: [{ k: 'A', html: 's<u>ee</u>t', say: 'seat' }, { k: 'B', html: 'sh<u>i</u>p', say: 'ship' }, { k: 'C', html: 'sh<u>ee</u>p', say: 'sheep' }, { k: 'D', html: 's<u>ee</u>', say: 'see' }], ans: 'B' },
    { id: 2, options: [{ k: 'A', html: 'h<u>i</u>t', say: 'hit' }, { k: 'B', html: 'b<u>i</u>t', say: 'bit' }, { k: 'C', html: 'h<u>ea</u>t', say: 'heat' }, { k: 'D', html: 's<u>i</u>t', say: 'sit' }], ans: 'C' },
    { id: 3, options: [{ k: 'A', html: 'p<u>e</u>n', say: 'pen' }, { k: 'B', html: 't<u>e</u>n', say: 'ten' }, { k: 'C', html: 'm<u>e</u>n', say: 'men' }, { k: 'D', html: 'm<u>a</u>n', say: 'man' }], ans: 'D' },
    { id: 4, options: [{ k: 'A', html: 'c<u>a</u>t', say: 'cat' }, { k: 'B', html: 'm<u>a</u>p', say: 'map' }, { k: 'C', html: 'b<u>a</u>g', say: 'bag' }, { k: 'D', html: 'c<u>u</u>p', say: 'cup' }], ans: 'D' },
    { id: 5, options: [{ k: 'A', html: 's<u>u</u>n', say: 'sun' }, { k: 'B', html: 'c<u>u</u>t', say: 'cut' }, { k: 'C', html: 'b<u>u</u>s', say: 'bus' }, { k: 'D', html: 'c<u>ar</u>', say: 'car' }], ans: 'D' },
    { id: 6, options: [{ k: 'A', html: 'p<u>ar</u>k', say: 'park' }, { k: 'B', html: 'c<u>ar</u>', say: 'car' }, { k: 'C', html: 'h<u>ar</u>d', say: 'hard' }, { k: 'D', html: 'h<u>a</u>t', say: 'hat' }], ans: 'D' },
    { id: 7, options: [{ k: 'A', html: 'h<u>ea</u>d', say: 'head' }, { k: 'B', html: 's<u>ai</u>d', say: 'said' }, { k: 'C', html: 'b<u>e</u>d', say: 'bed' }, { k: 'D', html: 'b<u>a</u>d', say: 'bad' }], ans: 'D' },
    { id: 8, options: [{ k: 'A', html: 'h<u>a</u>t', say: 'hat' }, { k: 'B', html: 'm<u>a</u>p', say: 'map' }, { k: 'C', html: 'b<u>a</u>ck', say: 'back' }, { k: 'D', html: 'p<u>e</u>n', say: 'pen' }], ans: 'D' },
    { id: 9, options: [{ k: 'A', html: 'l<u>u</u>ck', say: 'luck' }, { k: 'B', html: 'd<u>u</u>ck', say: 'duck' }, { k: 'C', html: 'l<u>o</u>ve', say: 'love' }, { k: 'D', html: 'p<u>ar</u>k', say: 'park' }], ans: 'D' },
    { id: 10, options: [{ k: 'A', html: 'h<u>ear</u>t', say: 'heart' }, { k: 'B', html: 'f<u>ar</u>m', say: 'farm' }, { k: 'C', html: 'h<u>ar</u>d', say: 'hard' }, { k: 'D', html: 'h<u>a</u>t', say: 'hat' }], ans: 'D' }
  ],

  ex2: {
    words: ['green', 'fish', 'desk', 'apple', 'mother', 'car', 'beach', 'milk', 'bread', 'happy', 'brother', 'park', 'sleep', 'chicken', 'friend', 'black', 'lunch', 'star'],
    key: {
      '/iː/': ['green', 'beach', 'sleep'],
      '/ɪ/': ['fish', 'milk', 'chicken'],
      '/e/': ['desk', 'bread', 'friend'],
      '/æ/': ['apple', 'happy', 'black'],
      '/ʌ/': ['mother', 'brother', 'lunch'],
      '/ɑː/': ['car', 'park', 'star']
    }
  },

  ex3: [
    { id: 1, pre: 'I can see a white', pair: ['sheep', 'ship'], post: 'on the farm.', ans: 'sheep' },
    { id: 2, pre: 'The', pair: ['pen', 'pan'], post: 'is on the table.', ans: 'pen' },
    { id: 3, pre: 'My father drives a', pair: ['car', 'cup'], post: 'to work.', ans: 'car' },
    { id: 4, pre: 'There is a big', pair: ['fish', 'feast'], post: 'in the picture.', ans: 'fish' },
    { id: 5, pre: 'I usually have a', pair: ['cup', 'carp'], post: 'of tea in the morning.', ans: 'cup' },
    { id: 6, pre: 'The little', pair: ['man', 'men'], post: 'is standing near the door.', ans: 'man' },
    { id: 7, pre: 'She wants to', pair: ['sleep', 'slip'], post: 'early tonight.', ans: 'sleep' },
    { id: 8, pre: 'The children are playing in the', pair: ['park', 'pack'], post: '.', ans: 'park' },
    { id: 9, pre: 'I have a', pair: ['red', 'read'], post: 'bag.', ans: 'red' },
    { id: 10, pre: 'He has a black', pair: ['hat', 'heart'], post: '.', ans: 'hat' },
    { id: 11, pre: 'The teacher asks us to', pair: ['sit', 'seat'], post: 'down.', ans: 'sit' },
    { id: 12, pre: 'My brother has a new', pair: ['bed', 'bad'], post: '.', ans: 'bed' },
    { id: 13, pre: 'There are six', pair: ['cups', 'caps'], post: 'on the table.', ans: 'cups' },
    { id: 14, pre: 'I can see the', pair: ['stars', 'steps'], post: 'in the sky.', ans: 'stars' },
    { id: 15, pre: 'Please give me a', pair: ['sheet', 'shit'], post: 'of paper.', ans: 'sheet' }
  ],

  ex4: {
    options: [
      { k: 'A', ipa: '/kʌp/' },
      { k: 'B', ipa: '/pen/' },
      { k: 'C', ipa: '/ʃɪp/' },
      { k: 'D', ipa: '/hɑːt/' },
      { k: 'E', ipa: '/ʃiːp/' },
      { k: 'F', ipa: '/mæn/' },
      { k: 'G', ipa: '/blæk/' },
      { k: 'H', ipa: '/pɑːk/' },
      { k: 'I', ipa: '/bed/' },
      { k: 'J', ipa: '/fɪʃ/' }
    ],
    items: [
      { id: 1, word: 'sheep', ans: 'E' },
      { id: 2, word: 'ship', ans: 'C' },
      { id: 3, word: 'pen', ans: 'B' },
      { id: 4, word: 'man', ans: 'F' },
      { id: 5, word: 'cup', ans: 'A' },
      { id: 6, word: 'heart', ans: 'D' },
      { id: 7, word: 'bed', ans: 'I' },
      { id: 8, word: 'park', ans: 'H' },
      { id: 9, word: 'fish', ans: 'J' },
      { id: 10, word: 'black', ans: 'G' }
    ]
  },

  // FIXED EXERCISE 5:
  // 1) Fixed duplicate 'r' stems: c + [ar] = car, p + [ar] + k = park, f + [ar] + m = farm
  // 2) Selectable vowel option buttons directly on each card (no typing, no extra text hints!)
  ex5: {
    box: ['ee', 'ea', 'i', 'e', 'a', 'u', 'ar', 'o'],
    items: [
      { id: 1, pre: 'sh', post: 'p', full: 'sheep', choices: ['e', 'ee', 'u', 'ea'], ans: ['ee'] },
      { id: 2, pre: 'sh', post: 'p', full: 'ship', choices: ['ea', 'a', 'i', 'e'], ans: ['i'] },
      { id: 3, pre: 'p', post: 'n', full: 'pen', choices: ['e', 'ee', 'ar', 'o'], ans: ['e'] },
      { id: 4, pre: 'm', post: 'n', full: 'man', choices: ['ee', 'a', 'i', 'ar'], ans: ['a'] },
      { id: 5, pre: 'c', post: 'p', full: 'cup', choices: ['ee', 'e', 'u', 'ea'], ans: ['u'] },
      { id: 6, pre: 'c', post: '', full: 'car', choices: ['i', 'ar', 'ee', 'u'], ans: ['ar'] },
      { id: 7, pre: 'sl', post: 'p', full: 'sleep', choices: ['u', 'ar', 'e', 'ee'], ans: ['ee'] },
      { id: 8, pre: 'f', post: 'sh', full: 'fish', choices: ['i', 'ee', 'e', 'ar'], ans: ['i'] },
      { id: 9, pre: 'b', post: 'd', full: 'bed', choices: ['ee', 'e', 'o', 'ar'], ans: ['e'] },
      { id: 10, pre: 'p', post: 'k', full: 'park', choices: ['i', 'e', 'ar', 'a'], ans: ['ar'] },
      { id: 11, pre: 'tr', post: '', full: 'tree', choices: ['i', 'ee', 'e', 'u'], ans: ['ee'] },
      { id: 12, pre: 'bl', post: 'ck', full: 'black', choices: ['ee', 'ea', 'a', 'ar'], ans: ['a'] },
      { id: 13, pre: 's', post: 'n', full: 'sun', choices: ['e', 'u', 'a', 'ar'], ans: ['u'] },
      { id: 14, pre: 'h', post: 'rt', full: 'heart', choices: ['ea', 'ee', 'i', 'o'], ans: ['ea'] },
      { id: 15, pre: 'm', post: 'lk', full: 'milk', choices: ['ee', 'a', 'i', 'ar'], ans: ['i'] },
      { id: 16, pre: 'f', post: 'm', full: 'farm', choices: ['ee', 'i', 'u', 'ar'], ans: ['ar'] },
      { id: 17, pre: 'h', post: 'ppy', full: 'happy', choices: ['a', 'ee', 'u', 'ar'], ans: ['a'] },
      { id: 18, pre: 'br', post: 'ther', full: 'brother', choices: ['ee', 'o', 'i', 'ar'], ans: ['o'] }
    ]
  },

  ex6: [
    { id: 1, pair: ['sheep', 'ship'] },
    { id: 2, pair: ['seat', 'sit'] },
    { id: 3, pair: ['leave', 'live'] },
    { id: 4, pair: ['beat', 'bit'] },
    { id: 5, pair: ['pen', 'pan'] },
    { id: 6, pair: ['bed', 'bad'] },
    { id: 7, pair: ['men', 'man'] },
    { id: 8, pair: ['said', 'sad'] },
    { id: 9, pair: ['cup', 'cap'] },
    { id: 10, pair: ['luck', 'lack'] },
    { id: 11, pair: ['cut', 'cart'] },
    { id: 12, pair: ['bus', 'bass'] },
    { id: 13, pair: ['park', 'pack'] },
    { id: 14, pair: ['heart', 'hat'] },
    { id: 15, pair: ['farm', 'fun'] }
  ],

  ex7: [
    { id: 1, sound: '/iː/', sentence: 'I eat cheese every morning.', valid: ['eat', 'cheese'] },
    { id: 2, sound: '/ɪ/', sentence: 'The little fish is in the river.', valid: ['little', 'fish', 'is', 'in', 'river'] },
    { id: 3, sound: '/e/', sentence: 'Ben has a red pen.', valid: ['ben', 'red', 'pen'] },
    { id: 4, sound: '/æ/', sentence: 'My dad has a black bag.', valid: ['dad', 'has', 'black', 'bag'] },
    { id: 5, sound: '/ʌ/', sentence: 'My brother loves playing football.', valid: ['brother', 'loves'] },
    { id: 6, sound: '/ɑː/', sentence: 'My father parks his car near the farm.', valid: ['father', 'parks', 'car', 'farm'] },
    { id: 7, sound: '/iː/', sentence: 'Please clean your teeth.', valid: ['please', 'clean', 'teeth'] },
    { id: 8, sound: '/ɪ/', sentence: 'The children sit in the big kitchen.', valid: ['children', 'sit', 'in', 'big', 'kitchen'] },
    { id: 9, sound: '/e/', sentence: 'Ten men are standing next to the desk.', valid: ['ten', 'men', 'next', 'desk'] },
    { id: 10, sound: '/æ/', sentence: 'The cat is sleeping under the black table.', valid: ['cat', 'black'] },
    { id: 11, sound: '/ʌ/', sentence: 'I have lunch with my mother.', valid: ['lunch', 'mother'] },
    { id: 12, sound: '/ɑː/', sentence: 'The stars are shining in the dark sky.', valid: ['stars', 'are', 'dark'] }
  ],

  ex8: {
    box: ['sheep', 'ship', 'pen', 'man', 'cup', 'heart', 'fish', 'bed', 'park', 'bus', 'bread', 'farm'],
    items: [
      { id: 1, pre: 'I use a', post: 'to write my homework.', ans: 'pen' },
      { id: 2, pre: 'A', post: 'can swim in the water.', ans: 'fish' },
      { id: 3, pre: 'My mother drinks tea from a', post: '.', ans: 'cup' },
      { id: 4, pre: 'The farmer has three', post: '.', ans: 'sheep' },
      { id: 5, pre: 'There is a big', post: 'in the bedroom.', ans: 'bed' },
      { id: 6, pre: 'We go to school by', post: '.', ans: 'bus' },
      { id: 7, pre: 'My father works on a', post: '.', ans: 'farm' },
      { id: 8, pre: 'I eat', post: 'for breakfast.', ans: 'bread' },
      { id: 9, pre: 'The children play football in the', post: '.', ans: 'park' },
      { id: 10, pre: 'A', post: 'travels on the sea.', ans: 'ship' },
      { id: 11, pre: 'The', post: 'is very kind and helpful.', ans: 'man' },
      { id: 12, pre: 'My', post: 'beats faster when I run.', ans: 'heart' }
    ]
  },

  ex9: [
    { id: 1, html: 'I like eating <strong>cheese</strong>.', bold: 'cheese', ans: '/iː/' },
    { id: 2, html: 'The <strong>fish</strong> is very small.', bold: 'fish', ans: '/ɪ/' },
    { id: 3, html: 'I have a new <strong>desk</strong>.', bold: 'desk', ans: '/e/' },
    { id: 4, html: 'She has a <strong>black</strong> cat.', bold: 'black', ans: '/æ/' },
    { id: 5, html: 'My <strong>mother</strong> is a teacher.', bold: 'mother', ans: '/ʌ/' },
    { id: 6, html: 'My father drives a <strong>car</strong>.', bold: 'car', ans: '/ɑː/' },
    { id: 7, html: 'Please <strong>sit</strong> down.', bold: 'sit', ans: '/ɪ/' },
    { id: 8, html: 'The <strong>red</strong> bag is mine.', bold: 'red', ans: '/e/' },
    { id: 9, html: 'I drink a <strong>cup</strong> of milk.', bold: 'cup', ans: '/ʌ/' },
    { id: 10, html: 'We play football in the <strong>park</strong>.', bold: 'park', ans: '/ɑː/' }
  ],

  ex10: {
    box: ['sheep', 'ship', 'pen', 'bag', 'cup', 'park', 'fish', 'bread', 'car', 'friend'],
    convs: [
      {
        title: 'Conversation 1',
        lines: [
          { sp: 'A', text: 'What can you see on the farm?' },
          { sp: 'B', pre: 'I can see three', blankId: 'c1_1', post: '.', ans: 'sheep' },
          { sp: 'A', text: 'Are they big?' },
          { sp: 'B', text: 'No, they are quite small.' }
        ]
      },
      {
        title: 'Conversation 2',
        lines: [
          { sp: 'A', pre: 'Can I borrow your', blankId: 'c2_1', post: '?', ans: 'pen' },
          { sp: 'B', text: 'Sure. Here you are.' },
          { sp: 'A', text: 'Thank you!' },
          { sp: 'B', text: "You're welcome." }
        ]
      },
      {
        title: 'Conversation 3',
        lines: [
          { sp: 'A', pre: 'Would you like a', blankId: 'c3_1', post: 'of tea?', ans: 'cup' },
          { sp: 'B', text: 'Yes, please.' },
          { sp: 'A', pre: 'Would you like some', blankId: 'c3_2', post: ', too?', ans: 'bread' },
          { sp: 'B', text: 'Yes, thank you.' }
        ]
      },
      {
        title: 'Conversation 4',
        lines: [
          { sp: 'A', text: 'How do you go to school?' },
          { sp: 'B', pre: 'My father takes me by', blankId: 'c4_1', post: '.', ans: 'car' },
          { sp: 'A', pre: 'Does your', blankId: 'c4_2', post: 'go with you?', ans: 'friend' },
          { sp: 'B', text: 'Yes, we go together.' }
        ]
      },
      {
        title: 'Conversation 5',
        lines: [
          { sp: 'A', text: 'Where are you going?' },
          { sp: 'B', pre: "I'm going to the", blankId: 'c5_1', post: '.', ans: 'park' },
          { sp: 'A', text: 'What are you going to do there?' },
          { sp: 'B', text: "I'm going to play football." }
        ]
      }
    ]
  },

  ex11: {
    sentences: [
      'The green sheep is sleeping near the big ship.',
      'Six little fish are swimming in the river.',
      'Ben has ten red pens on his desk.',
      'The fat cat has a black bag.',
      'My brother loves having a cup of coffee.',
      'My father parks his car near the farm.',
      'The man has a black hat and a red bag.',
      'Please sit on the green seat.',
      'The little duck is running in the park.',
      'She has a big heart and a friendly smile.'
    ],
    poolBySound: {
      '/iː/': ['green', 'sheep', 'sleeping', 'please', 'seat', 'she'],
      '/ɪ/': ['is', 'big', 'ship', 'six', 'little', 'fish', 'swimming', 'in', 'river', 'his', 'having', 'sit'],
      '/e/': ['ben', 'ten', 'red', 'pens', 'desk', 'friendly'],
      '/æ/': ['has', 'fat', 'cat', 'black', 'bag', 'man', 'hat', 'and'],
      '/ʌ/': ['brother', 'loves', 'cup', 'duck', 'running'],
      '/ɑː/': ['father', 'parks', 'car', 'farm', 'park', 'heart', 'are']
    }
  }
};

// --- 3. APPLICATION STATE ---
const STATE = {
  viewAll: true,
  activeTab: 1,
  historyFilter: 'all',
  ex1: {},
  ex2: { '/iː/': [], '/ɪ/': [], '/e/': [], '/æ/': [], '/ʌ/': [], '/ɑː/': [] },
  ex2SelectedWord: null,
  ex3: {},
  ex4: {},
  ex5: {},
  ex6Targets: {},
  ex6Mode: 'auto',
  ex6: {},
  ex7: {},
  ex8: {},
  ex9: {},
  ex10: {},
  ex11Extra: { '/iː/': '', '/ɪ/': '', '/e/': '', '/æ/': '', '/ʌ/': '', '/ɑː/': '' }
};

function initEx6Targets() {
  DATA.ex6.forEach(item => {
    STATE.ex6Targets[item.id] = item.pair[Math.random() < 0.5 ? 0 : 1];
  });
}

// --- 4. EXERCISE METADATA WITH ANIMATED CLASSROOM STICKERS ---
const EX_TITLES = [
  { id: 1, sticker: STICKER_GIFS.thinking, short: 'Ex 1: Odd One Out', title: 'EXERCISE 1. ODD ONE OUT', desc: 'Chọn từ có phần gạch chân phát âm khác với 3 từ còn lại. (Bấm 🔊 để nghe mẫu)' },
  { id: 2, sticker: STICKER_GIFS.books, short: 'Ex 2: Classify', title: 'EXERCISE 2. CLASSIFY THE WORDS', desc: 'Bấm chọn một từ trong khung rồi bấm vào cột nguyên âm tương ứng (hoặc kéo thả vào cột).' },
  { id: 3, sticker: STICKER_GIFS.target, short: 'Ex 3: Choose Word', title: 'EXERCISE 3. CHOOSE THE CORRECT WORD', desc: 'Chọn từ đúng trong ngoặc để hoàn thành câu dựa vào ngữ cảnh và nguyên âm.' },
  { id: 4, sticker: STICKER_GIFS.nerd, short: 'Ex 4: Phonetic Match', title: 'EXERCISE 4. MATCH WITH PHONETIC TRANSCRIPTIONS', desc: 'Nối mỗi từ tiếng Anh với phiên âm quốc tế (IPA) chính xác.' },
  { id: 5, sticker: STICKER_GIFS.pencil, short: 'Ex 5: Complete Words', title: 'EXERCISE 5. COMPLETE THE WORDS', desc: 'Bấm chọn vần nguyên âm đúng bên dưới mỗi từ để hoàn thành từ vựng.' },
  { id: 6, sticker: STICKER_GIFS.notes, short: 'Ex 6: Minimal Pairs', title: 'EXERCISE 6. MINIMAL PAIRS – LISTEN AND CIRCLE', desc: 'Bấm nút 🔊 Nghe để máy đọc ngẫu nhiên 1 trong 2 từ rồi chọn từ em nghe được.' },
  { id: 7, sticker: STICKER_GIFS.writing, short: 'Ex 7: Underline Sound', title: 'EXERCISE 7. UNDERLINE THE WORD WITH THE TARGET SOUND', desc: 'Bấm trực tiếp vào (các) từ trong câu có chứa nguyên âm mục tiêu.' },
  { id: 8, sticker: STICKER_GIFS.bulb, short: 'Ex 8: Fill in Blanks', title: 'EXERCISE 8. FILL IN THE BLANKS', desc: 'Chọn từ thích hợp trong hộp từ để điền vào chỗ trống. Mỗi từ dùng một lần.' },
  { id: 9, sticker: STICKER_GIFS.sparkles, short: 'Ex 9: Identify Sounds', title: 'EXERCISE 9. READ AND IDENTIFY THE VOWEL SOUNDS', desc: 'Đọc câu và bấm chọn ký hiệu phiên âm nguyên âm của từ in đậm.' },
  { id: 10, sticker: STICKER_GIFS.grad, short: 'Ex 10: Conversations', title: 'EXERCISE 10. CONVERSATION PRACTICE', desc: 'Hoàn thành các đoạn hội thoại ngắn bằng các từ cho sẵn trong khung.' },
  { id: 11, sticker: STICKER_GIFS.rocket, short: 'Ex 11: Challenge', title: 'EXERCISE 11. PRONUNCIATION CHALLENGE', desc: 'Nghe mẫu, bấm 🎙️ Luyện đọc để chấm phát âm giọng nói và hoàn thành bảng Extra Challenge!' }
];

function renderTabs() {
  const nav = document.getElementById('exerciseTabs');
  nav.innerHTML = EX_TITLES.map(ex => `
    <button type="button" class="nav-tab ${!STATE.viewAll && STATE.activeTab === ex.id ? 'active' : ''}" onclick="jumpToExercise(${ex.id})" id="tabBtn_${ex.id}">
      <span class="done-dot"></span>
      <span>${ex.short}</span>
    </button>
  `).join('');
}

function jumpToExercise(id) {
  STATE.activeTab = id;
  if (!STATE.viewAll) {
    document.querySelectorAll('.exercise-section').forEach(sec => {
      sec.classList.toggle('hidden-section', Number(sec.dataset.exid) !== id);
    });
    renderTabs();
    window.scrollTo({ top: 220, behavior: 'smooth' });
  } else {
    const el = document.getElementById(`section_ex${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function buildSectionShell(exMeta, bodyHtml) {
  return `
    <section class="exercise-section ${!STATE.viewAll && STATE.activeTab !== exMeta.id ? 'hidden-section' : ''}" id="section_ex${exMeta.id}" data-exid="${exMeta.id}">
      <div class="ex-header">
        <div class="ex-header-left">
          <div class="ex-sticker-box" aria-hidden="true">
            <img src="${exMeta.sticker}" alt="" width="38" height="38" loading="lazy" />
          </div>
          <div>
            <span class="ex-badge">Part ${exMeta.id} of 11</span>
            <h2 class="ex-title">${exMeta.title}</h2>
            <p class="ex-desc">${exMeta.desc}</p>
          </div>
        </div>
        <div class="ex-score-pill" id="scorePill_ex${exMeta.id}">Chưa chấm</div>
      </div>
      <div class="ex-body" id="body_ex${exMeta.id}">
        ${bodyHtml}
      </div>
      <div class="ex-footer">
        <span class="ex-footer-msg" id="feedback_ex${exMeta.id}">Hoàn thành các câu bên trên rồi bấm Kiểm tra bài ${exMeta.id}.</span>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-outline" onclick="resetSingleExercise(${exMeta.id})">🔄 Làm lại bài ${exMeta.id}</button>
          <button type="button" class="btn btn-primary" onclick="gradeExercise(${exMeta.id})">✓ Kiểm tra bài ${exMeta.id}</button>
        </div>
      </div>
    </section>
  `;
}

function renderAllExercises() {
  const wrapper = document.getElementById('exercisesWrapper');
  const htmlParts = [
    buildSectionShell(EX_TITLES[0], renderEx1Body()),
    buildSectionShell(EX_TITLES[1], renderEx2Body()),
    buildSectionShell(EX_TITLES[2], renderEx3Body()),
    buildSectionShell(EX_TITLES[3], renderEx4Body()),
    buildSectionShell(EX_TITLES[4], renderEx5Body()),
    buildSectionShell(EX_TITLES[5], renderEx6Body()),
    buildSectionShell(EX_TITLES[6], renderEx7Body()),
    buildSectionShell(EX_TITLES[7], renderEx8Body()),
    buildSectionShell(EX_TITLES[8], renderEx9Body()),
    buildSectionShell(EX_TITLES[9], renderEx10Body()),
    buildSectionShell(EX_TITLES[10], renderEx11Body())
  ];
  wrapper.innerHTML = htmlParts.join('');
}

// --- EX 1: ODD ONE OUT ---
function renderEx1Body() {
  return `<div class="odd-grid">` + DATA.ex1.map(q => `
    <div class="odd-item" id="ex1_row_${q.id}">
      <div class="odd-qnum">
        <span>Question ${q.id}</span>
        <span id="ex1_hint_${q.id}"></span>
      </div>
      <div class="odd-options">
        ${q.options.map(opt => `
          <div class="odd-option ${STATE.ex1[q.id] === opt.k ? 'selected' : ''}" id="ex1_opt_${q.id}_${opt.k}" onclick="selectEx1(${q.id}, '${opt.k}')">
            <span><strong>${opt.k}.</strong> ${opt.html}</span>
            <button type="button" class="btn-audio" onclick="event.stopPropagation(); speakWord('${opt.say}', this)">🔊</button>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('') + `</div>`;
}

function selectEx1(qid, key) {
  STATE.ex1[qid] = key;
  ['A', 'B', 'C', 'D'].forEach(k => {
    const el = document.getElementById(`ex1_opt_${qid}_${k}`);
    if (el) {
      el.classList.remove('is-correct', 'is-wrong');
      el.classList.toggle('selected', k === key);
    }
  });
  updateGlobalProgress();
}

// --- EX 2: CLASSIFY WORDS ---
function getPlacedEx2Words() {
  return Object.values(STATE.ex2).flat();
}

function renderEx2Body() {
  const placed = new Set(getPlacedEx2Words());
  const bankHtml = DATA.ex2.words.map(w => {
    const isUsed = placed.has(w);
    const isSelected = STATE.ex2SelectedWord === w;
    return `
      <div class="bank-chip ${isUsed ? 'used-chip' : ''} ${isSelected ? 'active-chip' : ''}"
           draggable="${!isUsed}"
           ondragstart="onDragStartEx2(event, '${w}')"
           onclick="clickBankWordEx2('${w}')">
        <span>${w}</span>
        <span onclick="event.stopPropagation(); speakWord('${w}')" title="Nghe phát âm">🔊</span>
      </div>
    `;
  }).join('');

  const colsHtml = PHONEMES.map(ph => `
    <div class="classify-col ${STATE.ex2SelectedWord ? 'ready-target' : ''}"
         ondragover="event.preventDefault(); this.classList.add('drag-over')"
         ondragleave="this.classList.remove('drag-over')"
         ondrop="onDropEx2(event, '${ph}')"
         onclick="placeSelectedIntoCol('${ph}')">
      <div class="classify-col-header">${ph}</div>
      <div class="classify-col-body">
        ${STATE.ex2[ph].map(w => `
          <div class="placed-chip" id="ex2_placed_${w}" onclick="event.stopPropagation(); removeWordEx2('${ph}', '${w}')">
            <span>${w}</span>
            <span class="remove-x" title="Bỏ ra">✕</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  return `
    <div class="word-bank">
      <span class="word-bank-label">Word Box:</span>
      ${bankHtml}
    </div>
    <div class="classify-columns">${colsHtml}</div>
  `;
}

function clickBankWordEx2(word) {
  if (getPlacedEx2Words().includes(word)) return;
  STATE.ex2SelectedWord = STATE.ex2SelectedWord === word ? null : word;
  document.getElementById('body_ex2').innerHTML = renderEx2Body();
}

function placeSelectedIntoCol(ph) {
  if (!STATE.ex2SelectedWord) return;
  if (!STATE.ex2[ph].includes(STATE.ex2SelectedWord)) {
    STATE.ex2[ph].push(STATE.ex2SelectedWord);
  }
  STATE.ex2SelectedWord = null;
  document.getElementById('body_ex2').innerHTML = renderEx2Body();
  updateGlobalProgress();
}

function removeWordEx2(ph, word) {
  STATE.ex2[ph] = STATE.ex2[ph].filter(x => x !== word);
  document.getElementById('body_ex2').innerHTML = renderEx2Body();
  updateGlobalProgress();
}

function onDragStartEx2(e, word) {
  e.dataTransfer.setData('text/plain', word);
}

function onDropEx2(e, ph) {
  e.preventDefault();
  const word = e.dataTransfer.getData('text/plain');
  if (!word || getPlacedEx2Words().includes(word)) return;
  STATE.ex2[ph].push(word);
  STATE.ex2SelectedWord = null;
  document.getElementById('body_ex2').innerHTML = renderEx2Body();
  updateGlobalProgress();
}

// --- EX 3: CHOOSE CORRECT WORD ---
function renderEx3Body() {
  return `<div class="sentence-list">` + DATA.ex3.map(q => `
    <div class="sentence-row" id="ex3_row_${q.id}">
      <div>
        <strong>${q.id}.</strong> ${q.pre}
        <span class="inline-pair">
          ${q.pair.map(w => `
            <button type="button" class="pair-btn ${STATE.ex3[q.id] === w ? 'selected' : ''}"
                    id="ex3_btn_${q.id}_${w}"
                    onclick="selectEx3(${q.id}, '${w}')">${w}</button>
          `).join('')}
        </span>
        ${q.post}
        <span id="ex3_hint_${q.id}" class="answer-hint"></span>
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button type="button" class="btn-audio" onclick="speakWord('${q.pair[0]}', this)">🔊 ${q.pair[0]}</button>
        <button type="button" class="btn-audio" onclick="speakWord('${q.pair[1]}', this)">🔊 ${q.pair[1]}</button>
      </div>
    </div>
  `).join('') + `</div>`;
}

function selectEx3(qid, word) {
  STATE.ex3[qid] = word;
  const item = DATA.ex3.find(x => x.id === qid);
  item.pair.forEach(w => {
    const btn = document.getElementById(`ex3_btn_${qid}_${w}`);
    if (btn) btn.classList.toggle('selected', w === word);
  });
  document.getElementById(`ex3_row_${qid}`).classList.remove('is-correct', 'is-wrong');
  updateGlobalProgress();
}

// --- EX 4: MATCHING ---
function renderEx4Body() {
  return `<div class="match-grid">` + DATA.ex4.items.map(item => {
    const optsHtml = `<option value="">-- Chọn phiên âm --</option>` +
      DATA.ex4.options.map(o => `<option value="${o.k}" ${STATE.ex4[item.id] === o.k ? 'selected' : ''}>${o.k}. ${o.ipa}</option>`).join('');
    return `
      <div class="match-row" id="ex4_row_${item.id}">
        <div class="match-word">
          <span><strong>${item.id}.</strong> ${item.word}</span>
          <button type="button" class="btn-audio" onclick="speakWord('${item.word}', this)">🔊</button>
        </div>
        <div style="display:flex; align-items:center;">
          <select class="styled-select" id="ex4_sel_${item.id}" onchange="selectEx4(${item.id}, this.value)">
            ${optsHtml}
          </select>
          <span id="ex4_hint_${item.id}" class="answer-hint"></span>
        </div>
      </div>
    `;
  }).join('') + `</div>`;
}

function selectEx4(id, val) {
  if (val) STATE.ex4[id] = val;
  else delete STATE.ex4[id];
  document.getElementById(`ex4_row_${id}`).classList.remove('is-correct', 'is-wrong');
  updateGlobalProgress();
}

// --- EX 5: COMPLETE THE WORDS (SELECT OPTIONS DIRECTLY, NO EXTRA HINTS, NO DUPLICATE 'r') ---
function renderEx5Body() {
  const chips = DATA.ex5.box.map(sp => `<span class="bank-chip" style="cursor:default;">${sp}</span>`).join('');
  const cards = DATA.ex5.items.map(it => {
    const picked = STATE.ex5[it.id] || '';
    return `
      <div class="complete-card" id="ex5_card_${it.id}">
        <div class="complete-card-top">
          <div class="complete-word-line">
            <span class="complete-num">${it.id}.</span>
            <span class="word-stem">
              <span>${it.pre}</span><span class="vowel-slot ${picked ? 'filled' : ''}" id="ex5_slot_${it.id}">${picked || '?'}</span><span>${it.post}</span>
            </span>
            <span id="ex5_hint_${it.id}" class="answer-hint"></span>
          </div>
          <button type="button" class="btn-audio" onclick="speakWord('${it.full}', this)" title="Nghe phát âm từ">🔊</button>
        </div>
        <div class="vowel-choices-row">
          ${it.choices.map(ch => `
            <button type="button"
                    class="vowel-choice-btn ${picked === ch ? 'selected' : ''}"
                    id="ex5_opt_${it.id}_${ch}"
                    onclick="selectEx5(${it.id}, '${ch}')">${ch}</button>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="word-bank">
      <span class="word-bank-label">Vowel Options:</span>
      ${chips}
    </div>
    <div class="complete-grid">${cards}</div>
  `;
}

function selectEx5(id, choice) {
  if (STATE.ex5[id] === choice) {
    delete STATE.ex5[id];
  } else {
    STATE.ex5[id] = choice;
  }
  const picked = STATE.ex5[id] || '';
  const item = DATA.ex5.items.find(x => x.id === id);
  const slot = document.getElementById(`ex5_slot_${id}`);
  const card = document.getElementById(`ex5_card_${id}`);
  const hint = document.getElementById(`ex5_hint_${id}`);

  if (slot) {
    slot.textContent = picked || '?';
    slot.classList.toggle('filled', Boolean(picked));
  }
  if (card) card.classList.remove('is-correct', 'is-wrong');
  if (hint) hint.textContent = '';

  if (item) {
    item.choices.forEach(ch => {
      const btn = document.getElementById(`ex5_opt_${id}_${ch}`);
      if (btn) btn.classList.toggle('selected', ch === picked);
    });
  }
  updateGlobalProgress();
}

// --- EX 6: MINIMAL PAIRS ---
function renderEx6Body() {
  const modeBar = `
    <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
      <div class="mode-switch">
        <button type="button" class="${STATE.ex6Mode === 'auto' ? 'active' : ''}" onclick="setEx6Mode('auto')">🎧 Tự luyện nghe (Máy đọc ngẫu nhiên)</button>
        <button type="button" class="${STATE.ex6Mode === 'teacher' ? 'active' : ''}" onclick="setEx6Mode('teacher')">👩‍🏫 Giáo viên đọc trên lớp</button>
      </div>
      ${STATE.ex6Mode === 'auto' ? `<button type="button" class="btn btn-outline" onclick="shuffleEx6Audio()">🔀 Đổi đề nghe mới</button>` : ''}
    </div>
  `;

  const grid = `<div class="minimal-grid">` + DATA.ex6.map(item => `
    <div class="minimal-card" id="ex6_card_${item.id}">
      <div style="display:flex; align-items:center; gap:8px;">
        <strong>${item.id}.</strong>
        ${STATE.ex6Mode === 'auto'
          ? `<button type="button" class="btn-audio" onclick="speakWord(STATE.ex6Targets[${item.id}], this)">🔊 Nghe</button>`
          : `<span style="font-size:0.86rem; color:var(--text-muted);">Nghe GV</span>`
        }
      </div>
      <div class="inline-pair">
        ${item.pair.map(w => `
          <button type="button" class="pair-btn ${STATE.ex6[item.id] === w ? 'selected' : ''}"
                  id="ex6_btn_${item.id}_${w}"
                  onclick="selectEx6(${item.id}, '${w}')">${w}</button>
        `).join('')}
      </div>
      <span id="ex6_hint_${item.id}" class="answer-hint"></span>
    </div>
  `).join('') + `</div>`;

  return modeBar + grid;
}

function setEx6Mode(mode) {
  STATE.ex6Mode = mode;
  document.getElementById('body_ex6').innerHTML = renderEx6Body();
}

function shuffleEx6Audio() {
  initEx6Targets();
  STATE.ex6 = {};
  document.getElementById('body_ex6').innerHTML = renderEx6Body();
  showToast('🔀 Đã tạo bộ âm thanh ngẫu nhiên mới cho Bài 6!');
}

function selectEx6(id, word) {
  STATE.ex6[id] = word;
  const item = DATA.ex6.find(x => x.id === id);
  item.pair.forEach(w => {
    const b = document.getElementById(`ex6_btn_${id}_${w}`);
    if (b) b.classList.toggle('selected', w === word);
  });
  document.getElementById(`ex6_card_${id}`).classList.remove('is-correct', 'is-wrong');
  updateGlobalProgress();
}

// --- EX 7: UNDERLINE TARGET SOUND ---
function renderEx7Body() {
  return `<div class="sentence-list">` + DATA.ex7.map(item => {
    if (!STATE.ex7[item.id]) STATE.ex7[item.id] = [];
    const tokens = item.sentence.split(' ');
    const wordsHtml = tokens.map((rawTok, idx) => {
      const clean = rawTok.replace(/[.,!?]/g, '').toLowerCase();
      const isSel = STATE.ex7[item.id].includes(clean);
      return `<span class="token-word ${isSel ? 'underlined' : ''}" id="ex7_tok_${item.id}_${idx}" onclick="toggleEx7Word(${item.id}, '${clean}')">${rawTok}</span>`;
    }).join(' ');

    return `
      <div class="sentence-row" id="ex7_row_${item.id}">
        <div>
          <strong>${item.id}.</strong>
          <span class="target-phoneme-tag">${item.sound}</span>
          ${wordsHtml}
          <span id="ex7_hint_${item.id}" class="answer-hint"></span>
        </div>
        <button type="button" class="btn-audio" onclick="speakWord('${item.sentence.replace(/'/g, "\\'")}', this)">🔊</button>
      </div>
    `;
  }).join('') + `</div>`;
}

function toggleEx7Word(id, cleanWord) {
  if (!STATE.ex7[id]) STATE.ex7[id] = [];
  const arr = STATE.ex7[id];
  const idx = arr.indexOf(cleanWord);
  if (idx >= 0) arr.splice(idx, 1);
  else arr.push(cleanWord);
  document.getElementById('body_ex7').innerHTML = renderEx7Body();
  updateGlobalProgress();
}

// --- EX 8: FILL IN BLANKS ---
function renderEx8Body() {
  const usedWords = new Set(Object.values(STATE.ex8));
  const bank = DATA.ex8.box.map(w => `
    <span class="bank-chip ${usedWords.has(w) ? 'used-chip' : ''}" onclick="speakWord('${w}')">${w} 🔊</span>
  `).join('');

  const rows = DATA.ex8.items.map(it => {
    const opts = `<option value="">--- chọn từ ---</option>` +
      DATA.ex8.box.map(w => `<option value="${w}" ${STATE.ex8[it.id] === w ? 'selected' : ''}>${w}</option>`).join('');
    return `
      <div class="sentence-row" id="ex8_row_${it.id}">
        <div>
          <strong>${it.id}.</strong> ${it.pre}
          <select class="blank-select" onchange="selectEx8(${it.id}, this.value)">${opts}</select>
          ${it.post}
          <span id="ex8_hint_${it.id}" class="answer-hint"></span>
        </div>
      </div>
    `;
  }).join('');

  return `<div class="word-bank"><span class="word-bank-label">Word Box:</span>${bank}</div><div class="sentence-list">${rows}</div>`;
}

function selectEx8(id, val) {
  if (val) STATE.ex8[id] = val;
  else delete STATE.ex8[id];
  document.getElementById('body_ex8').innerHTML = renderEx8Body();
  updateGlobalProgress();
}

// --- EX 9: READ & IDENTIFY VOWEL SOUNDS ---
function renderEx9Body() {
  return `<div class="sentence-list">` + DATA.ex9.map(it => `
    <div class="sentence-row" id="ex9_row_${it.id}">
      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
        <span><strong>${it.id}.</strong> ${it.html}</span>
        <button type="button" class="btn-audio" onclick="speakWord('${it.bold}', this)">🔊 ${it.bold}</button>
      </div>
      <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
        <div class="phoneme-choice-group">
          ${PHONEMES.map(ph => `
            <button type="button" class="phoneme-opt ${STATE.ex9[it.id] === ph ? 'selected' : ''}"
                    onclick="selectEx9(${it.id}, '${ph}')">${ph}</button>
          `).join('')}
        </div>
        <span id="ex9_hint_${it.id}" class="answer-hint"></span>
      </div>
    </div>
  `).join('') + `</div>`;
}

function selectEx9(id, ph) {
  STATE.ex9[id] = ph;
  document.getElementById('body_ex9').innerHTML = renderEx9Body();
  updateGlobalProgress();
}

// --- EX 10: CONVERSATION PRACTICE ---
function renderEx10Body() {
  const used = new Set(Object.values(STATE.ex10));
  const bank = DATA.ex10.box.map(w => `
    <span class="bank-chip ${used.has(w) ? 'used-chip' : ''}" onclick="speakWord('${w}')">${w} 🔊</span>
  `).join('');

  const cards = DATA.ex10.convs.map(conv => {
    const linesHtml = conv.lines.map(line => {
      if (!line.blankId) {
        return `<div class="conv-line"><span class="speaker-tag">${line.sp}:</span>${line.text}</div>`;
      }
      const opts = `<option value="">-- chọn từ --</option>` +
        DATA.ex10.box.map(w => `<option value="${w}" ${STATE.ex10[line.blankId] === w ? 'selected' : ''}>${w}</option>`).join('');
      return `
        <div class="conv-line" id="ex10_line_${line.blankId}">
          <span class="speaker-tag">${line.sp}:</span>
          ${line.pre}
          <select class="blank-select" onchange="selectEx10('${line.blankId}', this.value)">${opts}</select>
          ${line.post}
          <span id="ex10_hint_${line.blankId}" class="answer-hint"></span>
        </div>
      `;
    }).join('');
    return `<div class="conv-card"><div class="conv-title">${conv.title}</div>${linesHtml}</div>`;
  }).join('');

  return `<div class="word-bank"><span class="word-bank-label">Word Box:</span>${bank}</div><div class="conv-grid">${cards}</div>`;
}

function selectEx10(blankId, val) {
  if (val) STATE.ex10[blankId] = val;
  else delete STATE.ex10[blankId];
  document.getElementById('body_ex10').innerHTML = renderEx10Body();
  updateGlobalProgress();
}

// --- EX 11: PRONUNCIATION CHALLENGE + SPEECH RECOGNITION ---
function renderEx11Body() {
  const sentencesHtml = DATA.ex11.sentences.map((s, idx) => `
    <div class="challenge-row">
      <div class="challenge-top">
        <div><strong>${idx + 1}.</strong> ${s}</div>
        <div class="challenge-actions">
          <button type="button" class="btn-audio" onclick="speakWord('${s.replace(/'/g, "\\'")}', this)">🔊 Nghe mẫu</button>
          <button type="button" class="btn-mic" id="micBtn_${idx}" onclick="practiceSpeaking(${idx})">🎙️ Luyện đọc</button>
        </div>
      </div>
      <div class="speech-feedback" id="speechFb_${idx}"></div>
    </div>
  `).join('');

  const extraRows = PHONEMES.map((ph, i) => `
    <tr id="ex11_tr_${i}">
      <td style="width:140px; font-family:var(--font-mono); font-weight:800; font-size:1.18rem; color:var(--accent);">${ph}</td>
      <td>
        <input type="text" class="extra-input" placeholder="Nhập ít nhất 2 từ cách nhau bằng dấu phẩy (VD: green, sheep)..."
               value="${STATE.ex11Extra[ph] || ''}"
               oninput="STATE.ex11Extra['${ph}'] = this.value; updateGlobalProgress();" />
        <div id="ex11_hint_${i}" class="answer-hint" style="margin-top:5px;"></div>
      </td>
    </tr>
  `).join('');

  return `
    <div>${sentencesHtml}</div>
    <h3 style="margin-top:26px; font-family:var(--font-display); font-size:1.22rem; color:var(--accent);">⭐ Extra Challenge: Find at least TWO words containing each target sound in the sentences above</h3>
    <table class="extra-table">
      <thead><tr><th>Target Sound</th><th>Your Words (Ít nhất 2 từ trong 10 câu trên)</th></tr></thead>
      <tbody>${extraRows}</tbody>
    </table>
  `;
}

function practiceSpeaking(idx) {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const fb = document.getElementById(`speechFb_${idx}`);
  const btn = document.getElementById(`micBtn_${idx}`);
  if (!SpeechRec) {
    fb.style.display = 'block';
    fb.innerHTML = '⚠️ Trình duyệt hiện tại chưa hỗ trợ nhận diện giọng nói (Hãy mở bằng Chrome hoặc Edge để dùng mic).';
    return;
  }
  const rec = new SpeechRec();
  rec.lang = 'en-US';
  rec.interimResults = false;
  btn.classList.add('recording');
  btn.textContent = '🔴 Đang nghe em đọc...';
  fb.style.display = 'block';
  fb.textContent = 'Hãy đọc to câu tiếng Anh...';

  rec.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    const targetWords = DATA.ex11.sentences[idx].toLowerCase().replace(/[.,]/g, '').split(' ');
    const spokenWords = transcript.toLowerCase().replace(/[.,]/g, '').split(' ');
    const matched = targetWords.filter(w => spokenWords.includes(w)).length;
    const pct = Math.round((matched / targetWords.length) * 100);
    fb.innerHTML = `🎧 Máy nghe được: <strong>"${transcript}"</strong> — Độ khớp phát âm: <strong style="color:${pct >= 70 ? 'var(--success)' : 'var(--accent)'}">${pct}%</strong>`;
  };
  rec.onerror = () => {
    fb.textContent = 'Không nghe rõ hoặc chưa cấp quyền Micro. Em hãy bấm thử lại nhé!';
  };
  rec.onend = () => {
    btn.classList.remove('recording');
    btn.textContent = '🎙️ Luyện đọc';
  };
  rec.start();
}

// --- 5. SUBMISSION & CHECK HISTORY ENGINE (LOCALSTORAGE) ---
function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHistoryList(list) {
  try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(list.slice(0, 80)));
  } catch {
    // Ignore storage quota errors gracefully
  }
  updateHistoryBadge(true);
}

function captureStateSnapshot(exId = null) {
  const clone = (obj) => JSON.parse(JSON.stringify(obj));
  if (exId !== null) {
    const map = {
      1: { ex1: clone(STATE.ex1) },
      2: { ex2: clone(STATE.ex2) },
      3: { ex3: clone(STATE.ex3) },
      4: { ex4: clone(STATE.ex4) },
      5: { ex5: clone(STATE.ex5) },
      6: { ex6: clone(STATE.ex6), ex6Targets: clone(STATE.ex6Targets), ex6Mode: STATE.ex6Mode },
      7: { ex7: clone(STATE.ex7) },
      8: { ex8: clone(STATE.ex8) },
      9: { ex9: clone(STATE.ex9) },
      10: { ex10: clone(STATE.ex10) },
      11: { ex11Extra: clone(STATE.ex11Extra) }
    };
    return map[exId] || {};
  }
  return {
    ex1: clone(STATE.ex1),
    ex2: clone(STATE.ex2),
    ex3: clone(STATE.ex3),
    ex4: clone(STATE.ex4),
    ex5: clone(STATE.ex5),
    ex6: clone(STATE.ex6),
    ex6Targets: clone(STATE.ex6Targets),
    ex6Mode: STATE.ex6Mode,
    ex7: clone(STATE.ex7),
    ex8: clone(STATE.ex8),
    ex9: clone(STATE.ex9),
    ex10: clone(STATE.ex10),
    ex11Extra: clone(STATE.ex11Extra)
  };
}

function recordHistoryEntry({ type, exId = null, title, correct, total, breakdown = null }) {
  const name = (document.getElementById('studentName')?.value || '').trim();
  const cls = (document.getElementById('studentClass')?.value || '').trim();
  const score10 = total > 0 ? ((correct / total) * 10).toFixed(1) : '0.0';

  const entry = {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    type, // 'full' | 'single'
    exId,
    title,
    studentName: name || 'Học sinh',
    studentClass: cls || '',
    correct,
    total,
    score10,
    createdAt: new Date().toISOString(),
    breakdown,
    snapshot: captureStateSnapshot(exId)
  };

  const list = loadHistory();
  list.unshift(entry);
  saveHistoryList(list);
  if (typeof syncSubmissionToGoogleSheet === 'function') {
    syncSubmissionToGoogleSheet(entry);
  }
  if (document.getElementById('historyModal')?.classList.contains('open')) {
    renderHistoryList();
  }
}

function formatViTimestamp(iso) {
  try {
    const d = new Date(iso);
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())} · ${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  } catch {
    return iso;
  }
}

function updateHistoryBadge(animate = false) {
  const badge = document.getElementById('historyCountBadge');
  if (!badge) return;
  const count = loadHistory().length;
  badge.textContent = String(count);
  if (animate) {
    badge.classList.remove('bump');
    void badge.offsetWidth;
    badge.classList.add('bump');
  }
}

function openHistoryModal() {
  renderHistoryList();
  document.getElementById('historyModal').classList.add('open');
}

function closeHistoryModal() {
  document.getElementById('historyModal').classList.remove('open');
}

function setHistoryFilter(filter) {
  STATE.historyFilter = filter;
  document.querySelectorAll('#historyFilters .filter-chip').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  renderHistoryList();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderHistoryList() {
  const all = loadHistory();
  const totalEl = document.getElementById('hStatTotal');
  const bestEl = document.getElementById('hStatBest');
  const latestEl = document.getElementById('hStatLatest');

  if (totalEl) totalEl.textContent = `${all.length} lần`;

  const fullSubmissions = all.filter(x => x.type === 'full');
  if (bestEl) {
    if (fullSubmissions.length > 0) {
      const best = Math.max(...fullSubmissions.map(x => parseFloat(x.score10) || 0));
      bestEl.textContent = `${best.toFixed(1)} / 10`;
    } else if (all.length > 0) {
      const bestSingle = Math.max(...all.map(x => parseFloat(x.score10) || 0));
      bestEl.textContent = `${bestSingle.toFixed(1)} đ (lẻ)`;
    } else {
      bestEl.textContent = '—';
    }
  }

  if (latestEl) {
    latestEl.textContent = all.length > 0 ? formatViTimestamp(all[0].createdAt).split(' · ')[0] : '—';
  }

  const filtered = STATE.historyFilter === 'all'
    ? all
    : all.filter(x => x.type === STATE.historyFilter);

  const container = document.getElementById('historyListContainer');
  if (!container) return;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="history-empty">
        <img src="${STICKER_GIFS.books}" alt="" width="64" height="64" />
        <p><strong>Chưa có lịch sử nào trong mục này!</strong><br/>Mỗi khi em bấm <strong>✓ Kiểm tra bài</strong> hoặc <strong>✅ Nộp bài &amp; Chấm điểm</strong>, kết quả sẽ được lưu tự động tại đây.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(item => {
    const isFull = item.type === 'full';
    const studentTag = `${escapeHtml(item.studentName)}${item.studentClass ? ' · Lớp ' + escapeHtml(item.studentClass) : ''}`;
    const breakdownHtml = isFull && Array.isArray(item.breakdown)
      ? `<div class="h-breakdown-grid">
          ${item.breakdown.map(b => `
            <span class="h-mini-pill ${b.correct === b.total ? 'perfect' : ''}">
              B${b.exId}: ${b.correct}/${b.total}
            </span>
          `).join('')}
        </div>`
      : '';

    return `
      <div class="history-item-card ${isFull ? 'type-full' : 'type-single'}">
        <div class="h-item-top">
          <div>
            <span class="h-type-badge ${isFull ? 'badge-full' : 'badge-single'}">
              ${isFull ? '🏆 Nộp toàn bộ' : `📝 Kiểm tra Bài ${item.exId}`}
            </span>
            <div class="h-item-title">${escapeHtml(item.title)}</div>
            <div class="h-item-meta">🕒 ${formatViTimestamp(item.createdAt)} &nbsp;•&nbsp; 👨‍🎓 ${studentTag}</div>
          </div>
          <div class="h-score-box">
            <div class="h-score-ten">${item.score10}/10</div>
            <div class="h-score-raw">${item.correct}/${item.total} câu đúng</div>
          </div>
        </div>
        ${breakdownHtml}
        <div class="h-item-actions">
          <button type="button" class="btn-mini-action" onclick="restoreHistoryAttempt('${item.id}')">
            🔄 Xem &amp; Khôi phục bài làm
          </button>
          <button type="button" class="btn-mini-action del" onclick="deleteHistoryItem('${item.id}')" title="Xóa mục này">
            🗑️ Xóa
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function restoreHistoryAttempt(entryId) {
  const list = loadHistory();
  const item = list.find(x => x.id === entryId);
  if (!item || !item.snapshot) return;

  const snap = item.snapshot;
  Object.keys(snap).forEach(k => {
    STATE[k] = JSON.parse(JSON.stringify(snap[k]));
  });

  renderAllExercises();
  updateGlobalProgress();

  if (item.type === 'full') {
    for (let i = 1; i <= 11; i++) gradeExercise(i, true);
    closeHistoryModal();
    showToast(`✅ Đã khôi phục toàn bộ bài làm lúc ${formatViTimestamp(item.createdAt)}!`);
  } else if (item.exId) {
    gradeExercise(item.exId, true);
    closeHistoryModal();
    jumpToExercise(item.exId);
    showToast(`✅ Đã khôi phục và hiển thị Bài ${item.exId}!`);
  }
}

function deleteHistoryItem(entryId) {
  const list = loadHistory().filter(x => x.id !== entryId);
  saveHistoryList(list);
  renderHistoryList();
  showToast('🗑️ Đã xóa một mục khỏi lịch sử.');
}

function clearAllHistory() {
  const list = loadHistory();
  if (list.length === 0) {
    showToast('Lịch sử hiện đang trống.');
    return;
  }
  if (!confirm('Em có chắc muốn xóa toàn bộ lịch sử nộp bài và kiểm tra không?')) return;
  localStorage.removeItem(STORAGE_KEYS.HISTORY);
  updateHistoryBadge(false);
  renderHistoryList();
  showToast('🧹 Đã xóa toàn bộ lịch sử làm bài!');
}

// --- 6. GRADING ENGINE ---
function gradeExercise(exId, silent = false) {
  let correct = 0;
  let total = 0;

  if (exId === 1) {
    total = DATA.ex1.length;
    DATA.ex1.forEach(q => {
      const userAns = STATE.ex1[q.id];
      ['A', 'B', 'C', 'D'].forEach(k => {
        const el = document.getElementById(`ex1_opt_${q.id}_${k}`);
        if (!el) return;
        el.classList.remove('is-correct', 'is-wrong');
        if (k === q.ans) el.classList.add('is-correct');
        else if (userAns === k && userAns !== q.ans) el.classList.add('is-wrong');
      });
      if (userAns === q.ans) correct++;
    });
  }

  if (exId === 2) {
    total = DATA.ex2.words.length;
    PHONEMES.forEach(ph => {
      STATE.ex2[ph].forEach(w => {
        const chip = document.getElementById(`ex2_placed_${w}`);
        const ok = DATA.ex2.key[ph].includes(w);
        if (ok) correct++;
        if (chip) {
          chip.classList.toggle('is-correct', ok);
          chip.classList.toggle('is-wrong', !ok);
        }
      });
    });
  }

  if (exId === 3) {
    total = DATA.ex3.length;
    DATA.ex3.forEach(q => {
      const row = document.getElementById(`ex3_row_${q.id}`);
      const hint = document.getElementById(`ex3_hint_${q.id}`);
      const ok = STATE.ex3[q.id] === q.ans;
      if (ok) correct++;
      if (row) {
        row.classList.toggle('is-correct', ok);
        row.classList.toggle('is-wrong', !ok);
      }
      if (hint) hint.textContent = ok ? '✓ Đúng' : `✗ Đáp án: ${q.ans}`;
    });
  }

  if (exId === 4) {
    total = DATA.ex4.items.length;
    DATA.ex4.items.forEach(it => {
      const row = document.getElementById(`ex4_row_${it.id}`);
      const hint = document.getElementById(`ex4_hint_${it.id}`);
      const ok = STATE.ex4[it.id] === it.ans;
      if (ok) correct++;
      if (row) {
        row.classList.toggle('is-correct', ok);
        row.classList.toggle('is-wrong', !ok);
      }
      if (hint) hint.textContent = ok ? '✓' : `→ ${it.ans}`;
    });
  }

  if (exId === 5) {
    total = DATA.ex5.items.length;
    DATA.ex5.items.forEach(it => {
      const card = document.getElementById(`ex5_card_${it.id}`);
      const hint = document.getElementById(`ex5_hint_${it.id}`);
      const val = (STATE.ex5[it.id] || '').trim().toLowerCase();
      const ok = it.ans.includes(val);
      if (ok) correct++;
      if (card) {
        card.classList.toggle('is-correct', ok);
        card.classList.toggle('is-wrong', !ok);
      }
      if (hint) hint.textContent = ok ? '✓' : `→ ${it.ans[0]}`;
    });
  }

  if (exId === 6) {
    total = DATA.ex6.length;
    if (STATE.ex6Mode === 'teacher') {
      DATA.ex6.forEach(it => {
        if (STATE.ex6[it.id]) correct++;
      });
    } else {
      DATA.ex6.forEach(it => {
        const card = document.getElementById(`ex6_card_${it.id}`);
        const hint = document.getElementById(`ex6_hint_${it.id}`);
        const target = STATE.ex6Targets[it.id];
        const ok = STATE.ex6[it.id] === target;
        if (ok) correct++;
        if (card) {
          card.classList.toggle('is-correct', ok);
          card.classList.toggle('is-wrong', !ok);
        }
        if (hint) hint.textContent = ok ? '✓' : `→ ${target}`;
      });
    }
  }

  if (exId === 7) {
    total = DATA.ex7.length;
    DATA.ex7.forEach(it => {
      const picked = STATE.ex7[it.id] || [];
      const row = document.getElementById(`ex7_row_${it.id}`);
      const hint = document.getElementById(`ex7_hint_${it.id}`);
      const hasValid = picked.length > 0 && picked.every(w => it.valid.includes(w));
      if (hasValid) correct++;
      if (row) {
        row.classList.toggle('is-correct', hasValid);
        row.classList.toggle('is-wrong', !hasValid);
      }
      if (hint) hint.textContent = hasValid ? '✓ Chính xác!' : `→ ${it.valid.join(', ')}`;
    });
  }

  if (exId === 8) {
    total = DATA.ex8.items.length;
    DATA.ex8.items.forEach(it => {
      const row = document.getElementById(`ex8_row_${it.id}`);
      const hint = document.getElementById(`ex8_hint_${it.id}`);
      const ok = STATE.ex8[it.id] === it.ans;
      if (ok) correct++;
      if (row) {
        row.classList.toggle('is-correct', ok);
        row.classList.toggle('is-wrong', !ok);
      }
      if (hint) hint.textContent = ok ? '✓' : `→ ${it.ans}`;
    });
  }

  if (exId === 9) {
    total = DATA.ex9.length;
    DATA.ex9.forEach(it => {
      const row = document.getElementById(`ex9_row_${it.id}`);
      const hint = document.getElementById(`ex9_hint_${it.id}`);
      const ok = STATE.ex9[it.id] === it.ans;
      if (ok) correct++;
      if (row) {
        row.classList.toggle('is-correct', ok);
        row.classList.toggle('is-wrong', !ok);
      }
      if (hint) hint.textContent = ok ? '✓' : `→ ${it.ans}`;
    });
  }

  if (exId === 10) {
    const blanks = DATA.ex10.convs.flatMap(c => c.lines.filter(l => l.blankId));
    total = blanks.length;
    blanks.forEach(b => {
      const lineEl = document.getElementById(`ex10_line_${b.blankId}`);
      const hint = document.getElementById(`ex10_hint_${b.blankId}`);
      const ok = STATE.ex10[b.blankId] === b.ans;
      if (ok) correct++;
      if (lineEl) {
        lineEl.classList.toggle('is-correct', ok);
        lineEl.classList.toggle('is-wrong', !ok);
      }
      if (hint) hint.textContent = ok ? '✓' : `→ ${b.ans}`;
    });
  }

  if (exId === 11) {
    total = PHONEMES.length;
    PHONEMES.forEach((ph, i) => {
      const raw = STATE.ex11Extra[ph] || '';
      const words = raw.toLowerCase().split(/[,;\s]+/).map(x => x.trim()).filter(Boolean);
      const uniqueValid = [...new Set(words.filter(w => DATA.ex11.poolBySound[ph].includes(w)))];
      const ok = uniqueValid.length >= 2;
      if (ok) correct++;
      const tr = document.getElementById(`ex11_tr_${i}`);
      const hint = document.getElementById(`ex11_hint_${i}`);
      if (tr) {
        tr.classList.toggle('is-correct', ok);
        tr.classList.toggle('is-wrong', !ok);
      }
      if (hint) {
        hint.textContent = ok
          ? `✓ Tuyệt vời (${uniqueValid.join(', ')})`
          : `Đáp án mẫu: ${DATA.ex11.poolBySound[ph].slice(0, 3).join(', ')}`;
      }
    });
  }

  const pill = document.getElementById(`scorePill_ex${exId}`);
  const fb = document.getElementById(`feedback_ex${exId}`);
  const tab = document.getElementById(`tabBtn_${exId}`);
  if (pill) pill.textContent = `Điểm: ${correct} / ${total}`;
  if (fb) fb.textContent = `Kết quả Bài ${exId}: Đúng ${correct}/${total} câu (Đã lưu vào 📜 Lịch sử).`;
  if (tab) tab.classList.toggle('completed', correct === total);

  if (!silent) {
    const meta = EX_TITLES[exId - 1];
    recordHistoryEntry({
      type: 'single',
      exId,
      title: `Bài ${exId}: ${meta ? meta.short.replace(/^Ex \d+:\s*/, '') : ''}`,
      correct,
      total
    });
    if (correct === total && total > 0) {
      launchConfetti(45);
      showToast(`🎉 Xuất sắc! Bài ${exId} đúng tuyệt đối ${correct}/${total} câu! (Đã lưu lịch sử)`);
    } else {
      showToast(`📝 Bài ${exId}: Đúng ${correct}/${total} câu — Đã lưu vào Lịch sử!`);
    }
  }
  return { correct, total };
}

function gradeAllExercises() {
  let grandCorrect = 0;
  let grandTotal = 0;
  const breakdown = [];

  for (let i = 1; i <= 11; i++) {
    const res = gradeExercise(i, true);
    grandCorrect += res.correct;
    grandTotal += res.total;
    breakdown.push({
      exId: i,
      short: EX_TITLES[i - 1].short,
      correct: res.correct,
      total: res.total
    });
  }

  const numScore = grandTotal > 0 ? (grandCorrect / grandTotal) * 10 : 0;
  const tenScale = numScore.toFixed(1);
  const name = document.getElementById('studentName').value.trim();
  const cls = document.getElementById('studentClass').value.trim();

  recordHistoryEntry({
    type: 'full',
    exId: null,
    title: 'Nộp toàn bộ 11 bài tập Unit 7',
    correct: grandCorrect,
    total: grandTotal,
    breakdown
  });

  document.getElementById('modalStudentInfo').textContent =
    name ? `Kết quả của ${name}${cls ? ' – Lớp ' + cls : ''}` : 'Chúc mừng em đã hoàn thành bài ôn tập!';
  document.getElementById('modalScorePoint').textContent = `${tenScale}`;
  document.getElementById('modalScoreRaw').textContent = `${grandCorrect} / ${grandTotal} ý đúng`;

  const stickerImg = document.getElementById('modalStickerGif');
  let msg = 'Em hãy xem lại các câu tô đỏ để ghi nhớ cách phát âm chuẩn nhé! 💪';
  if (numScore >= 9) {
    msg = 'Xuất sắc! Em nắm cực vững cả 6 nguyên âm của Unit 7! 🏆';
    if (stickerImg) stickerImg.src = STICKER_GIFS.trophy;
    launchConfetti(90);
  } else if (numScore >= 7.5) {
    msg = 'Làm tốt lắm! Chỉ còn vài từ dễ nhầm lẫn nhỏ thôi! 🌟';
    if (stickerImg) stickerImg.src = STICKER_GIFS.starStruck;
    launchConfetti(55);
  } else {
    if (stickerImg) stickerImg.src = STICKER_GIFS.biceps;
  }
  document.getElementById('modalFeedbackMsg').textContent = msg;
  document.getElementById('resultModal').classList.add('open');
}

function closeModal() {
  document.getElementById('resultModal').classList.remove('open');
}

function resetSingleExercise(id) {
  if (id === 1) STATE.ex1 = {};
  if (id === 2) { STATE.ex2 = { '/iː/': [], '/ɪ/': [], '/e/': [], '/æ/': [], '/ʌ/': [], '/ɑː/': [] }; STATE.ex2SelectedWord = null; }
  if (id === 3) STATE.ex3 = {};
  if (id === 4) STATE.ex4 = {};
  if (id === 5) STATE.ex5 = {};
  if (id === 6) STATE.ex6 = {};
  if (id === 7) STATE.ex7 = {};
  if (id === 8) STATE.ex8 = {};
  if (id === 9) STATE.ex9 = {};
  if (id === 10) STATE.ex10 = {};
  if (id === 11) STATE.ex11Extra = { '/iː/': '', '/ɪ/': '', '/e/': '', '/æ/': '', '/ʌ/': '', '/ɑː/': '' };
  renderAllExercises();
  updateGlobalProgress();
}

// --- 7. PROGRESS TRACKER & CONFETTI CELEBRATION ---
function updateGlobalProgress() {
  const answered =
    Object.keys(STATE.ex1).length +
    getPlacedEx2Words().length +
    Object.keys(STATE.ex3).length +
    Object.keys(STATE.ex4).length +
    Object.keys(STATE.ex5).length +
    Object.keys(STATE.ex6).length +
    Object.values(STATE.ex7).filter(a => a && a.length > 0).length +
    Object.keys(STATE.ex8).length +
    Object.keys(STATE.ex9).length +
    Object.keys(STATE.ex10).length +
    Object.values(STATE.ex11Extra).filter(v => v.trim().length > 0).length;

  const totalItems = 10 + 18 + 15 + 10 + 18 + 15 + 12 + 12 + 10 + 7 + 6; // 133 items
  const pct = Math.min(100, Math.round((answered / totalItems) * 100));
  document.getElementById('globalProgressFill').style.width = `${pct}%`;
  document.getElementById('globalProgressText').textContent = `${pct}% (${answered}/${totalItems})`;
}

function launchConfetti(count = 60) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#38bdf8', '#fbbf24', '#34d399', '#fb7185', '#2dd4bf', '#f8fafc'];
  const pieces = Array.from({ length: count }, () => ({
    x: window.innerWidth * (0.2 + Math.random() * 0.6),
    y: window.innerHeight * 0.28,
    vx: (Math.random() - 0.5) * 13,
    vy: -Math.random() * 12 - 4,
    size: 6 + Math.random() * 6,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.24,
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: 1
  }));

  let frame = 0;
  function tick() {
    frame++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.34;
      p.rot += p.vrot;
      if (frame > 55) p.alpha -= 0.025;
      if (p.alpha > 0 && p.y < canvas.height + 30) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
    });
    if (alive && frame < 120) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(tick);
}

// --- 8. TOAST, PROFILE PERSISTENCE & INITIALIZATION ---
function showToast(msg) {
  const t = document.getElementById('toastMsg');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove('show'), 2800);
}

function loadSavedProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (!raw) return;
    const prof = JSON.parse(raw);
    if (prof.name) document.getElementById('studentName').value = prof.name;
    if (prof.cls) document.getElementById('studentClass').value = prof.cls;
  } catch {
    // ignore
  }
}

function bindProfilePersistence() {
  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify({
        name: document.getElementById('studentName').value,
        cls: document.getElementById('studentClass').value
      }));
    } catch {
      // ignore
    }
  };
  document.getElementById('studentName').addEventListener('input', save);
  document.getElementById('studentClass').addEventListener('input', save);
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('studentDate').valueAsDate = new Date();
  loadSavedProfile();
  bindProfilePersistence();
  initEx6Targets();
  renderTabs();
  renderAllExercises();
  updateGlobalProgress();
  updateHistoryBadge(false);

  document.getElementById('btnToggleViewMode').addEventListener('click', (e) => {
    STATE.viewAll = !STATE.viewAll;
    e.currentTarget.textContent = STATE.viewAll
      ? '🎯 Chế độ làm từng bài một'
      : '📋 Xem tất cả bài tập cùng lúc';
    renderTabs();
    renderAllExercises();
  });

  document.getElementById('btnCheckAll').addEventListener('click', gradeAllExercises);
  document.getElementById('btnOpenHistory').addEventListener('click', openHistoryModal);

  document.getElementById('historyModal').addEventListener('click', (e) => {
    if (e.target.id === 'historyModal') closeHistoryModal();
  });
  document.getElementById('resultModal').addEventListener('click', (e) => {
    if (e.target.id === 'resultModal') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeHistoryModal();
      closeModal();
    }
  });

  document.getElementById('btnResetAll').addEventListener('click', () => {
    if (!confirm('Em có chắc muốn xóa toàn bộ câu trả lời hiện tại để làm lại từ đầu không? (Lịch sử đã lưu vẫn được giữ nguyên)')) return;
    for (let i = 1; i <= 11; i++) resetSingleExercise(i);
    showToast('🔄 Đã làm mới bài tập! Lịch sử các lần nộp vẫn được lưu.');
  });

  document.getElementById('btnShareLink').addEventListener('click', () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      showToast('🔗 Đã copy link bài tập! Giáo viên có thể gửi ngay cho học sinh.');
    });
  });
});
