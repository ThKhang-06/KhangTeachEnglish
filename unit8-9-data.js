/* ==========================================================================
   UNIT 8 (/ɒ/ clock) & UNIT 9 (/ɔː/ ball) - DATA & BONUS EXERCISES
   Source: Ship or Sheep? (Pages 29–35) + D:\Listening (A60–A65)
   Author: Đặng Thái Khang (0374726829)
   ========================================================================== */

window.UNIT8_DATA = {
  id: 8,
  code: 'UNIT 8',
  phoneme: '/ɒ/',
  anchorWord: 'clock',
  title: 'UNIT 8 – /ɒ/ (clock)',
  subtitle: 'Phân biệt cặp âm ngắn /æ/ (hat) – /ɒ/ (hot), trọng âm câu, quảng cáo "Onwash" và ngữ điệu gợi ý vs. mệnh lệnh.',
  introDialogue: [
    { sp: 'A', text: "What's wrong?" },
    { sp: 'B', text: "I've got a really bad backache." },
    { sp: 'A', text: "I'm sorry to hear that." }
  ],
  theory: {
    steps: [
      { label: '1a', text: 'Luyện âm /æ/ trước (mở rộng miệng sang hai bên, lưỡi hạ thấp phía trước). Bấm nghe và lặp lại.' },
      { label: '1b', text: 'Để phát âm /ɒ/, lùi lưỡi nhẹ về phía sau, hạ thấp cuống lưỡi và hơi chu nhẹ môi tròn lại.' },
      { label: '1c', text: 'Nghe và lặp lại luân phiên cả hai âm ngắn: /æ/ (miệng dẹt ngang) và /ɒ/ (miệng tròn mở).' }
    ],
    compare: [
      { ipa: '/æ/', shape: 'Môi mở rộng sang hai bên (như đang cười nhẹ), lưỡi đặt thấp ở phía trước.', sample: 'hat, cat, back' },
      { ipa: '/ɒ/', shape: 'Môi hơi tròn lại và đưa nhẹ ra trước, lưỡi lùi về phía sau, âm phát ngắn và dứt khoát.', sample: 'hot, cot, box' }
    ]
  },
  minimalPairs: [
    { id: 1, w1: 'hat', s1: "It's hat weather.", w2: 'hot', s2: "It's hot weather.", icon1: '🧢', icon2: '☀️' },
    { id: 2, w1: 'cat', s1: "He's got a white cat.", w2: 'cot', s2: "He's got a white cot.", icon1: '🐱', icon2: '🛏️' },
    { id: 3, w1: 'fax', s1: 'Look for the fax.', w2: 'fox', s2: 'Look for the fox.', icon1: '📠', icon2: '🦊' },
    { id: 4, w1: 'sack', s1: 'Put it in a sack.', w2: 'sock', s2: 'Put it in a sock.', icon1: '🛍️', icon2: '🧦' },
    { id: 5, w1: 'tap', s1: 'Turn that tap slowly.', w2: 'top', s2: 'Turn that top slowly.', icon1: '🚰', icon2: '🪀' },
    { id: 6, w1: 'backs', s1: 'I can see their backs.', w2: 'box', s2: 'I can see their box.', icon1: '👥', icon2: '📦' }
  ],
  stressExercise: {
    options: [
      { k: 'oOOo', label: 'oOOo (Example: Pair 1)' },
      { k: 'a', label: 'a) OooO' },
      { k: 'b', label: 'b) ooooOO' },
      { k: 'c', label: 'c) ooOoO' },
      { k: 'd', label: 'd) OoOoO' },
      { k: 'e', label: 'e) OoooO' }
    ],
    items: [
      { id: 2, pairText: "Pair 2: He's got a white cat. / He's got a white cot.", ans: 'b' },
      { id: 3, pairText: 'Pair 3: Look for the fax. / Look for the fox.', ans: 'a' },
      { id: 4, pairText: 'Pair 4: Put it in a sack. / Put it in a sock.', ans: 'c' },
      { id: 5, pairText: 'Pair 5: Turn that tap slowly. / Turn that top slowly.', ans: 'd' },
      { id: 6, pairText: 'Pair 6: I can see their backs. / I can see their box.', ans: 'e' }
    ]
  },
  tickQuiz: [
    { id: 1, a: 'cat', b: 'cot', ans: 'b', sentence: "He's got a white cot in the bedroom." },
    { id: 2, a: 'sack', b: 'sock', ans: 'a', sentence: 'Put all the potatoes in a big sack.' },
    { id: 3, a: 'tap', b: 'top', ans: 'b', sentence: 'Turn that wooden top slowly.' },
    { id: 4, a: 'Pat', b: 'pot', ans: 'b', sentence: 'There is hot soup in the pot.' },
    { id: 5, a: 'baddie', b: 'body', ans: 'b', sentence: 'He takes good care of his body.' },
    { id: 6, a: 'black', b: 'block', ans: 'a', sentence: 'She bought a new black jacket.' }
  ],
  dialogue: {
    practiceWords: ['soft', 'hot', 'long', 'strong', 'popular', 'horrible', 'wants', 'what', 'wrong', 'socks', 'job', 'got', 'often', 'sorry', 'washing', 'Mrs Bloggs'],
    box: ['soft', 'hot', 'long', 'strong', 'popular', 'horrible'],
    lines: [
      { sp: 'VOICE A', text: "What's wrong with you, Mrs Bloggs?" },
      { sp: 'MRS BLOGGS', pre: "What's wrong with me? I want a holiday from this", blankId: 1, post: 'job of washing socks!', ans: 'horrible' },
      { sp: 'VOICE B', text: "Buy a bottle of 'Onwash', Mrs Bloggs!" },
      { sp: 'VOICE C', pre: "'Onwash' is so", blankId: 2, mid: 'and', blankId2: 3, post: '.', ans1: 'soft', ans2: 'strong' },
      { sp: 'VOICE D', pre: "You don't want lots of", blankId: 4, post: "water with 'Onwash'.", ans: 'hot' },
      { sp: 'VOICE A', pre: "It's not a", blankId: 5, post: "job with 'Onwash'.", ans: 'long' },
      { sp: 'VOICE B', text: "Use 'Onwash' often." },
      { sp: 'VOICE C', text: "You won't be sorry when you've got 'Onwash'." },
      { sp: 'VOICE D', text: "Everybody wants 'Onwash'." },
      { sp: 'EVERYBODY', pre: "'Onwash' is so", blankId: 6, post: '!', ans: 'popular' }
    ]
  },
  intonation: {
    rule: 'Ngữ điệu đi LÊN (↗) trong câu gợi ý nghe lịch sự và thân thiện hơn; ngữ điệu đi XUỐNG (↘) trong câu mệnh lệnh nghe dứt khoát và ít thân thiện hơn.',
    examples: [
      { text: 'Have a holiday, Mrs Bloggs.', stressed: 'holiday' },
      { text: 'Stop washing, Mr Wong.', stressed: 'washing' },
      { text: "Don't drop that pot, Ms Morris.", stressed: 'drop / pot' },
      { text: 'Put it on the box, Miss Johnson.', stressed: 'box' }
    ],
    dictation: [
      { id: 1, text: 'Put these socks in the top drawer, John.', target: 'drawer', defaultAns: 'command', hint: 'Câu mẫu trong sách: ↘ command' },
      { id: 2, text: 'Put it on top of the box.', target: 'box', ans: 'command' },
      { id: 3, text: 'Make the coffee hot, Mrs Wong.', target: 'hot', ans: 'suggestion' },
      { id: 4, text: "Don't wash these socks in the washing machine, Robin.", target: 'washing', ans: 'command' },
      { id: 5, text: "Don't go to the wrong office.", target: 'office', ans: 'suggestion' },
      { id: 6, text: 'Go to the shops, Oscar.', target: 'shops', ans: 'suggestion' },
      { id: 7, text: "Don't go to the wrong doctor, Bronwen.", target: 'doctor', ans: 'command' }
    ]
  },
  spellingRules: [
    { id: 1, label: 'Cách viết phổ biến nhất của /ɒ/ (ví dụ: clock, hot, sock, box, sorry)', ans: 'o' },
    { id: 2, label: 'Chữ cái viết sau w / wh / qu tạo âm /ɒ/ (ví dụ: want, wash, what, watch)', ans: 'a' },
    { id: 3, label: 'Cụm chữ cái đặc biệt trong "because", "sausage", "Australia"', ans: 'au' }
  ],
  bonusExercises: {
    oddOneOut: [
      { id: 1, options: [{ k: 'A', w: 'clock' }, { k: 'B', w: 'sock' }, { k: 'C', w: 'hat' }, { k: 'D', w: 'box' }], ans: 'C', explain: 'hat phát âm là /æ/, các từ còn lại là /ɒ/.' },
      { id: 2, options: [{ k: 'A', w: 'wash' }, { k: 'B', w: 'cat' }, { k: 'C', w: 'want' }, { k: 'D', w: 'what' }], ans: 'B', explain: 'cat là /æ/; wash, want, what đều đọc âm /ɒ/ sau chữ w/wh.' },
      { id: 3, options: [{ k: 'A', w: 'hot' }, { k: 'B', w: 'cot' }, { k: 'C', w: 'pot' }, { k: 'D', w: 'port' }], ans: 'D', explain: 'port là âm dài /ɔː/, các từ còn lại là âm ngắn /ɒ/.' },
      { id: 4, options: [{ k: 'A', w: 'doctor' }, { k: 'B', w: 'office' }, { k: 'C', w: 'morning' }, { k: 'D', w: 'holiday' }], ans: 'C', explain: 'morning có âm /ɔː/, còn doctor, office, holiday là /ɒ/.' }
    ],
    classifyWords: ['back', 'box', 'sack', 'sock', 'tap', 'top', 'black', 'block', 'hat', 'hot'],
    classifyKey: {
      '/æ/': ['back', 'sack', 'tap', 'black', 'hat'],
      '/ɒ/': ['box', 'sock', 'top', 'block', 'hot']
    },
    listenType: [
      { id: 1, full: 'bottle', clue: 'b _ _ t l e (cái chai Onwash)' },
      { id: 2, full: 'popular', clue: 'p _ p u l a r (được ưa chuộng)' },
      { id: 3, full: 'holiday', clue: 'h _ l i d a y (kỳ nghỉ)' },
      { id: 4, full: 'doctor', clue: 'd _ c t o r (bác sĩ)' }
    ]
  }
};

window.UNIT9_DATA = {
  id: 9,
  code: 'UNIT 9',
  phoneme: '/ɔː/',
  anchorWord: 'ball',
  title: 'UNIT 9 – /ɔː/ (ball)',
  subtitle: 'Phân biệt âm ngắn /ɒ/ (clock) và âm dài /ɔː/ (ball), kèm đủ file nghe gốc từ D:\\Listening (A60 – A65).',
  audioTracks: {
    wordsAB: 'audio/60 - A60.mp3',
    sentencesCD: 'audio/61 - A61.mp3',
    tickF: 'audio/62 - A62.mp3',
    dialogue3B: 'audio/63 - A63.mp3',
    intonation4A: 'audio/64 - A64.mp3',
    intonation4B: 'audio/65 - A65.mp3'
  },
  introDialogue: [
    { sp: 'A', text: 'Dawn always goes for a jog in the morning.' },
    { sp: 'B', text: 'Don? Jogging? In the morning?' },
    { sp: 'A', text: "No, not Don! His daughter-in-law, Dawn. She's very sporty." }
  ],
  theory: {
    steps: [
      { label: '1a', text: 'Luyện âm ngắn /ɒ/ trước (xem Unit 8, trang 29). Nghe và lặp lại.' },
      { label: '1b', text: 'Để tạo âm dài /ɔː/, nâng phần sau lưỡi cao hơn một chút và tròn môi rõ hơn rồi kéo dài hơi.' },
      { label: '1c', text: 'So sánh trực tiếp: /ɒ/ là nguyên âm NGẮN và dứt khoát; /ɔː/ là nguyên âm DÀI.' }
    ],
    compare: [
      { ipa: '/ɒ/', shape: 'Âm ngắn, thả lỏng hơn một chút, kết thúc nhanh.', sample: 'Don, cod, shot, pot, spot' },
      { ipa: '/ɔː/', shape: 'Âm dài, môi tròn sâu hơn, phần cuống lưỡi nâng cao hơn.', sample: 'Dawn, cord, short, port, sport' }
    ]
  },
  minimalPairs: [
    { id: 1, w1: 'Don', s1: 'Is your name Don?', w2: 'Dawn', s2: 'Is your name Dawn?', icon1: '👨', icon2: '👩' },
    { id: 2, w1: 'cod', s1: 'This cod was in the sea.', w2: 'cord', s2: 'This cord was in the sea.', icon1: '🐟', icon2: '🪢' },
    { id: 3, w1: 'shot', s1: 'He was shot.', w2: 'short', s2: 'He was short.', icon1: '💥', icon2: '📏' },
    { id: 4, w1: 'pot', s1: "It's a small pot.", w2: 'port', s2: "It's a small port.", icon1: '🍲', icon2: '⚓' },
    { id: 5, w1: 'fox', s1: 'Look for the fox.', w2: 'forks', s2: 'Look for the forks.', icon1: '🦊', icon2: '🍴' },
    { id: 6, w1: 'spot', s1: "I don't like these spots.", w2: 'sport', s2: "I don't like these sports.", icon1: '🔴', icon2: '🎾' }
  ],
  // Verified directly from 60 - A60.mp3 (2B)
  minimalPairWords2B: [
    { id: 1, pair: 'Don / Dawn', ans: '1,1,2,2,1' },
    { id: 2, pair: 'cod / cord', ans: '2,2,1,1,1' },
    { id: 3, pair: 'shot / short', ans: '1,1,2,1,2' },
    { id: 4, pair: 'pot / port', ans: '1,2,1,2,1' },
    { id: 5, pair: 'fox / forks', ans: '2,2,2,1,1' },
    { id: 6, pair: 'spot / sport', ans: '2,1,1,2,1' }
  ],
  // Verified directly from 61 - A61.mp3 (2D)
  minimalPairSentences2D: [
    { id: 1, label: 'Sentence 1 (Look for the...)', ans: '2' },
    { id: 2, label: "Sentence 2 (It's a small...)", ans: '2' },
    { id: 3, label: 'Sentence 3 (Is your name...)', ans: '1' },
    { id: 4, label: 'Sentence 4 (He was...)', ans: '2' },
    { id: 5, label: 'Sentence 5 (This ... was in the sea)', ans: '1' },
    { id: 6, label: "Sentence 6 (I don't like these...)", ans: '1' }
  ],
  // Verified directly from 62 - A62.mp3 (2F)
  tickQuiz: [
    { id: 1, a: 'spots', b: 'sports', ans: 'b', transcript: "My doctor doesn't like these sports." },
    { id: 2, a: 'pots', b: 'ports', ans: 'a', transcript: 'These pots are very dirty.' },
    { id: 3, a: 'cod', b: 'cord', ans: 'b', transcript: 'Look at that white cord on the water.' },
    { id: 4, a: 'shot', b: 'short', ans: 'a', transcript: 'Mr Smith was shot.' },
    { id: 5, a: 'Rod', b: 'roared', ans: 'a', transcript: 'The lion walked towards Tom and Rod.' },
    { id: 6, a: 'what a', b: 'water', ans: 'a', transcript: 'I said, "What a dog!"' }
  ],
  dialogue: {
    practiceWords: ['Laura', 'morning', 'walking', 'towards', 'airport', 'awful', 'always', 'reporter', 'report', 'sports', 'York', 'fault'],
    title: 'Sports report from Radio Station 4 (A63)',
    lines: [
      { sp: 'ANNOUNCER', text: 'This morning the Roarers football team arrived back from York. Laura Short is our sports reporter, and she was at the airport.' },
      { sp: 'LAURA SHORT', text: "Good morning, listeners. This is Laura Short. All the footballers are walking towards me. Here's George Ball, the goalkeeper. Good morning, George." },
      { sp: 'GEORGE BALL', text: 'Good morning. Are you a reporter?' },
      { sp: 'LAURA SHORT', text: "Yes, George. I'm Laura Short from Radio Station 4. Tell us about the football match with York." },
      { sp: 'GEORGE BALL', text: "Well, it was awful. We lost. And the score was forty-four, four. But it wasn't my fault, Laura." },
      { sp: 'LAURA SHORT', text: 'Whose fault was it, George?' },
      { sp: 'GEORGE BALL', text: 'The forwards.' },
      { sp: 'LAURA SHORT', text: 'The forwards?' },
      { sp: 'GEORGE BALL', text: 'Yes. The forwards. They were always falling over or losing the ball!' }
    ]
  },
  intonation: {
    rule: 'Khi muốn bày tỏ sự NGẠC NHIÊN (Surprise), giọng nói đi LÊN thật cao ở phần thông tin gây bất ngờ!',
    examplesA64: [
      { sp: 'A', text: 'Mr Short always plays football in the morning.' },
      { sp: 'B', text: 'In the morning? (Ngạc nhiên về thời gian)' },
      { sp: 'C', text: 'Mr Short? (Ngạc nhiên về người chơi)' },
      { sp: 'D', text: 'Football? (Ngạc nhiên về môn thể thao)' },
      { sp: 'E', text: 'Always? (Ngạc nhiên về tần suất)' }
    ],
    practiceA65: [
      { id: 1, prompt: "I've put the ball in the drawer.", target: 'in the drawer', expected: 'In the drawer?' },
      { id: 2, prompt: "It's too warm to go walking.", target: "It's too warm", expected: "It's too warm?" },
      { id: 3, prompt: 'Georgia was looking gorgeous this morning.', target: 'Georgia', expected: 'Georgia?' },
      { id: 4, prompt: 'Morgan has bought forty-five forks.', target: 'forty-five forks', expected: 'Forty-five forks?' },
      { id: 5, prompt: "I'm going to buy a horse.", target: 'a horse', expected: 'A horse?' },
      { id: 6, prompt: 'You ought to get up at four in the morning.', target: 'at four in the morning', expected: 'At four in the morning?' },
      { id: 7, prompt: 'I saw Orlando when I was in New York.', target: 'Orlando / New York', expected: 'Orlando? In New York?' },
      { id: 8, prompt: "It's your fault.", target: 'your fault', expected: 'My fault?' }
    ]
  },
  spellingRules: [
    { id: 1, label: 'Chữ cái trong "sport, short, fork, morning, horse, report"', ans: 'or' },
    { id: 2, label: 'Chữ cái trong "ball, always, falling, tall, talk, walk"', ans: 'a / al' },
    { id: 3, label: 'Chữ cái trong "awful, Dawn, saw, drawer"', ans: 'aw' },
    { id: 4, label: 'Chữ cái trong "fault, daughter, Laura, August"', ans: 'au' },
    { id: 5, label: 'Chữ cái trong "four, forty-four, door, towards, Roarers"', ans: 'our / oor / oar' }
  ],
  bonusExercises: {
    oddOneOut: [
      { id: 1, options: [{ k: 'A', w: 'ball' }, { k: 'B', w: 'sport' }, { k: 'C', w: 'clock' }, { k: 'D', w: 'horse' }], ans: 'C', explain: 'clock là âm ngắn /ɒ/; ball, sport, horse là âm dài /ɔː/.' },
      { id: 2, options: [{ k: 'A', w: 'fork' }, { k: 'B', w: 'fox' }, { k: 'C', w: 'cord' }, { k: 'D', w: 'port' }], ans: 'B', explain: 'fox là âm ngắn /ɒ/; fork, cord, port là /ɔː/.' },
      { id: 3, options: [{ k: 'A', w: 'warm' }, { k: 'B', w: 'wash' }, { k: 'C', w: 'walk' }, { k: 'D', w: 'water' }], ans: 'B', explain: 'wash đọc là /ɒ/ (/wɒʃ/); warm, walk, water đọc là /ɔː/.' },
      { id: 4, options: [{ k: 'A', w: 'awful' }, { k: 'B', w: 'morning' }, { k: 'C', w: 'sorry' }, { k: 'D', w: 'towards' }], ans: 'C', explain: 'sorry là âm ngắn /ɒ/; awful, morning, towards là /ɔː/.' }
    ],
    classifyWords: ['cod', 'cord', 'pot', 'port', 'shot', 'short', 'spot', 'sport', 'fox', 'forks'],
    classifyKey: {
      '/ɒ/': ['cod', 'pot', 'shot', 'spot', 'fox'],
      '/ɔː/': ['cord', 'port', 'short', 'sport', 'forks']
    },
    ipaMatch: [
      { id: 1, word: 'daughter', choices: ['/ˈdɒtə/', '/ˈdɔːtə/', '/ˈdætə/'], ans: '/ˈdɔːtə/' },
      { id: 2, word: 'goalkeeper', choices: ['/ˈɡəʊlkiːpə/', '/ˈɡɒlkiːpə/', '/ˈɡælkiːpə/'], ans: '/ˈɡəʊlkiːpə/' },
      { id: 3, word: 'awful', choices: ['/ˈɒfʊl/', '/ˈɔːfəl/', '/ˈæfəl/'], ans: '/ˈɔːfəl/' },
      { id: 4, word: 'forty-four', choices: ['/ˈfɔːti fɔː/', '/ˈfɒti fɒ/', '/ˈfɑːti fɑː/'], ans: '/ˈfɔːti fɔː/' }
    ]
  }
};
