/* ==========================================================================
   STOREFRONT NAVIGATION, THEME TOGGLE, VOICE RECORDER & UNIT 8 / 9 ENGINE
   Author: Đặng Thái Khang (0374726829)
   ========================================================================== */

const U89_STATE = {
  currentView: 'home',
  theme: 'dark',
  u8: {
    ttsTargets2F: {},
    tick2F: {},
    stress2E: {},
    dialogue3B: {},
    intonation4B: {},
    spelling5: {},
    bonusOdd: {},
    bonusClassify: { '/æ/': [], '/ɒ/': [] },
    bonusSelectedWord: null,
    bonusDictation: {}
  },
  u9: {
    words2B: {},
    sentences2D: {},
    tick2F: {},
    spelling5: {},
    bonusOdd: {},
    bonusClassify: { '/ɒ/': [], '/ɔː/': [] },
    bonusSelectedWord: null,
    bonusIpa: {}
  }
};

// --- 1. THEME, DRAWER, DROPDOWN & VIEW SWITCHING ---
function initTheme() {
  let saved = 'dark';
  try { saved = localStorage.getItem('unit_hub_theme_v1') || 'dark'; } catch {}
  applyTheme(saved);
}

function applyTheme(theme) {
  U89_STATE.theme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', U89_STATE.theme);
  try { localStorage.setItem('unit_hub_theme_v1', U89_STATE.theme); } catch {}
  const btn = document.getElementById('btnThemeToggle');
  if (btn) {
    const icon = btn.querySelector('.theme-icon');
    if (icon) icon.textContent = U89_STATE.theme === 'light' ? '🌙' : '☀️';
  }
}

function toggleTheme() {
  const next = U89_STATE.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  showToast(next === 'light' ? '☀️ Đã bật Chế độ Sáng!' : '🌙 Đã bật Chế độ Tối!');
}

function openCategoryDrawer() {
  document.getElementById('categoryDrawer')?.classList.add('open');
}

function closeCategoryDrawer() {
  document.getElementById('categoryDrawer')?.classList.remove('open');
}

function toggleUnitDropdown() {
  document.getElementById('unitDropdownMenu')?.classList.toggle('open');
}

function closeUnitDropdown() {
  document.getElementById('unitDropdownMenu')?.classList.remove('open');
}

function switchUnitView(viewName) {
  U89_STATE.currentView = viewName;
  const map = {
    home: 'viewHome',
    unit7: 'viewUnit7',
    unit8: 'viewUnit8',
    unit9: 'viewUnit9',
    sol4d: 'viewSol4D',
    author: 'viewAuthor'
  };
  Object.keys(map).forEach(k => {
    const el = document.getElementById(map[k]);
    if (el) el.classList.toggle('hidden-view', k !== viewName);
  });

  document.getElementById('topNavHome')?.classList.toggle('active', viewName === 'home');
  document.getElementById('topNavAuthor')?.classList.toggle('active', viewName === 'author');
  document.getElementById('btnUnitDropdown')?.classList.toggle('active', ['unit7', 'unit8', 'unit9', 'sol4d'].includes(viewName));

  window.scrollTo({ top: 0, behavior: 'smooth' });
  updateUnifiedProgress();
}

function copyPhoneNumber() {
  navigator.clipboard.writeText('0374726829').then(() => {
    showToast('📞 Đã sao chép SĐT tác giả Đặng Thái Khang: 0374726829');
  });
}

function copyShareLink() {
  if (typeof copyStudentLinkWithSheet === 'function') {
    copyStudentLinkWithSheet();
    return;
  }
  navigator.clipboard.writeText(window.location.href).then(() => {
    showToast('🔗 Đã copy link học liệu! Có thể gửi ngay cho học sinh.');
  });
}

function resetCurrentUnitConfirm() {
  if (U89_STATE.currentView === 'unit8') {
    U89_STATE.u8 = {
      ttsTargets2F: {}, tick2F: {}, stress2E: {}, dialogue3B: {},
      intonation4B: {}, spelling5: {}, bonusOdd: {},
      bonusClassify: { '/æ/': [], '/ɒ/': [] }, bonusSelectedWord: null, bonusDictation: {}
    };
    initU8Targets();
    renderUnit8();
    showToast('🔄 Đã làm mới Unit 8!');
  } else if (U89_STATE.currentView === 'unit9') {
    U89_STATE.u9 = {
      words2B: {}, sentences2D: {}, tick2F: {}, spelling5: {},
      bonusOdd: {}, bonusClassify: { '/ɒ/': [], '/ɔː/': [] }, bonusSelectedWord: null, bonusIpa: {}
    };
    renderUnit9();
    showToast('🔄 Đã làm mới Unit 9!');
  } else if (U89_STATE.currentView === 'sol4d') {
    if (typeof resetSol4D === 'function') resetSol4D();
  } else {
    if (confirm('Em có chắc muốn làm lại toàn bộ Unit 7 không?')) {
      for (let i = 1; i <= 11; i++) resetSingleExercise(i);
      showToast('🔄 Đã làm mới Unit 7!');
    }
  }
  updateUnifiedProgress();
}

// --- 2. VOICE RECORDER STUDIO (MEDIARECORDER + SPEECH RECOGNITION) ---
const RECORDERS = {};

function toggleVoiceRecorder(slotId) {
  const btn = document.getElementById(`recBtn_${slotId}`);
  const audioEl = document.getElementById(`recPlay_${slotId}`);
  const statusEl = document.getElementById(`recStatus_${slotId}`);

  if (RECORDERS[slotId] && RECORDERS[slotId].state === 'recording') {
    RECORDERS[slotId].stop();
    return;
  }

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    if (statusEl) statusEl.textContent = '⚠️ Trình duyệt không hỗ trợ ghi âm trực tiếp.';
    return;
  }

  navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
    const chunks = [];
    const mr = new MediaRecorder(stream);
    RECORDERS[slotId] = mr;

    mr.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
    mr.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      const blob = new Blob(chunks, { type: 'audio/webm' });
      const url = URL.createObjectURL(blob);
      if (audioEl) {
        audioEl.src = url;
        audioEl.style.display = 'block';
      }
      if (btn) {
        btn.classList.remove('recording');
        btn.textContent = '🎙️ Ghi âm lại';
      }
      if (statusEl) statusEl.textContent = '✅ Đã ghi âm xong! Bấm Play bên dưới để tự nghe lại giọng đọc của em.';
    };

    mr.start();
    if (btn) {
      btn.classList.add('recording');
      btn.textContent = '⏹️ Dừng ghi âm';
    }
    if (statusEl) statusEl.textContent = '🔴 Đang thu âm... Hãy đọc to đoạn hội thoại/câu bằng tiếng Anh!';
  }).catch(() => {
    if (statusEl) statusEl.textContent = '⚠️ Chưa cấp quyền Micro. Hãy cho phép Micro trên trình duyệt để ghi âm nhé!';
  });
}

function checkSpeechForText(targetText, fbId, btnId) {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const fb = document.getElementById(fbId);
  const btn = document.getElementById(btnId);
  if (!SpeechRec) {
    if (fb) {
      fb.style.display = 'block';
      fb.textContent = '⚠️ Trình duyệt chưa hỗ trợ chấm phát âm AI (Hãy dùng Chrome/Edge, hoặc dùng nút 🎙️ Ghi âm để tự nghe lại).';
    }
    return;
  }
  const rec = new SpeechRec();
  rec.lang = 'en-GB';
  rec.interimResults = false;
  if (btn) { btn.classList.add('recording'); btn.textContent = '🔴 Đang nghe...'; }
  if (fb) { fb.style.display = 'block'; fb.textContent = `Hãy đọc to: "${targetText}"`; }

  rec.onresult = (e) => {
    const spoken = e.results[0][0].transcript;
    const tWords = targetText.toLowerCase().replace(/[.,!?']/g, '').split(/\s+/).filter(Boolean);
    const sWords = spoken.toLowerCase().replace(/[.,!?']/g, '').split(/\s+/).filter(Boolean);
    const matched = tWords.filter(w => sWords.includes(w)).length;
    const pct = Math.round((matched / Math.max(1, tWords.length)) * 100);
    if (fb) {
      fb.innerHTML = `🎧 Máy nghe được: <strong>"${spoken}"</strong> — Độ khớp: <strong style="color:${pct >= 65 ? 'var(--success)' : 'var(--accent)'}">${pct}%</strong>`;
    }
  };
  rec.onerror = () => { if (fb) fb.textContent = 'Không nghe rõ hoặc chưa bật Micro. Thử lại nhé!'; };
  rec.onend = () => { if (btn) { btn.classList.remove('recording'); btn.textContent = '🗣️ Chấm phát âm AI'; } };
  rec.start();
}

// --- 3. UNIT 8 (/ɒ/ clock) RENDERER & GRADING ---
function initU8Targets() {
  window.UNIT8_DATA.tickQuiz.forEach(item => {
    U89_STATE.u8.ttsTargets2F[item.id] = item.ans === 'a' ? item.a : item.b;
  });
}

function speakUnit8Dialogue() {
  const full = "What's wrong with you, Mrs Bloggs? What's wrong with me? I want a holiday from this horrible job of washing socks! Buy a bottle of Onwash, Mrs Bloggs! Onwash is so soft and strong. You don't want lots of hot water with Onwash. It's not a long job with Onwash. Use Onwash often. You won't be sorry when you've got Onwash. Everybody wants Onwash. Onwash is so popular!";
  speakWord(full);
}

function renderUnit8() {
  const d = window.UNIT8_DATA;
  const el = document.getElementById('unit8Workspace');
  if (!el) return;

  el.innerHTML = `
    <!-- UNIT 8 HERO & INTRO -->
    <section class="hero-card" style="margin-bottom:22px;">
      <div class="hero-grid">
        <div class="hero-copy">
          <span class="hero-eyebrow">UNIT 8 · SHIP OR SHEEP? (TRANG 29–32)</span>
          <h1 class="hero-title">${d.title}</h1>
          <p class="hero-subtitle">${d.subtitle}</p>
        </div>
        <div class="hero-mascot-cluster" aria-hidden="true">
          <div class="mascot-main-badge">
            <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f98a/512.gif" alt="" width="76" height="76" />
            <div class="mascot-speech">Short &amp; Rounded /ɒ/!</div>
          </div>
        </div>
      </div>

      <div style="background:rgba(15,23,42,0.52); border:1px solid rgba(255,255,255,0.18); border-radius:14px; padding:14px 18px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
        <div>
          ${d.introDialogue.map(l => `<div><strong>${l.sp}:</strong> ${l.text}</div>`).join('')}
        </div>
        <button type="button" class="btn btn-primary" onclick="speakWord('What is wrong? I have got a really bad backache. I am sorry to hear that.')">🔊 Nghe hội thoại mở đầu</button>
      </div>
    </section>

    <!-- PART 1: GIẢNG KIẾN THỨC KHẨU HÌNH -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 1 · LÝ THUYẾT &amp; KHẨU HÌNH</span>
          <h2 class="ex-title">1. Target sound /ɒ/ (Giảng bài chi tiết theo sách)</h2>
          <p class="ex-desc">Cách đặt lưỡi và tròn môi phân biệt âm ngắn /æ/ và âm ngắn /ɒ/.</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn-audio" onclick="speakWord('hat, cat, back')">🔊 Nghe /æ/</button>
          <button type="button" class="btn-audio" onclick="speakWord('clock, hot, box')">🔊 Nghe /ɒ/</button>
        </div>
      </div>

      <ul style="list-style:none; display:flex; flex-direction:column; gap:8px; margin-bottom:16px;">
        ${d.theory.steps.map(s => `<li><strong>${s.label}.</strong> ${s.text}</li>`).join('')}
      </ul>

      <div class="theory-compare-grid">
        ${d.theory.compare.map(c => `
          <div class="theory-sound-box">
            <div class="tsb-ipa">${c.ipa}</div>
            <p style="margin:6px 0; color:var(--text-secondary);">${c.shape}</p>
            <div style="font-weight:700; color:var(--primary);">Ví dụ: ${c.sample}</div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- PART 2: MINIMAL PAIRS & TICK QUIZ -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 2 · MINIMAL PAIRS &amp; NGHE TICK</span>
          <h2 class="ex-title">2. Minimal Pairs: Sound 1 /æ/ vs. Sound 2 /ɒ/</h2>
          <p class="ex-desc">Bấm vào từng từ hoặc câu để nghe đối chiếu phát âm Anh-Anh, sau đó làm bài tập Stress (2e) và Tick ô trống (2f).</p>
        </div>
        <div class="ex-score-pill" id="scorePill_u8_mp">Chưa chấm</div>
      </div>

      <div class="mp-grid" style="margin-bottom:22px;">
        ${d.minimalPairs.map(mp => `
          <div class="mp-card">
            <div class="mp-side" onclick="speakWord('${mp.w1}. ${mp.s1}')">
              <div class="mp-word"><span>${mp.icon1} ${mp.w1}</span> <span>🔊</span></div>
              <div class="mp-sent">${mp.s1}</div>
            </div>
            <div class="mp-side" onclick="speakWord('${mp.w2}. ${mp.s2}')">
              <div class="mp-word"><span>${mp.icon2} ${mp.w2}</span> <span>🔊</span></div>
              <div class="mp-sent">${mp.s2}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <h3 style="margin-bottom:10px; color:var(--accent);">2e. Sentence Stress (Ghép câu với mẫu trọng âm: O = âm nhấn mạnh, o = âm yếu)</h3>
      <div class="sentence-list" style="margin-bottom:22px;">
        ${d.stressExercise.items.map(it => `
          <div class="sentence-row" id="u8_stress_row_${it.id}">
            <div>
              <strong>${it.pairText}</strong>
              <span id="u8_stress_hint_${it.id}" class="answer-hint"></span>
            </div>
            <div style="display:flex; gap:8px; align-items:center;">
              <button type="button" class="btn-audio" onclick="speakWord('${it.pairText.replace(/Pair \d+: /,'').replace(/'/g,"\\'")}')">🔊 Nghe</button>
              <select class="styled-select" onchange="U89_STATE.u8.stress2E[${it.id}] = this.value; updateUnifiedProgress();">
                <option value="">-- Chọn mẫu trọng âm --</option>
                ${d.stressExercise.options.filter(o => o.k !== 'oOOo').map(o => `<option value="${o.k}" ${U89_STATE.u8.stress2E[it.id] === o.k ? 'selected' : ''}>${o.label}</option>`).join('')}
              </select>
            </div>
          </div>
        `).join('')}
      </div>

      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
        <h3 style="color:var(--accent);">2f. Tick (✓) the words a) or b) that you hear in the sentences</h3>
        <button type="button" class="btn btn-outline" onclick="shuffleU8Tick()">🔀 Đổi đề nghe ngẫu nhiên</button>
      </div>
      <div class="tick-grid">
        ${d.tickQuiz.map(q => {
          const picked = U89_STATE.u8.tick2F[q.id] || '';
          const targetWord = U89_STATE.u8.ttsTargets2F[q.id] || (q.ans === 'a' ? q.a : q.b);
          const readSent = targetWord === q.b ? q.sentence : q.sentence.replace(q.b, q.a);
          return `
            <div class="tick-row" id="u8_tick_row_${q.id}">
              <div style="display:flex; align-items:center; gap:8px;">
                <strong>${q.id}.</strong>
                <button type="button" class="btn-audio" onclick="speakWord('${readSent.replace(/'/g, "\\'")}', this)">🔊 Nghe</button>
              </div>
              <div class="tick-choices">
                <button type="button" class="tick-box-btn ${picked === 'a' ? 'checked' : ''}" onclick="pickU8Tick(${q.id}, 'a')">
                  <span class="tick-square">${picked === 'a' ? '✓' : ''}</span> a) ${q.a}
                </button>
                <button type="button" class="tick-box-btn ${picked === 'b' ? 'checked' : ''}" onclick="pickU8Tick(${q.id}, 'b')">
                  <span class="tick-square">${picked === 'b' ? '✓' : ''}</span> b) ${q.b}
                </button>
              </div>
              <span id="u8_tick_hint_${q.id}" class="answer-hint"></span>
            </div>
          `;
        }).join('')}
      </div>

      <div class="ex-footer">
        <span id="fb_u8_mp" style="font-weight:700; color:var(--text-secondary);">Hoàn thành phần 2e &amp; 2f rồi bấm kiểm tra.</span>
        <button type="button" class="btn btn-primary" onclick="gradeUnit8Section('mp')">✓ Kiểm tra Phần 2</button>
      </div>
    </section>

    <!-- PART 3: DIALOGUE 'ONWASH' + RECORDING -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 3 · DIALOGUE &amp; SPEAKING</span>
          <h2 class="ex-title">3. TV Advertisement for 'Onwash' (Trang 30–31)</h2>
          <p class="ex-desc">Luyện từ vựng âm /ɒ/, điền 6 tính từ vào đoạn quảng cáo rồi ghi âm giọng đọc của em!</p>
        </div>
        <div class="ex-score-pill" id="scorePill_u8_dlg">Chưa chấm</div>
      </div>

      <div class="word-bank">
        <span class="word-bank-label">3a. Bấm để nghe từ:</span>
        ${d.dialogue.practiceWords.map(w => `<span class="bank-chip" onclick="speakWord('${w}')">${w} 🔊</span>`).join('')}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:10px;">
        <strong>3b. Điền tính từ thích hợp (soft, hot, long, strong, popular, horrible):</strong>
        <button type="button" class="btn btn-primary" onclick="speakUnit8Dialogue()">🔊 Nghe toàn bộ quảng cáo Onwash</button>
      </div>

      <div class="conv-card">
        ${d.dialogue.lines.map(l => {
          if (!l.blankId) return `<div class="conv-line"><span class="speaker-tag">${l.sp}:</span>${l.text}</div>`;
          const makeOpts = (bid) => `<option value="">-- chọn --</option>` + d.dialogue.box.map(w => `<option value="${w}" ${U89_STATE.u8.dialogue3B[bid] === w ? 'selected' : ''}>${w}</option>`).join('');
          if (l.blankId2) {
            return `
              <div class="conv-line" id="u8_dlg_line_${l.blankId}">
                <span class="speaker-tag">${l.sp}:</span>${l.pre}
                <select class="blank-select" onchange="U89_STATE.u8.dialogue3B[2]=this.value; updateUnifiedProgress();">${makeOpts(2)}</select>
                ${l.mid}
                <select class="blank-select" onchange="U89_STATE.u8.dialogue3B[3]=this.value; updateUnifiedProgress();">${makeOpts(3)}</select>
                ${l.post}
                <span id="u8_dlg_hint_2" class="answer-hint"></span>
              </div>
            `;
          }
          return `
            <div class="conv-line" id="u8_dlg_line_${l.blankId}">
              <span class="speaker-tag">${l.sp}:</span>${l.pre}
              <select class="blank-select" onchange="U89_STATE.u8.dialogue3B[${l.blankId}]=this.value; updateUnifiedProgress();">${makeOpts(l.blankId)}</select>
              ${l.post}
              <span id="u8_dlg_hint_${l.blankId}" class="answer-hint"></span>
            </div>
          `;
        }).join('')}
      </div>

      <div class="recorder-studio">
        <div>
          <strong>3c. Luyện nói &amp; Ghi âm so sánh giọng đọc (Record your voice):</strong>
          <div id="recStatus_u8_3c" style="font-size:0.88rem; color:var(--text-muted); margin-top:3px;">Bấm nút Ghi âm để đọc đoạn quảng cáo 'Onwash' và nghe lại giọng mình.</div>
          <audio id="recPlay_u8_3c" controls style="display:none; margin-top:8px; height:36px;"></audio>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn-mic" id="recBtn_u8_3c" onclick="toggleVoiceRecorder('u8_3c')">🎙️ Ghi âm giọng đọc</button>
          <button type="button" class="btn btn-outline" id="aiBtn_u8_3c" onclick="checkSpeechForText('Onwash is so soft and strong. Everybody wants Onwash.', 'recStatus_u8_3c', 'aiBtn_u8_3c')">🗣️ Chấm phát âm AI</button>
        </div>
      </div>

      <div class="ex-footer">
        <span id="fb_u8_dlg" style="font-weight:700; color:var(--text-secondary);">Điền đủ 6 ô trống rồi bấm kiểm tra.</span>
        <button type="button" class="btn btn-primary" onclick="gradeUnit8Section('dlg')">✓ Kiểm tra Phần 3</button>
      </div>
    </section>

    <!-- PART 4 & 5: INTONATION & SPELLING -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 4 &amp; 5 · INTONATION &amp; SPELLING</span>
          <h2 class="ex-title">4. Intonation (Suggestions ↗ vs. Commands ↘) &amp; 5. Spelling /ɒ/</h2>
          <p class="ex-desc">${d.intonation.rule}</p>
        </div>
        <div class="ex-score-pill" id="scorePill_u8_int">Chưa chấm</div>
      </div>

      <div class="sentence-list" style="margin-bottom:20px;">
        ${d.intonation.dictation.map(it => `
          <div class="sentence-row" id="u8_int_row_${it.id}">
            <div>
              <strong>${it.id}.</strong> ${it.text}
              ${it.hint ? `<small style="color:var(--accent); margin-left:6px;">(${it.hint})</small>` : ''}
              <span id="u8_int_hint_${it.id}" class="answer-hint"></span>
            </div>
            <div style="display:flex; gap:8px; align-items:center;">
              <button type="button" class="btn-audio" onclick="speakWord('${it.text.replace(/'/g, "\\'")}')">🔊 Nghe</button>
              <select class="styled-select" onchange="U89_STATE.u8.intonation4B[${it.id}]=this.value; updateUnifiedProgress();">
                <option value="">-- Ngữ điệu --</option>
                <option value="suggestion" ${(U89_STATE.u8.intonation4B[it.id] || it.defaultAns) === 'suggestion' ? 'selected' : ''}>↗ Suggestion (Lịch sự)</option>
                <option value="command" ${(U89_STATE.u8.intonation4B[it.id] || it.defaultAns) === 'command' ? 'selected' : ''}>↘ Command (Mệnh lệnh)</option>
              </select>
            </div>
          </div>
        `).join('')}
      </div>

      <h3 style="margin-bottom:10px; color:var(--accent);">5. Spelling Rules for /ɒ/</h3>
      <div class="sentence-list">
        ${d.spellingRules.map(sp => `
          <div class="sentence-row" id="u8_sp_row_${sp.id}">
            <span><strong>${sp.id}.</strong> ${sp.label}</span>
            <div style="display:flex; align-items:center; gap:8px;">
              <select class="styled-select" onchange="U89_STATE.u8.spelling5[${sp.id}]=this.value; updateUnifiedProgress();">
                <option value="">-- Chọn chữ cái --</option>
                <option value="o" ${U89_STATE.u8.spelling5[sp.id] === 'o' ? 'selected' : ''}>o</option>
                <option value="a" ${U89_STATE.u8.spelling5[sp.id] === 'a' ? 'selected' : ''}>a</option>
                <option value="au" ${U89_STATE.u8.spelling5[sp.id] === 'au' ? 'selected' : ''}>au</option>
              </select>
              <span id="u8_sp_hint_${sp.id}" class="answer-hint"></span>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="ex-footer">
        <span id="fb_u8_int" style="font-weight:700; color:var(--text-secondary);">Kiểm tra Phần 4 &amp; 5.</span>
        <button type="button" class="btn btn-primary" onclick="gradeUnit8Section('int')">✓ Kiểm tra Phần 4 &amp; 5</button>
      </div>
    </section>

    <!-- PART 6: BONUS DIVERSE EXERCISES (TỰ THIẾT KẾ MỞ RỘNG UNIT 8) -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 6 · BÀI TẬP MỞ RỘNG ĐA DẠNG</span>
          <h2 class="ex-title">Luyện Tập Tổng Hợp Unit 8 (Odd One Out, Phân Loại &amp; Nghe Gõ Từ)</h2>
          <p class="ex-desc">Bài tập phát triển thêm giúp học sinh làm chủ hoàn toàn âm /ɒ/ so với /æ/ và /ɔː/.</p>
        </div>
        <div class="ex-score-pill" id="scorePill_u8_bonus">Chưa chấm</div>
      </div>

      <h3 style="margin-bottom:10px; color:var(--accent);">6A. Odd One Out (Chọn từ có nguyên âm phát âm khác)</h3>
      <div class="odd-grid" style="margin-bottom:22px;">
        ${d.bonusExercises.oddOneOut.map(q => `
          <div class="odd-item" id="u8_odd_row_${q.id}">
            <div class="odd-qnum"><span>Câu ${q.id}</span><span id="u8_odd_hint_${q.id}" class="answer-hint"></span></div>
            <div class="odd-options">
              ${q.options.map(o => `
                <div class="odd-option ${U89_STATE.u8.bonusOdd[q.id] === o.k ? 'selected' : ''}" onclick="U89_STATE.u8.bonusOdd[${q.id}]='${o.k}'; renderUnit8(); updateUnifiedProgress();">
                  <span><strong>${o.k}.</strong> ${o.w}</span>
                  <button type="button" class="btn-audio" onclick="event.stopPropagation(); speakWord('${o.w}', this)">🔊</button>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>

      <h3 style="margin-bottom:10px; color:var(--accent);">6B. Phân loại từ vào 2 cột âm /æ/ và /ɒ/ (Bấm chọn từ rồi bấm vào cột)</h3>
      <div id="u8ClassifyBox" style="margin-bottom:22px;">${renderU8ClassifyHtml()}</div>

      <h3 style="margin-bottom:10px; color:var(--accent);">6C. Nghe và gõ chính xác từ vựng Unit 8 (Listen &amp; Type)</h3>
      <div class="complete-grid">
        ${d.bonusExercises.listenType.map(lt => `
          <div class="complete-card" id="u8_dict_card_${lt.id}">
            <div class="complete-card-top">
              <strong>${lt.id}. ${lt.clue}</strong>
              <button type="button" class="btn-audio" onclick="speakWord('${lt.full}', this)">🔊 Nghe</button>
            </div>
            <input type="text" class="extra-input" placeholder="Gõ từ nghe được..." value="${U89_STATE.u8.bonusDictation[lt.id] || ''}" oninput="U89_STATE.u8.bonusDictation[${lt.id}]=this.value; updateUnifiedProgress();" />
            <span id="u8_dict_hint_${lt.id}" class="answer-hint"></span>
          </div>
        `).join('')}
      </div>

      <div class="ex-footer">
        <span id="fb_u8_bonus" style="font-weight:700; color:var(--text-secondary);">Kiểm tra bài tập mở rộng Unit 8.</span>
        <button type="button" class="btn btn-primary" onclick="gradeUnit8Section('bonus')">✓ Kiểm tra Phần 6</button>
      </div>
    </section>
  `;
}

function renderU8ClassifyHtml() {
  const d = window.UNIT8_DATA.bonusExercises;
  const placed = new Set([...U89_STATE.u8.bonusClassify['/æ/'], ...U89_STATE.u8.bonusClassify['/ɒ/']]);
  const bank = d.classifyWords.map(w => `
    <span class="bank-chip ${placed.has(w) ? 'used-chip' : ''} ${U89_STATE.u8.bonusSelectedWord === w ? 'active-chip' : ''}"
          onclick="if(!${placed.has(w)}){ U89_STATE.u8.bonusSelectedWord = (U89_STATE.u8.bonusSelectedWord==='${w}'?null:'${w}'); document.getElementById('u8ClassifyBox').innerHTML=renderU8ClassifyHtml(); }">
      ${w} <span onclick="event.stopPropagation(); speakWord('${w}')">🔊</span>
    </span>
  `).join('');

  const cols = ['/æ/', '/ɒ/'].map(ph => `
    <div class="classify-col ${U89_STATE.u8.bonusSelectedWord ? 'ready-target' : ''}"
         onclick="if(U89_STATE.u8.bonusSelectedWord){ U89_STATE.u8.bonusClassify['${ph}'].push(U89_STATE.u8.bonusSelectedWord); U89_STATE.u8.bonusSelectedWord=null; document.getElementById('u8ClassifyBox').innerHTML=renderU8ClassifyHtml(); updateUnifiedProgress(); }">
      <div class="classify-col-header">${ph}</div>
      <div class="classify-col-body">
        ${U89_STATE.u8.bonusClassify[ph].map(w => `
          <div class="placed-chip" id="u8_cls_${w}" onclick="event.stopPropagation(); U89_STATE.u8.bonusClassify['${ph}']=U89_STATE.u8.bonusClassify['${ph}'].filter(x=>x!=='${w}'); document.getElementById('u8ClassifyBox').innerHTML=renderU8ClassifyHtml(); updateUnifiedProgress();">
            <span>${w}</span><span class="remove-x">✕</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  return `<div class="word-bank"><span class="word-bank-label">Word Box:</span>${bank}</div><div class="classify-columns">${cols}</div>`;
}

function pickU8Tick(id, choice) {
  U89_STATE.u8.tick2F[id] = choice;
  renderUnit8();
  updateUnifiedProgress();
}

function shuffleU8Tick() {
  window.UNIT8_DATA.tickQuiz.forEach(item => {
    U89_STATE.u8.ttsTargets2F[item.id] = Math.random() < 0.5 ? item.a : item.b;
  });
  U89_STATE.u8.tick2F = {};
  renderUnit8();
  showToast('🔀 Đã đổi bộ từ nghe ngẫu nhiên mới cho Unit 8 (2f)!');
}

function gradeUnit8Section(sec, silent = false) {
  const d = window.UNIT8_DATA;
  let correct = 0, total = 0;

  if (sec === 'mp') {
    d.stressExercise.items.forEach(it => {
      total++;
      const ok = U89_STATE.u8.stress2E[it.id] === it.ans;
      if (ok) correct++;
      const row = document.getElementById(`u8_stress_row_${it.id}`);
      const hint = document.getElementById(`u8_stress_hint_${it.id}`);
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓' : `→ ${it.ans})`;
    });
    d.tickQuiz.forEach(q => {
      total++;
      const targetWord = U89_STATE.u8.ttsTargets2F[q.id] || (q.ans === 'a' ? q.a : q.b);
      const expectedLetter = targetWord === q.a ? 'a' : 'b';
      const ok = U89_STATE.u8.tick2F[q.id] === expectedLetter;
      if (ok) correct++;
      const row = document.getElementById(`u8_tick_row_${q.id}`);
      const hint = document.getElementById(`u8_tick_hint_${q.id}`);
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓' : `→ ${expectedLetter}) ${targetWord}`;
    });
  }

  if (sec === 'dlg') {
    const keys = { 1: 'horrible', 2: 'soft', 3: 'strong', 4: 'hot', 5: 'long', 6: 'popular' };
    Object.keys(keys).forEach(k => {
      total++;
      const ok = U89_STATE.u8.dialogue3B[k] === keys[k];
      if (ok) correct++;
      const hint = document.getElementById(`u8_dlg_hint_${k}`);
      if (hint) hint.textContent = ok ? '✓' : `→ ${keys[k]}`;
    });
  }

  if (sec === 'int') {
    d.intonation.dictation.slice(1).forEach(it => {
      total++;
      const ok = U89_STATE.u8.intonation4B[it.id] === it.ans;
      if (ok) correct++;
      const row = document.getElementById(`u8_int_row_${it.id}`);
      const hint = document.getElementById(`u8_int_hint_${it.id}`);
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓' : `→ ${it.ans}`;
    });
    d.spellingRules.forEach(sp => {
      total++;
      const ok = U89_STATE.u8.spelling5[sp.id] === sp.ans;
      if (ok) correct++;
      const row = document.getElementById(`u8_sp_row_${sp.id}`);
      const hint = document.getElementById(`u8_sp_hint_${sp.id}`);
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓' : `→ ${sp.ans}`;
    });
  }

  if (sec === 'bonus') {
    d.bonusExercises.oddOneOut.forEach(q => {
      total++;
      const ok = U89_STATE.u8.bonusOdd[q.id] === q.ans;
      if (ok) correct++;
      const row = document.getElementById(`u8_odd_row_${q.id}`);
      const hint = document.getElementById(`u8_odd_hint_${q.id}`);
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? `✓ ${q.explain}` : `→ ${q.ans} (${q.explain})`;
    });
    ['/æ/', '/ɒ/'].forEach(ph => {
      U89_STATE.u8.bonusClassify[ph].forEach(w => {
        const ok = d.bonusExercises.classifyKey[ph].includes(w);
        if (ok) correct++;
        const chip = document.getElementById(`u8_cls_${w}`);
        if (chip) { chip.classList.toggle('is-correct', ok); chip.classList.toggle('is-wrong', !ok); }
      });
    });
    total += d.bonusExercises.classifyWords.length;

    d.bonusExercises.listenType.forEach(lt => {
      total++;
      const val = (U89_STATE.u8.bonusDictation[lt.id] || '').trim().toLowerCase();
      const ok = val === lt.full;
      if (ok) correct++;
      const card = document.getElementById(`u8_dict_card_${lt.id}`);
      const hint = document.getElementById(`u8_dict_hint_${lt.id}`);
      if (card) { card.classList.toggle('is-correct', ok); card.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓ Chính xác!' : `→ ${lt.full}`;
    });
  }

  const pill = document.getElementById(`scorePill_u8_${sec}`);
  const fb = document.getElementById(`fb_u8_${sec}`);
  if (pill) pill.textContent = `Điểm: ${correct} / ${total}`;
  if (fb) fb.textContent = `Kết quả: Đúng ${correct}/${total} ý (Đã lưu lịch sử).`;

  if (!silent) {
    recordHistoryEntry({ type: 'single', exId: `U8-${sec}`, title: `Unit 8 (/ɒ/ clock) – Phần ${sec.toUpperCase()}`, correct, total });
    if (correct === total && total > 0) launchConfetti(50);
    showToast(`📝 Unit 8 (${sec}): Đúng ${correct}/${total} — Đã lưu lịch sử!`);
  }
  return { correct, total };
}

// --- 4. UNIT 9 (/ɔː/ ball) RENDERER & GRADING (WITH REAL MP3 TRACKS A60-A65) ---
function renderUnit9() {
  const d = window.UNIT9_DATA;
  const el = document.getElementById('unit9Workspace');
  if (!el) return;

  el.innerHTML = `
    <!-- UNIT 9 HERO & INTRO -->
    <section class="hero-card" style="margin-bottom:22px;">
      <div class="hero-grid">
        <div class="hero-copy">
          <span class="hero-eyebrow">UNIT 9 · SHIP OR SHEEP? (TRANG 33–35) · AUDIO A60–A65</span>
          <h1 class="hero-title">${d.title}</h1>
          <p class="hero-subtitle">${d.subtitle}</p>
        </div>
        <div class="hero-mascot-cluster" aria-hidden="true">
          <div class="mascot-main-badge">
            <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f680/512.gif" alt="" width="76" height="76" />
            <div class="mascot-speech">Long Rounded /ɔː/!</div>
          </div>
        </div>
      </div>

      <div style="background:rgba(15,23,42,0.52); border:1px solid rgba(255,255,255,0.18); border-radius:14px; padding:14px 18px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
        <div>
          ${d.introDialogue.map(l => `<div><strong>${l.sp}:</strong> ${l.text}</div>`).join('')}
        </div>
        <button type="button" class="btn btn-primary" onclick="speakWord('Dawn always goes for a jog in the morning. Don? Jogging? In the morning? No, not Don! His daughter-in-law, Dawn. She is very sporty.')">🔊 Nghe hội thoại mở đầu</button>
      </div>
    </section>

    <!-- PART 1: TARGET SOUND /ɔː/ -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 1 · LÝ THUYẾT &amp; KHẨU HÌNH</span>
          <h2 class="ex-title">1. Target sound /ɔː/ (ball) – Phân biệt âm ngắn /ɒ/ và âm dài /ɔː/</h2>
          <p class="ex-desc">So sánh độ dài hơi và vị trí cuống lưỡi giữa /ɒ/ (ngắn) và /ɔː/ (dài).</p>
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn-audio" onclick="speakWord('Don, cod, spot')">🔊 Nghe /ɒ/</button>
          <button type="button" class="btn-audio" onclick="speakWord('Dawn, cord, sport')">🔊 Nghe /ɔː/</button>
        </div>
      </div>

      <ul style="list-style:none; display:flex; flex-direction:column; gap:8px; margin-bottom:16px;">
        ${d.theory.steps.map(s => `<li><strong>${s.label}.</strong> ${s.text}</li>`).join('')}
      </ul>

      <div class="theory-compare-grid">
        ${d.theory.compare.map(c => `
          <div class="theory-sound-box">
            <div class="tsb-ipa">${c.ipa}</div>
            <p style="margin:6px 0; color:var(--text-secondary);">${c.shape}</p>
            <div style="font-weight:700; color:var(--primary);">Ví dụ: ${c.sample}</div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- PART 2: MINIMAL PAIRS WITH REAL AUDIO A60, A61, A62 -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 2 · MINIMAL PAIRS (AUDIO GỐC A60 – A62)</span>
          <h2 class="ex-title">2. Minimal Pairs: /ɒ/ vs. /ɔː/ &amp; Bài Nghe Trực Tiếp Từ D:\Listening</h2>
          <p class="ex-desc">Phát trực tiếp file MP3 chuẩn từ đĩa gốc để làm bài 2b, 2d và 2f (Tick ô trống).</p>
        </div>
        <div class="ex-score-pill" id="scorePill_u9_mp">Chưa chấm</div>
      </div>

      <!-- Audio 60 - A60 -->
      <div class="audio-player-bar">
        <span class="audio-track-tag">🎧 Track A60 (2a &amp; 2b: Minimal pair words)</span>
        <audio controls preload="none" src="${d.audioTracks.wordsAB}"></audio>
      </div>

      <div class="mp-grid" style="margin-bottom:20px;">
        ${d.minimalPairs.map(mp => `
          <div class="mp-card">
            <div class="mp-side" onclick="speakWord('${mp.w1}. ${mp.s1}')">
              <div class="mp-word"><span>${mp.icon1} ${mp.w1}</span> <span>🔊</span></div>
              <div class="mp-sent">${mp.s1}</div>
            </div>
            <div class="mp-side" onclick="speakWord('${mp.w2}. ${mp.s2}')">
              <div class="mp-word"><span>${mp.icon2} ${mp.w2}</span> <span>🔊</span></div>
              <div class="mp-sent">${mp.s2}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <h3 style="margin-bottom:8px; color:var(--accent);">2b. Nghe Track A60 (phần 2B) và nhập dãy 5 số (1 cho /ɒ/, 2 cho /ɔː/, cách nhau bởi dấu phẩy)</h3>
      <div class="complete-grid" style="margin-bottom:22px;">
        ${d.minimalPairWords2B.map(p => `
          <div class="complete-card" id="u9_2b_card_${p.id}">
            <strong>Pair ${p.id}: ${p.pair}</strong>
            <input type="text" class="extra-input" placeholder="VD: 1, 1, 2, 2, 1" value="${U89_STATE.u9.words2B[p.id] || ''}" oninput="U89_STATE.u9.words2B[${p.id}]=this.value; updateUnifiedProgress();" />
            <span id="u9_2b_hint_${p.id}" class="answer-hint"></span>
          </div>
        `).join('')}
      </div>

      <!-- Audio 61 - A61 -->
      <div class="audio-player-bar">
        <span class="audio-track-tag">🎧 Track A61 (2c &amp; 2d: Minimal pair sentences)</span>
        <audio controls preload="none" src="${d.audioTracks.sentencesCD}"></audio>
      </div>

      <h3 style="margin-bottom:8px; color:var(--accent);">2d. Nghe 6 câu trong Track A61 (phần 2D) và chọn 1 (/ɒ/) hoặc 2 (/ɔː/)</h3>
      <div class="sentence-list" style="margin-bottom:22px;">
        ${d.minimalPairSentences2D.map(s => `
          <div class="sentence-row" id="u9_2d_row_${s.id}">
            <span><strong>${s.label}</strong> <span id="u9_2d_hint_${s.id}" class="answer-hint"></span></span>
            <div class="inline-pair">
              <button type="button" class="pair-btn ${U89_STATE.u9.sentences2D[s.id] === '1' ? 'selected' : ''}" onclick="U89_STATE.u9.sentences2D[${s.id}]='1'; renderUnit9(); updateUnifiedProgress();">1 (/ɒ/)</button>
              <button type="button" class="pair-btn ${U89_STATE.u9.sentences2D[s.id] === '2' ? 'selected' : ''}" onclick="U89_STATE.u9.sentences2D[${s.id}]='2'; renderUnit9(); updateUnifiedProgress();">2 (/ɔː/)</button>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Audio 62 - A62 -->
      <div class="audio-player-bar">
        <span class="audio-track-tag">🎧 Track A62 (2f: Tick the words you hear)</span>
        <audio controls preload="none" src="${d.audioTracks.tickF}"></audio>
      </div>

      <h3 style="margin-bottom:8px; color:var(--accent);">2f. Nghe Track A62 và Tick (✓) từ a) hoặc b) bạn nghe được</h3>
      <div class="tick-grid">
        ${d.tickQuiz.map(q => {
          const picked = U89_STATE.u9.tick2F[q.id] || '';
          return `
            <div class="tick-row" id="u9_tick_row_${q.id}">
              <strong>${q.id}.</strong>
              <div class="tick-choices">
                <button type="button" class="tick-box-btn ${picked === 'a' ? 'checked' : ''}" onclick="U89_STATE.u9.tick2F[${q.id}]='a'; renderUnit9(); updateUnifiedProgress();">
                  <span class="tick-square">${picked === 'a' ? '✓' : ''}</span> a) ${q.a}
                </button>
                <button type="button" class="tick-box-btn ${picked === 'b' ? 'checked' : ''}" onclick="U89_STATE.u9.tick2F[${q.id}]='b'; renderUnit9(); updateUnifiedProgress();">
                  <span class="tick-square">${picked === 'b' ? '✓' : ''}</span> b) ${q.b}
                </button>
              </div>
              <span id="u9_tick_hint_${q.id}" class="answer-hint"></span>
            </div>
          `;
        }).join('')}
      </div>

      <div class="ex-footer">
        <span id="fb_u9_mp" style="font-weight:700; color:var(--text-secondary);">Kiểm tra bài nghe Unit 9 (đối chiếu đáp án chuẩn file A60–A62).</span>
        <button type="button" class="btn btn-primary" onclick="gradeUnit9Section('mp')">✓ Kiểm tra Phần 2</button>
      </div>
    </section>

    <!-- PART 3: DIALOGUE RADIO STATION 4 (AUDIO A63) -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 3 · DIALOGUE &amp; RECORDING (A63)</span>
          <h2 class="ex-title">3. Sports Report from Radio Station 4 (Trang 34–35)</h2>
          <p class="ex-desc">Nghe bản tin thể thao chuẩn A63, bấm vào từng câu để luyện và ghi âm so sánh giọng đọc.</p>
        </div>
      </div>

      <div class="word-bank">
        <span class="word-bank-label">3a. Luyện từ vựng /ɔː/:</span>
        ${d.dialogue.practiceWords.map(w => `<span class="bank-chip" onclick="speakWord('${w}')">${w} 🔊</span>`).join('')}
      </div>

      <div class="audio-player-bar">
        <span class="audio-track-tag">🎧 Track A63 (3b: Sports report from Radio Station 4)</span>
        <audio controls preload="none" src="${d.audioTracks.dialogue3B}"></audio>
      </div>

      <div class="conv-card">
        ${d.dialogue.lines.map(l => `
          <div class="conv-line" style="display:flex; justify-content:space-between; gap:10px; align-items:center;">
            <div><span class="speaker-tag">${l.sp}:</span>${l.text}</div>
            <button type="button" class="btn-audio" onclick="speakWord('${l.text.replace(/'/g, "\\'")}', this)">🔊</button>
          </div>
        `).join('')}
      </div>

      <div class="recorder-studio">
        <div>
          <strong>3c. Ghi âm luyện đọc bản tin Sports Report (So sánh với Track A63):</strong>
          <div id="recStatus_u9_3c" style="font-size:0.88rem; color:var(--text-muted); margin-top:3px;">Bấm Ghi âm để đóng vai Laura Short hoặc George Ball!</div>
          <audio id="recPlay_u9_3c" controls style="display:none; margin-top:8px; height:36px;"></audio>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn-mic" id="recBtn_u9_3c" onclick="toggleVoiceRecorder('u9_3c')">🎙️ Ghi âm giọng đọc</button>
          <button type="button" class="btn btn-outline" id="aiBtn_u9_3c" onclick="checkSpeechForText('Good morning listeners. This is Laura Short from Radio Station 4.', 'recStatus_u9_3c', 'aiBtn_u9_3c')">🗣️ Chấm phát âm AI</button>
        </div>
      </div>
    </section>

    <!-- PART 4 & 5: SURPRISE INTONATION (A64, A65) & SPELLING -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 4 &amp; 5 · INTONATION (A64–A65) &amp; SPELLING</span>
          <h2 class="ex-title">4. Expressing Surprise (Ngữ điệu đi lên) &amp; 5. Spelling /ɔː/</h2>
          <p class="ex-desc">${d.intonation.rule}</p>
        </div>
        <div class="ex-score-pill" id="scorePill_u9_sp">Chưa chấm</div>
      </div>

      <div class="audio-player-bar">
        <span class="audio-track-tag">🎧 Track A64 (4a: Surprise intonation demo)</span>
        <audio controls preload="none" src="${d.audioTracks.intonation4A}"></audio>
      </div>

      <div class="audio-player-bar">
        <span class="audio-track-tag">🎧 Track A65 (4b: 8 câu luyện phản xạ ngạc nhiên)</span>
        <audio controls preload="none" src="${d.audioTracks.intonation4B}"></audio>
      </div>

      <div class="sentence-list" style="margin-bottom:20px;">
        ${d.intonation.practiceA65.map(p => `
          <div class="sentence-row">
            <div>
              <strong>${p.id}.</strong> ${p.prompt}
              <div style="font-size:0.9rem; color:var(--accent); font-weight:700;">→ Đáp lại đầy ngạc nhiên: "${p.expected}"</div>
            </div>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn-audio" onclick="speakWord('${p.expected.replace(/'/g, "\\'")}', this)">🔊 Nghe mẫu</button>
              <button type="button" class="btn-mic" id="u9_ai_int_${p.id}" onclick="checkSpeechForText('${p.expected.replace(/'/g, "\\'")}', 'u9_int_fb_${p.id}', 'u9_ai_int_${p.id}')">🎙️ Đọc lại</button>
            </div>
            <div id="u9_int_fb_${p.id}" class="speech-feedback" style="width:100%;"></div>
          </div>
        `).join('')}
      </div>

      <h3 style="margin-bottom:10px; color:var(--accent);">5. Spelling Rules for /ɔː/</h3>
      <div class="sentence-list">
        ${d.spellingRules.map(sp => `
          <div class="sentence-row" id="u9_sp_row_${sp.id}">
            <span><strong>${sp.id}.</strong> ${sp.label}</span>
            <div style="display:flex; align-items:center; gap:8px;">
              <select class="styled-select" onchange="U89_STATE.u9.spelling5[${sp.id}]=this.value; updateUnifiedProgress();">
                <option value="">-- Chọn vần --</option>
                <option value="or" ${U89_STATE.u9.spelling5[sp.id] === 'or' ? 'selected' : ''}>or</option>
                <option value="a / al" ${U89_STATE.u9.spelling5[sp.id] === 'a / al' ? 'selected' : ''}>a / al</option>
                <option value="aw" ${U89_STATE.u9.spelling5[sp.id] === 'aw' ? 'selected' : ''}>aw</option>
                <option value="au" ${U89_STATE.u9.spelling5[sp.id] === 'au' ? 'selected' : ''}>au</option>
                <option value="our / oor / oar" ${U89_STATE.u9.spelling5[sp.id] === 'our / oor / oar' ? 'selected' : ''}>our / oor / oar</option>
              </select>
              <span id="u9_sp_hint_${sp.id}" class="answer-hint"></span>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="ex-footer">
        <span id="fb_u9_sp" style="font-weight:700; color:var(--text-secondary);">Kiểm tra quy tắc chính tả /ɔː/.</span>
        <button type="button" class="btn btn-primary" onclick="gradeUnit9Section('sp')">✓ Kiểm tra Phần 5</button>
      </div>
    </section>

    <!-- PART 6: BONUS DIVERSE EXERCISES (UNIT 9) -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 6 · BÀI TẬP MỞ RỘNG ĐA DẠNG</span>
          <h2 class="ex-title">Luyện Tập Tổng Hợp Unit 9 (Odd One Out, Phân Loại &amp; Ghép Phiên Âm IPA)</h2>
          <p class="ex-desc">Củng cố khả năng phân biệt /ɒ/ và /ɔː/ qua nhiều dạng bài tập khác nhau.</p>
        </div>
        <div class="ex-score-pill" id="scorePill_u9_bonus">Chưa chấm</div>
      </div>

      <h3 style="margin-bottom:10px; color:var(--accent);">6A. Odd One Out</h3>
      <div class="odd-grid" style="margin-bottom:22px;">
        ${d.bonusExercises.oddOneOut.map(q => `
          <div class="odd-item" id="u9_odd_row_${q.id}">
            <div class="odd-qnum"><span>Câu ${q.id}</span><span id="u9_odd_hint_${q.id}" class="answer-hint"></span></div>
            <div class="odd-options">
              ${q.options.map(o => `
                <div class="odd-option ${U89_STATE.u9.bonusOdd[q.id] === o.k ? 'selected' : ''}" onclick="U89_STATE.u9.bonusOdd[${q.id}]='${o.k}'; renderUnit9(); updateUnifiedProgress();">
                  <span><strong>${o.k}.</strong> ${o.w}</span>
                  <button type="button" class="btn-audio" onclick="event.stopPropagation(); speakWord('${o.w}', this)">🔊</button>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>

      <h3 style="margin-bottom:10px; color:var(--accent);">6B. Phân loại cặp từ Minimal Pairs vào 2 cột /ɒ/ và /ɔː/</h3>
      <div id="u9ClassifyBox" style="margin-bottom:22px;">${renderU9ClassifyHtml()}</div>

      <h3 style="margin-bottom:10px; color:var(--accent);">6C. Chọn phiên âm IPA chính xác cho từ vựng Unit 9</h3>
      <div class="match-grid">
        ${d.bonusExercises.ipaMatch.map(it => `
          <div class="match-row" id="u9_ipa_row_${it.id}">
            <div class="match-word">
              <span><strong>${it.id}.</strong> ${it.word}</span>
              <button type="button" class="btn-audio" onclick="speakWord('${it.word}', this)">🔊</button>
            </div>
            <div>
              <select class="styled-select" onchange="U89_STATE.u9.bonusIpa[${it.id}]=this.value; updateUnifiedProgress();">
                <option value="">-- Chọn IPA --</option>
                ${it.choices.map(c => `<option value="${c}" ${U89_STATE.u9.bonusIpa[it.id] === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
              <span id="u9_ipa_hint_${it.id}" class="answer-hint"></span>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="ex-footer">
        <span id="fb_u9_bonus" style="font-weight:700; color:var(--text-secondary);">Kiểm tra bài tập mở rộng Unit 9.</span>
        <button type="button" class="btn btn-primary" onclick="gradeUnit9Section('bonus')">✓ Kiểm tra Phần 6</button>
      </div>
    </section>
  `;
}

function renderU9ClassifyHtml() {
  const d = window.UNIT9_DATA.bonusExercises;
  const placed = new Set([...U89_STATE.u9.bonusClassify['/ɒ/'], ...U89_STATE.u9.bonusClassify['/ɔː/']]);
  const bank = d.classifyWords.map(w => `
    <span class="bank-chip ${placed.has(w) ? 'used-chip' : ''} ${U89_STATE.u9.bonusSelectedWord === w ? 'active-chip' : ''}"
          onclick="if(!${placed.has(w)}){ U89_STATE.u9.bonusSelectedWord = (U89_STATE.u9.bonusSelectedWord==='${w}'?null:'${w}'); document.getElementById('u9ClassifyBox').innerHTML=renderU9ClassifyHtml(); }">
      ${w} <span onclick="event.stopPropagation(); speakWord('${w}')">🔊</span>
    </span>
  `).join('');

  const cols = ['/ɒ/', '/ɔː/'].map(ph => `
    <div class="classify-col ${U89_STATE.u9.bonusSelectedWord ? 'ready-target' : ''}"
         onclick="if(U89_STATE.u9.bonusSelectedWord){ U89_STATE.u9.bonusClassify['${ph}'].push(U89_STATE.u9.bonusSelectedWord); U89_STATE.u9.bonusSelectedWord=null; document.getElementById('u9ClassifyBox').innerHTML=renderU9ClassifyHtml(); updateUnifiedProgress(); }">
      <div class="classify-col-header">${ph}</div>
      <div class="classify-col-body">
        ${U89_STATE.u9.bonusClassify[ph].map(w => `
          <div class="placed-chip" id="u9_cls_${w}" onclick="event.stopPropagation(); U89_STATE.u9.bonusClassify['${ph}']=U89_STATE.u9.bonusClassify['${ph}'].filter(x=>x!=='${w}'); document.getElementById('u9ClassifyBox').innerHTML=renderU9ClassifyHtml(); updateUnifiedProgress();">
            <span>${w}</span><span class="remove-x">✕</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  return `<div class="word-bank"><span class="word-bank-label">Word Box:</span>${bank}</div><div class="classify-columns">${cols}</div>`;
}

function gradeUnit9Section(sec, silent = false) {
  const d = window.UNIT9_DATA;
  let correct = 0, total = 0;

  if (sec === 'mp') {
    d.minimalPairWords2B.forEach(p => {
      total++;
      const norm = (U89_STATE.u9.words2B[p.id] || '').replace(/[^12]/g, '').split('').join(',');
      const ok = norm === p.ans;
      if (ok) correct++;
      const card = document.getElementById(`u9_2b_card_${p.id}`);
      const hint = document.getElementById(`u9_2b_hint_${p.id}`);
      if (card) { card.classList.toggle('is-correct', ok); card.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓ Chính xác!' : `→ ${p.ans.replace(/,/g, ', ')}`;
    });

    d.minimalPairSentences2D.forEach(s => {
      total++;
      const ok = U89_STATE.u9.sentences2D[s.id] === s.ans;
      if (ok) correct++;
      const row = document.getElementById(`u9_2d_row_${s.id}`);
      const hint = document.getElementById(`u9_2d_hint_${s.id}`);
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓' : `→ ${s.ans}`;
    });

    d.tickQuiz.forEach(q => {
      total++;
      const ok = U89_STATE.u9.tick2F[q.id] === q.ans;
      if (ok) correct++;
      const row = document.getElementById(`u9_tick_row_${q.id}`);
      const hint = document.getElementById(`u9_tick_hint_${q.id}`);
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓' : `→ ${q.ans}) ${q.ans === 'a' ? q.a : q.b}`;
    });
  }

  if (sec === 'sp') {
    d.spellingRules.forEach(sp => {
      total++;
      const ok = U89_STATE.u9.spelling5[sp.id] === sp.ans;
      if (ok) correct++;
      const row = document.getElementById(`u9_sp_row_${sp.id}`);
      const hint = document.getElementById(`u9_sp_hint_${sp.id}`);
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓' : `→ ${sp.ans}`;
    });
  }

  if (sec === 'bonus') {
    d.bonusExercises.oddOneOut.forEach(q => {
      total++;
      const ok = U89_STATE.u9.bonusOdd[q.id] === q.ans;
      if (ok) correct++;
      const row = document.getElementById(`u9_odd_row_${q.id}`);
      const hint = document.getElementById(`u9_odd_hint_${q.id}`);
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? `✓ ${q.explain}` : `→ ${q.ans} (${q.explain})`;
    });
    ['/ɒ/', '/ɔː/'].forEach(ph => {
      U89_STATE.u9.bonusClassify[ph].forEach(w => {
        const ok = d.bonusExercises.classifyKey[ph].includes(w);
        if (ok) correct++;
        const chip = document.getElementById(`u9_cls_${w}`);
        if (chip) { chip.classList.toggle('is-correct', ok); chip.classList.toggle('is-wrong', !ok); }
      });
    });
    total += d.bonusExercises.classifyWords.length;

    d.bonusExercises.ipaMatch.forEach(it => {
      total++;
      const ok = U89_STATE.u9.bonusIpa[it.id] === it.ans;
      if (ok) correct++;
      const row = document.getElementById(`u9_ipa_row_${it.id}`);
      const hint = document.getElementById(`u9_ipa_hint_${it.id}`);
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓' : `→ ${it.ans}`;
    });
  }

  const pill = document.getElementById(`scorePill_u9_${sec}`);
  const fb = document.getElementById(`fb_u9_${sec}`);
  if (pill) pill.textContent = `Điểm: ${correct} / ${total}`;
  if (fb) fb.textContent = `Kết quả: Đúng ${correct}/${total} ý (Đã lưu lịch sử).`;

  if (!silent) {
    recordHistoryEntry({ type: 'single', exId: `U9-${sec}`, title: `Unit 9 (/ɔː/ ball) – Phần ${sec.toUpperCase()}`, correct, total });
    if (correct === total && total > 0) launchConfetti(50);
    showToast(`📝 Unit 9 (${sec}): Đúng ${correct}/${total} — Đã lưu lịch sử!`);
  }
  return { correct, total };
}

// --- 5. UNIFIED PROGRESS & GRADE ACTIVE UNIT ---
function updateUnifiedProgress() {
  if (U89_STATE.currentView === 'unit8') {
    const ans = Object.keys(U89_STATE.u8.stress2E).length + Object.keys(U89_STATE.u8.tick2F).length +
      Object.keys(U89_STATE.u8.dialogue3B).length + Object.keys(U89_STATE.u8.intonation4B).length +
      Object.keys(U89_STATE.u8.spelling5).length + Object.keys(U89_STATE.u8.bonusOdd).length +
      U89_STATE.u8.bonusClassify['/æ/'].length + U89_STATE.u8.bonusClassify['/ɒ/'].length +
      Object.values(U89_STATE.u8.bonusDictation).filter(x => x.trim()).length;
    const tot = 44;
    const pct = Math.min(100, Math.round((ans / tot) * 100));
    document.getElementById('globalProgressFill').style.width = `${pct}%`;
    document.getElementById('globalProgressText').textContent = `U8: ${pct}% (${ans}/${tot})`;
  } else if (U89_STATE.currentView === 'unit9') {
    const ans = Object.values(U89_STATE.u9.words2B).filter(x => x.trim()).length +
      Object.keys(U89_STATE.u9.sentences2D).length + Object.keys(U89_STATE.u9.tick2F).length +
      Object.keys(U89_STATE.u9.spelling5).length + Object.keys(U89_STATE.u9.bonusOdd).length +
      U89_STATE.u9.bonusClassify['/ɒ/'].length + U89_STATE.u9.bonusClassify['/ɔː/'].length +
      Object.keys(U89_STATE.u9.bonusIpa).length;
    const tot = 41;
    const pct = Math.min(100, Math.round((ans / tot) * 100));
    document.getElementById('globalProgressFill').style.width = `${pct}%`;
    document.getElementById('globalProgressText').textContent = `U9: ${pct}% (${ans}/${tot})`;
  } else if (U89_STATE.currentView === 'sol4d') {
    if (typeof updateSol4DProgress === 'function') updateSol4DProgress();
  } else {
    updateGlobalProgress();
  }
}

function submitActiveUnit() {
  if (U89_STATE.currentView === 'unit8') {
    const r1 = gradeUnit8Section('mp', true);
    const r2 = gradeUnit8Section('dlg', true);
    const r3 = gradeUnit8Section('int', true);
    const r4 = gradeUnit8Section('bonus', true);
    const c = r1.correct + r2.correct + r3.correct + r4.correct;
    const t = r1.total + r2.total + r3.total + r4.total;
    showFinalSummaryModal('Unit 8 (/ɒ/ clock)', c, t);
  } else if (U89_STATE.currentView === 'unit9') {
    const r1 = gradeUnit9Section('mp', true);
    const r2 = gradeUnit9Section('sp', true);
    const r3 = gradeUnit9Section('bonus', true);
    const c = r1.correct + r2.correct + r3.correct;
    const t = r1.total + r2.total + r3.total;
    showFinalSummaryModal('Unit 9 (/ɔː/ ball)', c, t);
  } else if (U89_STATE.currentView === 'sol4d') {
    if (typeof submitAllSol4D === 'function') submitAllSol4D();
  } else {
    if (U89_STATE.currentView !== 'unit7') switchUnitView('unit7');
    gradeAllExercises();
  }
}

function showFinalSummaryModal(unitLabel, correct, total) {
  const ten = total > 0 ? ((correct / total) * 10).toFixed(1) : '0.0';
  const name = (document.getElementById('studentName')?.value || '').trim();
  const cls = (document.getElementById('studentClass')?.value || '').trim();

  recordHistoryEntry({
    type: 'full',
    exId: null,
    title: `Nộp toàn bộ ${unitLabel}`,
    correct,
    total
  });

  document.getElementById('modalStudentInfo').textContent =
    name ? `${unitLabel} – ${name}${cls ? ' (' + cls + ')' : ''}` : `Kết quả ${unitLabel}`;
  document.getElementById('modalScorePoint').textContent = ten;
  document.getElementById('modalScoreRaw').textContent = `${correct} / ${total} ý đúng`;
  document.getElementById('modalFeedbackMsg').textContent =
    parseFloat(ten) >= 8 ? 'Xuất sắc! Em phát âm và nghe cực chuẩn!' : 'Em hãy nghe lại các câu tô đỏ để luyện thêm nhé!';
  if (parseFloat(ten) >= 8) launchConfetti(80);
  document.getElementById('resultModal').classList.add('open');
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initU8Targets();
  renderUnit8();
  renderUnit9();

  const checkBtn = document.getElementById('btnCheckAll');
  if (checkBtn) {
    const clone = checkBtn.cloneNode(true);
    checkBtn.parentNode.replaceChild(clone, checkBtn);
    clone.addEventListener('click', submitActiveUnit);
  }

  document.addEventListener('click', (e) => {
    const wrap = document.getElementById('unitDropdownWrap');
    if (wrap && !wrap.contains(e.target)) closeUnitDropdown();
  });
});
