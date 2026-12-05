/* ==========================================================================
   PRE-INTERMEDIATE SOLUTIONS – UNIT 4D ENGINE (THEORY + 10 PARTS + HISTORY)
   Author: Đặng Thái Khang (0374726829)
   ========================================================================== */

const SOL4D_STATE = {
  p1: {}, p2: {}, p3: {}, p4: {}, p5: {},
  p6: {}, p7: {}, p8: {}, p9: {}, p10mc: {}, p10rw: {}, bonus: {}
};

function normSolText(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[.,!?;:'"’]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function renderSol4D() {
  const d = window.SOLUTIONS_4D_DATA;
  const el = document.getElementById('sol4dWorkspace');
  if (!el || !d) return;

  el.innerHTML = `
    <!-- HERO UNIT 4D -->
    <section class="hero-card" style="margin-bottom:22px;">
      <div class="hero-grid">
        <div class="hero-copy">
          <span class="hero-eyebrow">PRE-INTERMEDIATE SOLUTIONS · GRAMMAR REVIEW</span>
          <h1 class="hero-title">${d.title}</h1>
          <p class="hero-subtitle">${d.subtitle}</p>
        </div>
        <div class="hero-mascot-cluster" aria-hidden="true">
          <div class="mascot-main-badge">
            <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f3c6/512.gif" alt="" width="76" height="76" />
            <div class="mascot-speech">Unit 4D Master! 🏆</div>
          </div>
        </div>
      </div>
    </section>

    <!-- GRAMMAR THEORY: EQUALITY, COMPARATIVE, SUPERLATIVE, TOO & ENOUGH -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">KIẾN THỨC TRỌNG TÂM UNIT 4D</span>
          <h2 class="ex-title">Lý Thuyết: Equality, Comparative, Superlative, Too &amp; Enough</h2>
          <p class="ex-desc">Xem nhanh công thức và bấm 🔊 để nghe câu mẫu chuẩn Anh-Anh trước khi làm 10 phần bài tập.</p>
        </div>
      </div>

      <div class="sol-theory-grid">
        ${d.theory.map(t => `
          <div class="sol-theory-card">
            <span class="ex-badge">${t.badge}</span>
            <div class="sol-formula-box">${t.formula}</div>
            <ul class="sol-points">
              ${t.points.map(pt => `<li>${pt}</li>`).join('')}
            </ul>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding-top:8px; border-top:1px dashed var(--border);">
              <em style="font-size:0.9rem; color:var(--accent);">Ex: ${t.example}</em>
              <button type="button" class="btn-audio" onclick="speakWord('${t.example.replace(/'/g, "\\'")}', this)">🔊</button>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- PHẦN 1: MULTIPLE CHOICE -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 1 / 10</span>
          <h2 class="ex-title">PHẦN 1. Choose the correct answer (15 câu)</h2>
          <p class="ex-desc">Chọn đáp án đúng A, B, C hoặc D.</p>
        </div>
        <div class="ex-score-pill" id="scorePill_sol_p1">Chưa chấm</div>
      </div>
      <div class="odd-grid">
        ${d.part1.map(q => `
          <div class="odd-item" id="sol_p1_row_${q.id}">
            <div class="odd-qnum"><span>${q.id}. ${q.q}</span><span id="sol_p1_hint_${q.id}" class="answer-hint"></span></div>
            <div class="odd-options">
              ${q.opts.map(opt => {
                const k = opt.charAt(0);
                return `
                  <div class="odd-option ${SOL4D_STATE.p1[q.id] === k ? 'selected' : ''}" id="sol_p1_opt_${q.id}_${k}"
                       onclick="SOL4D_STATE.p1[${q.id}]='${k}'; renderSol4DPart1Select(${q.id}, '${k}');">
                    <span>${opt}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="ex-footer">
        <span id="fb_sol_p1" style="font-weight:700; color:var(--text-secondary);">Hoàn thành Phần 1 rồi bấm Kiểm tra.</span>
        <button type="button" class="btn btn-primary" onclick="gradeSol4DPart('p1')">✓ Kiểm tra Phần 1</button>
      </div>
    </section>

    <!-- PHẦN 2: WORD FORMATION / CORRECT ADJECTIVE FORM -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 2 / 10</span>
          <h2 class="ex-title">PHẦN 2. Give the correct form of the adjectives (20 câu)</h2>
          <p class="ex-desc">Gõ dạng so sánh đúng của tính từ/trạng từ trong ngoặc.</p>
        </div>
        <div class="ex-score-pill" id="scorePill_sol_p2">Chưa chấm</div>
      </div>
      <div class="sentence-list">
        ${d.part2.map(q => `
          <div class="sentence-row" id="sol_p2_row_${q.id}">
            <div style="flex:1; min-width:260px;">
              <strong>${q.id}.</strong> ${q.pre}
              <input type="text" class="sol-inline-blank" id="sol_p2_inp_${q.id}" value="${SOL4D_STATE.p2[q.id] || ''}" placeholder="..."
                     oninput="SOL4D_STATE.p2[${q.id}]=this.value; updateSol4DProgress();" />
              ${q.post}
              <span id="sol_p2_hint_${q.id}" class="answer-hint"></span>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="ex-footer">
        <span id="fb_sol_p2" style="font-weight:700; color:var(--text-secondary);">Hoàn thành Phần 2 rồi bấm Kiểm tra.</span>
        <button type="button" class="btn btn-primary" onclick="gradeSol4DPart('p2')">✓ Kiểm tra Phần 2</button>
      </div>
    </section>

    <!-- PHẦN 3: REWRITE THE SENTENCES -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 3 / 10</span>
          <h2 class="ex-title">PHẦN 3. Rewrite the sentences (15 câu)</h2>
          <p class="ex-desc">Viết tiếp vế sau sao cho nghĩa không đổi (đã gợi ý phần mở đầu câu).</p>
        </div>
        <div class="ex-score-pill" id="scorePill_sol_p3">Chưa chấm</div>
      </div>
      <div class="sentence-list">
        ${d.part3.map(q => `
          <div class="sentence-row" id="sol_p3_row_${q.id}" style="flex-direction:column; align-items:stretch;">
            <div style="display:flex; justify-content:space-between; gap:8px; align-items:center;">
              <span><strong>${q.id}.</strong> ${q.orig}</span>
              <button type="button" class="btn-audio" onclick="speakWord('${q.orig.replace(/'/g, "\\'")}', this)">🔊</button>
            </div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <strong style="color:var(--primary);">→ ${q.prompt}</strong>
              <input type="text" class="sol-wide-input" style="flex:1; min-width:240px; margin-top:0;" id="sol_p3_inp_${q.id}"
                     value="${SOL4D_STATE.p3[q.id] || ''}" placeholder="Viết phần còn lại của câu..."
                     oninput="SOL4D_STATE.p3[${q.id}]=this.value; updateSol4DProgress();" />
              <span id="sol_p3_hint_${q.id}" class="answer-hint"></span>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="ex-footer">
        <span id="fb_sol_p3" style="font-weight:700; color:var(--text-secondary);">Hoàn thành Phần 3 rồi bấm Kiểm tra.</span>
        <button type="button" class="btn btn-primary" onclick="gradeSol4DPart('p3')">✓ Kiểm tra Phần 3</button>
      </div>
    </section>

    <!-- PHẦN 4: FIND AND CORRECT THE MISTAKES -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 4 / 10</span>
          <h2 class="ex-title">PHẦN 4. Find and correct the mistakes (15 câu)</h2>
          <p class="ex-desc">Gõ từ/cụm từ ĐÃ SỬA ĐÚNG (nếu câu đã đúng sẵn, gõ "Không sai").</p>
        </div>
        <div class="ex-score-pill" id="scorePill_sol_p4">Chưa chấm</div>
      </div>
      <div class="sentence-list">
        ${d.part4.map(q => `
          <div class="sentence-row" id="sol_p4_row_${q.id}">
            <div style="flex:1; min-width:250px;"><strong>${q.id}.</strong> ${q.q}</div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <input type="text" class="sol-inline-blank" style="width:190px;" id="sol_p4_inp_${q.id}"
                     value="${SOL4D_STATE.p4[q.id] || ''}" placeholder="Sửa lại cho đúng..."
                     oninput="SOL4D_STATE.p4[${q.id}]=this.value; updateSol4DProgress();" />
              <span id="sol_p4_hint_${q.id}" class="answer-hint"></span>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="ex-footer">
        <span id="fb_sol_p4" style="font-weight:700; color:var(--text-secondary);">Hoàn thành Phần 4 rồi bấm Kiểm tra.</span>
        <button type="button" class="btn btn-primary" onclick="gradeSol4DPart('p4')">✓ Kiểm tra Phần 4</button>
      </div>
    </section>

    <!-- PHẦN 5: AS...AS OR THAN -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 5 / 10</span>
          <h2 class="ex-title">PHẦN 5. Complete using AS or THAN (15 câu)</h2>
          <p class="ex-desc">Chọn nhanh <strong>as</strong> hoặc <strong>than</strong> để hoàn thành câu.</p>
        </div>
        <div class="ex-score-pill" id="scorePill_sol_p5">Chưa chấm</div>
      </div>
      <div class="sentence-list">
        ${d.part5.map(q => `
          <div class="sentence-row" id="sol_p5_row_${q.id}">
            <div>
              <strong>${q.id}.</strong> ${q.pre}
              <span class="inline-pair">
                <button type="button" class="pair-btn ${SOL4D_STATE.p5[q.id] === 'as' ? 'selected' : ''}" id="sol_p5_as_${q.id}"
                        onclick="selectSolP5(${q.id}, 'as')">as</button>
                <button type="button" class="pair-btn ${SOL4D_STATE.p5[q.id] === 'than' ? 'selected' : ''}" id="sol_p5_than_${q.id}"
                        onclick="selectSolP5(${q.id}, 'than')">than</button>
              </span>
              ${q.post}
              <span id="sol_p5_hint_${q.id}" class="answer-hint"></span>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="ex-footer">
        <span id="fb_sol_p5" style="font-weight:700; color:var(--text-secondary);">Hoàn thành Phần 5 rồi bấm Kiểm tra.</span>
        <button type="button" class="btn btn-primary" onclick="gradeSol4DPart('p5')">✓ Kiểm tra Phần 5</button>
      </div>
    </section>

    <!-- PHẦN 6: WORD ORDERING -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 6 / 10</span>
          <h2 class="ex-title">PHẦN 6. Complete the sentences using the given words (10 câu)</h2>
          <p class="ex-desc">Sắp xếp các từ gợi ý thành câu hoàn chỉnh (nhớ viết hoa chữ đầu câu).</p>
        </div>
        <div class="ex-score-pill" id="scorePill_sol_p6">Chưa chấm</div>
      </div>
      <div class="sentence-list">
        ${d.part6.map(q => `
          <div class="sentence-row" id="sol_p6_row_${q.id}" style="flex-direction:column; align-items:stretch;">
            <div><strong>${q.id}.</strong> <span style="color:var(--accent); font-family:var(--font-mono);">${q.words}</span></div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <input type="text" class="sol-wide-input" style="flex:1; margin-top:0;" id="sol_p6_inp_${q.id}"
                     value="${SOL4D_STATE.p6[q.id] || ''}" placeholder="Viết câu hoàn chỉnh..."
                     oninput="SOL4D_STATE.p6[${q.id}]=this.value; updateSol4DProgress();" />
              <span id="sol_p6_hint_${q.id}" class="answer-hint"></span>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="ex-footer">
        <span id="fb_sol_p6" style="font-weight:700; color:var(--text-secondary);">Hoàn thành Phần 6 rồi bấm Kiểm tra.</span>
        <button type="button" class="btn btn-primary" onclick="gradeSol4DPart('p6')">✓ Kiểm tra Phần 6</button>
      </div>
    </section>

    <!-- PHẦN 7: ADVANCED COMPARISON CHOICE -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 7 / 10</span>
          <h2 class="ex-title">PHẦN 7. Choose the correct comparison (10 câu)</h2>
          <p class="ex-desc">Chọn dạng so sánh kép, so sánh lũy tiến hoặc nhấn mạnh phù hợp.</p>
        </div>
        <div class="ex-score-pill" id="scorePill_sol_p7">Chưa chấm</div>
      </div>
      <div class="odd-grid">
        ${d.part7.map(q => `
          <div class="odd-item" id="sol_p7_row_${q.id}">
            <div class="odd-qnum"><span>${q.id}. ${q.q}</span><span id="sol_p7_hint_${q.id}" class="answer-hint"></span></div>
            <div class="odd-options">
              ${q.opts.map(opt => {
                const k = opt.charAt(0);
                return `
                  <div class="odd-option ${SOL4D_STATE.p7[q.id] === k ? 'selected' : ''}" id="sol_p7_opt_${q.id}_${k}"
                       onclick="SOL4D_STATE.p7[${q.id}]='${k}'; renderSol4DPartChoice('p7', ${q.id}, '${k}', ['A','B','C']);">
                    <span>${opt}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="ex-footer">
        <span id="fb_sol_p7" style="font-weight:700; color:var(--text-secondary);">Hoàn thành Phần 7 rồi bấm Kiểm tra.</span>
        <button type="button" class="btn btn-primary" onclick="gradeSol4DPart('p7')">✓ Kiểm tra Phần 7</button>
      </div>
    </section>

    <!-- PHẦN 8: READ AND COMPLETE PASSAGE -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 8 / 10</span>
          <h2 class="ex-title">PHẦN 8. Read and complete (10 chỗ trống)</h2>
          <p class="ex-desc">Đọc đoạn văn và điền dạng so sánh đúng của từ trong ngoặc.</p>
        </div>
        <div class="ex-score-pill" id="scorePill_sol_p8">Chưa chấm</div>
      </div>

      <div class="sol-passage-box">
        <p>
          My family lives in a small town. My house is (1)
          <input type="text" class="sol-inline-blank" id="sol_p8_inp_1" placeholder="(big)" value="${SOL4D_STATE.p8[1] || ''}" oninput="SOL4D_STATE.p8[1]=this.value; updateSol4DProgress();" />
          <span id="sol_p8_hint_1" class="answer-hint"></span>
          than my grandmother's house, but it is not the (2)
          <input type="text" class="sol-inline-blank" id="sol_p8_inp_2" placeholder="(big)" value="${SOL4D_STATE.p8[2] || ''}" oninput="SOL4D_STATE.p8[2]=this.value; updateSol4DProgress();" />
          <span id="sol_p8_hint_2" class="answer-hint"></span>
          house in the town.
        </p>
        <p style="margin-top:10px;">
          My brother is (3)
          <input type="text" class="sol-inline-blank" id="sol_p8_inp_3" placeholder="(young)" value="${SOL4D_STATE.p8[3] || ''}" oninput="SOL4D_STATE.p8[3]=this.value; updateSol4DProgress();" />
          <span id="sol_p8_hint_3" class="answer-hint"></span>
          than me. However, he is (4)
          <input type="text" class="sol-inline-blank" id="sol_p8_inp_4" placeholder="(tall)" value="${SOL4D_STATE.p8[4] || ''}" oninput="SOL4D_STATE.p8[4]=this.value; updateSol4DProgress();" />
          <span id="sol_p8_hint_4" class="answer-hint"></span>
          than I am. He is also the (5)
          <input type="text" class="sol-inline-blank" id="sol_p8_inp_5" placeholder="(good)" value="${SOL4D_STATE.p8[5] || ''}" oninput="SOL4D_STATE.p8[5]=this.value; updateSol4DProgress();" />
          <span id="sol_p8_hint_5" class="answer-hint"></span>
          student in his class.
        </p>
        <p style="margin-top:10px;">
          I think living in the countryside is (6)
          <input type="text" class="sol-inline-blank" id="sol_p8_inp_6" placeholder="(peaceful)" value="${SOL4D_STATE.p8[6] || ''}" oninput="SOL4D_STATE.p8[6]=this.value; updateSol4DProgress();" />
          <span id="sol_p8_hint_6" class="answer-hint"></span>
          than living in the city. The air is (7)
          <input type="text" class="sol-inline-blank" id="sol_p8_inp_7" placeholder="(clean)" value="${SOL4D_STATE.p8[7] || ''}" oninput="SOL4D_STATE.p8[7]=this.value; updateSol4DProgress();" />
          <span id="sol_p8_hint_7" class="answer-hint"></span>,
          and the streets are (8)
          <input type="text" class="sol-inline-blank" id="sol_p8_inp_8" placeholder="(quiet)" value="${SOL4D_STATE.p8[8] || ''}" oninput="SOL4D_STATE.p8[8]=this.value; updateSol4DProgress();" />
          <span id="sol_p8_hint_8" class="answer-hint"></span>.
          However, the city has (9)
          <input type="text" class="sol-inline-blank" id="sol_p8_inp_9" placeholder="(many)" value="${SOL4D_STATE.p8[9] || ''}" oninput="SOL4D_STATE.p8[9]=this.value; updateSol4DProgress();" />
          <span id="sol_p8_hint_9" class="answer-hint"></span>
          interesting places to visit.
        </p>
        <p style="margin-top:10px;">
          For me, the countryside is the (10)
          <input type="text" class="sol-inline-blank" id="sol_p8_inp_10" placeholder="(wonderful)" value="${SOL4D_STATE.p8[10] || ''}" oninput="SOL4D_STATE.p8[10]=this.value; updateSol4DProgress();" />
          <span id="sol_p8_hint_10" class="answer-hint"></span>
          place to live.
        </p>
      </div>

      <div class="ex-footer">
        <span id="fb_sol_p8" style="font-weight:700; color:var(--text-secondary);">Hoàn thành Phần 8 rồi bấm Kiểm tra.</span>
        <button type="button" class="btn btn-primary" onclick="gradeSol4DPart('p8')">✓ Kiểm tra Phần 8</button>
      </div>
    </section>

    <!-- PHẦN 9: TRANSLATE INTO ENGLISH -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 9 / 10</span>
          <h2 class="ex-title">PHẦN 9. Translate into English (15 câu)</h2>
          <p class="ex-desc">Dịch các câu tiếng Việt sang tiếng Anh (chấm tự động &amp; có nút nghe phát âm đáp án chuẩn).</p>
        </div>
        <div class="ex-score-pill" id="scorePill_sol_p9">Chưa chấm</div>
      </div>
      <div class="sentence-list">
        ${d.part9.map(q => `
          <div class="sentence-row" id="sol_p9_row_${q.id}" style="flex-direction:column; align-items:stretch;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <strong>${q.id}. ${q.vi}</strong>
              <button type="button" class="btn-audio" onclick="speakWord('${q.ans[0].replace(/'/g, "\\'")}', this)">🔊 Nghe mẫu</button>
            </div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <input type="text" class="sol-wide-input" style="flex:1; margin-top:0;" id="sol_p9_inp_${q.id}"
                     value="${SOL4D_STATE.p9[q.id] || ''}" placeholder="Dịch sang tiếng Anh..."
                     oninput="SOL4D_STATE.p9[${q.id}]=this.value; updateSol4DProgress();" />
              <span id="sol_p9_hint_${q.id}" class="answer-hint"></span>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="ex-footer">
        <span id="fb_sol_p9" style="font-weight:700; color:var(--text-secondary);">Hoàn thành Phần 9 rồi bấm Kiểm tra.</span>
        <button type="button" class="btn btn-primary" onclick="gradeSol4DPart('p9')">✓ Kiểm tra Phần 9</button>
      </div>
    </section>

    <!-- PHẦN 10: CHALLENGE + TOO & ENOUGH -->
    <section class="exercise-section">
      <div class="ex-header">
        <div>
          <span class="ex-badge">PHẦN 10 / 10 &amp; TOO / ENOUGH</span>
          <h2 class="ex-title">PHẦN 10. Challenge (15 câu) + Luyện Tập Too &amp; Enough (Unit 4D)</h2>
          <p class="ex-desc">Tổng hợp nâng cao câu 1–15 và 5 câu thực hành cấu trúc Too / Enough trong Unit 4D.</p>
        </div>
        <div class="ex-score-pill" id="scorePill_sol_p10">Chưa chấm</div>
      </div>

      <h3 style="margin-bottom:10px; color:var(--accent);">10A. Trắc nghiệm nâng cao (Câu 1 – 10)</h3>
      <div class="odd-grid" style="margin-bottom:20px;">
        ${d.part10.mc.map(q => `
          <div class="odd-item" id="sol_p10mc_row_${q.id}">
            <div class="odd-qnum"><span>${q.id}. ${q.q}</span><span id="sol_p10mc_hint_${q.id}" class="answer-hint"></span></div>
            <div class="odd-options">
              ${q.opts.map(opt => {
                const k = opt.charAt(0);
                return `
                  <div class="odd-option ${SOL4D_STATE.p10mc[q.id] === k ? 'selected' : ''}" id="sol_p10mc_opt_${q.id}_${k}"
                       onclick="SOL4D_STATE.p10mc[${q.id}]='${k}'; renderSol4DPartChoice('p10mc', ${q.id}, '${k}', ['A','B','C']);">
                    <span>${opt}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>

      <h3 style="margin-bottom:10px; color:var(--accent);">10B. Hoàn thành câu nâng cao (Câu 11 – 15)</h3>
      <div class="sentence-list" style="margin-bottom:22px;">
        ${d.part10.rewrite.map(q => `
          <div class="sentence-row" id="sol_p10rw_row_${q.id}" style="flex-direction:column; align-items:stretch;">
            <div><strong>${q.id}.</strong> ${q.orig}</div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span>→ ${q.pre}</span>
              <input type="text" class="sol-inline-blank" style="width:240px;" id="sol_p10rw_inp_${q.id}"
                     value="${SOL4D_STATE.p10rw[q.id] || ''}" placeholder="..."
                     oninput="SOL4D_STATE.p10rw[${q.id}]=this.value; updateSol4DProgress();" />
              <span>${q.post}</span>
              <span id="sol_p10rw_hint_${q.id}" class="answer-hint"></span>
            </div>
          </div>
        `).join('')}
      </div>

      <h3 style="margin-bottom:10px; color:var(--accent);">10C. Unit 4D Focus: Too &amp; Enough (5 câu)</h3>
      <div class="odd-grid">
        ${d.tooEnoughBonus.map(q => `
          <div class="odd-item" id="sol_bonus_row_${q.id}">
            <div class="odd-qnum"><span>${q.id}. ${q.q}</span><span id="sol_bonus_hint_${q.id}" class="answer-hint"></span></div>
            <div class="odd-options">
              ${q.opts.map(opt => {
                const k = opt.charAt(0);
                return `
                  <div class="odd-option ${SOL4D_STATE.bonus[q.id] === k ? 'selected' : ''}" id="sol_bonus_opt_${q.id}_${k}"
                       onclick="SOL4D_STATE.bonus[${q.id}]='${k}'; renderSol4DPartChoice('bonus', ${q.id}, '${k}', ['A','B','C','D']);">
                    <span>${opt}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>

      <div class="ex-footer">
        <span id="fb_sol_p10" style="font-weight:700; color:var(--text-secondary);">Hoàn thành Phần 10 &amp; Too/Enough rồi bấm Kiểm tra.</span>
        <button type="button" class="btn btn-primary" onclick="gradeSol4DPart('p10')">✓ Kiểm tra Phần 10</button>
      </div>
    </section>
  `;
}

function renderSol4DPart1Select(qId, letter) {
  renderSol4DPartChoice('p1', qId, letter, ['A', 'B', 'C', 'D']);
}

function renderSol4DPartChoice(prefix, qId, letter, keys) {
  keys.forEach(k => {
    const el = document.getElementById(`sol_${prefix}_opt_${qId}_${k}`);
    if (el) {
      el.classList.remove('is-correct', 'is-wrong');
      el.classList.toggle('selected', k === letter);
    }
  });
  updateSol4DProgress();
}

function selectSolP5(qId, val) {
  SOL4D_STATE.p5[qId] = val;
  document.getElementById(`sol_p5_as_${qId}`)?.classList.toggle('selected', val === 'as');
  document.getElementById(`sol_p5_than_${qId}`)?.classList.toggle('selected', val === 'than');
  document.getElementById(`sol_p5_row_${qId}`)?.classList.remove('is-correct', 'is-wrong');
  updateSol4DProgress();
}

function gradeSol4DPart(partKey, silent = false) {
  const d = window.SOLUTIONS_4D_DATA;
  let correct = 0, total = 0;

  if (partKey === 'p1') {
    d.part1.forEach(q => {
      total++;
      const u = SOL4D_STATE.p1[q.id];
      const ok = u === q.ans;
      if (ok) correct++;
      ['A', 'B', 'C', 'D'].forEach(k => {
        const el = document.getElementById(`sol_p1_opt_${q.id}_${k}`);
        if (!el) return;
        el.classList.remove('is-correct', 'is-wrong');
        if (k === q.ans) el.classList.add('is-correct');
        else if (u === k && !ok) el.classList.add('is-wrong');
      });
      const hint = document.getElementById(`sol_p1_hint_${q.id}`);
      if (hint) hint.textContent = ok ? '✓' : `→ ${q.ans}`;
    });
  }

  if (partKey === 'p2') {
    d.part2.forEach(q => {
      total++;
      const u = normSolText(SOL4D_STATE.p2[q.id]);
      const ok = q.ans.includes(u);
      if (ok) correct++;
      const inp = document.getElementById(`sol_p2_inp_${q.id}`);
      const row = document.getElementById(`sol_p2_row_${q.id}`);
      const hint = document.getElementById(`sol_p2_hint_${q.id}`);
      if (inp) { inp.classList.toggle('is-correct', ok); inp.classList.toggle('is-wrong', !ok); }
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓' : `→ ${q.ans[0]}`;
    });
  }

  if (partKey === 'p3') {
    d.part3.forEach(q => {
      total++;
      const u = normSolText(SOL4D_STATE.p3[q.id]);
      const ok = q.ans.some(a => normSolText(a) === u);
      if (ok) correct++;
      const row = document.getElementById(`sol_p3_row_${q.id}`);
      const hint = document.getElementById(`sol_p3_hint_${q.id}`);
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓' : `→ ${q.ans[0]}`;
    });
  }

  if (partKey === 'p4') {
    d.part4.forEach(q => {
      total++;
      const u = normSolText(SOL4D_STATE.p4[q.id]);
      const ok = q.ans.some(a => normSolText(a) === u);
      if (ok) correct++;
      const row = document.getElementById(`sol_p4_row_${q.id}`);
      const hint = document.getElementById(`sol_p4_hint_${q.id}`);
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓' : `→ ${q.ans[0]}`;
    });
  }

  if (partKey === 'p5') {
    d.part5.forEach(q => {
      total++;
      const ok = SOL4D_STATE.p5[q.id] === q.ans;
      if (ok) correct++;
      const row = document.getElementById(`sol_p5_row_${q.id}`);
      const hint = document.getElementById(`sol_p5_hint_${q.id}`);
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓' : `→ ${q.ans}`;
    });
  }

  if (partKey === 'p6') {
    d.part6.forEach(q => {
      total++;
      const u = normSolText(SOL4D_STATE.p6[q.id]);
      const ok = q.ans.some(a => normSolText(a) === u);
      if (ok) correct++;
      const row = document.getElementById(`sol_p6_row_${q.id}`);
      const hint = document.getElementById(`sol_p6_hint_${q.id}`);
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓' : `→ ${q.ans[0]}`;
    });
  }

  if (partKey === 'p7') {
    d.part7.forEach(q => {
      total++;
      const u = SOL4D_STATE.p7[q.id];
      const ok = u === q.ans;
      if (ok) correct++;
      ['A', 'B', 'C'].forEach(k => {
        const el = document.getElementById(`sol_p7_opt_${q.id}_${k}`);
        if (!el) return;
        el.classList.remove('is-correct', 'is-wrong');
        if (k === q.ans) el.classList.add('is-correct');
        else if (u === k && !ok) el.classList.add('is-wrong');
      });
      const hint = document.getElementById(`sol_p7_hint_${q.id}`);
      if (hint) hint.textContent = ok ? '✓' : `→ ${q.ans}`;
    });
  }

  if (partKey === 'p8') {
    d.part8.blanks.forEach(b => {
      total++;
      const u = normSolText(SOL4D_STATE.p8[b.id]);
      const ok = u === b.ans;
      if (ok) correct++;
      const inp = document.getElementById(`sol_p8_inp_${b.id}`);
      const hint = document.getElementById(`sol_p8_hint_${b.id}`);
      if (inp) { inp.classList.toggle('is-correct', ok); inp.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓' : `(${b.ans})`;
    });
  }

  if (partKey === 'p9') {
    d.part9.forEach(q => {
      total++;
      const u = normSolText(SOL4D_STATE.p9[q.id]);
      const ok = q.ans.some(a => normSolText(a) === u);
      if (ok) correct++;
      const row = document.getElementById(`sol_p9_row_${q.id}`);
      const hint = document.getElementById(`sol_p9_hint_${q.id}`);
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓' : `→ ${q.ans[0]}`;
    });
  }

  if (partKey === 'p10') {
    d.part10.mc.forEach(q => {
      total++;
      const u = SOL4D_STATE.p10mc[q.id];
      const ok = u === q.ans;
      if (ok) correct++;
      ['A', 'B', 'C'].forEach(k => {
        const el = document.getElementById(`sol_p10mc_opt_${q.id}_${k}`);
        if (!el) return;
        el.classList.remove('is-correct', 'is-wrong');
        if (k === q.ans) el.classList.add('is-correct');
        else if (u === k && !ok) el.classList.add('is-wrong');
      });
      const hint = document.getElementById(`sol_p10mc_hint_${q.id}`);
      if (hint) hint.textContent = ok ? '✓' : `→ ${q.ans}`;
    });
    d.part10.rewrite.forEach(q => {
      total++;
      const u = normSolText(SOL4D_STATE.p10rw[q.id]);
      const ok = q.ans.some(a => normSolText(a) === u);
      if (ok) correct++;
      const row = document.getElementById(`sol_p10rw_row_${q.id}`);
      const hint = document.getElementById(`sol_p10rw_hint_${q.id}`);
      if (row) { row.classList.toggle('is-correct', ok); row.classList.toggle('is-wrong', !ok); }
      if (hint) hint.textContent = ok ? '✓' : `→ ${q.ans[0]}`;
    });
    d.tooEnoughBonus.forEach(q => {
      total++;
      const u = SOL4D_STATE.bonus[q.id];
      const ok = u === q.ans;
      if (ok) correct++;
      ['A', 'B', 'C', 'D'].forEach(k => {
        const el = document.getElementById(`sol_bonus_opt_${q.id}_${k}`);
        if (!el) return;
        el.classList.remove('is-correct', 'is-wrong');
        if (k === q.ans) el.classList.add('is-correct');
        else if (u === k && !ok) el.classList.add('is-wrong');
      });
      const hint = document.getElementById(`sol_bonus_hint_${q.id}`);
      if (hint) hint.textContent = ok ? `✓ ${q.explain}` : `→ ${q.ans} (${q.explain})`;
    });
  }

  const pill = document.getElementById(`scorePill_sol_${partKey}`);
  const fb = document.getElementById(`fb_sol_${partKey}`);
  if (pill) pill.textContent = `Điểm: ${correct} / ${total}`;
  if (fb) fb.textContent = `Kết quả: Đúng ${correct}/${total} câu (Đã lưu vào 📜 Lịch sử).`;

  if (!silent) {
    recordHistoryEntry({
      type: 'single',
      exId: `Sol4D-${partKey}`,
      title: `Solutions Unit 4D – ${partKey.toUpperCase()}`,
      correct,
      total
    });
    if (correct === total && total > 0) launchConfetti(50);
    showToast(`📘 Solutions 4D (${partKey.toUpperCase()}): Đúng ${correct}/${total} — Đã lưu lịch sử!`);
  }
  return { correct, total };
}

function updateSol4DProgress() {
  const countNonEmpty = (obj) => Object.values(obj).filter(v => String(v || '').trim().length > 0).length;
  const ans = countNonEmpty(SOL4D_STATE.p1) + countNonEmpty(SOL4D_STATE.p2) + countNonEmpty(SOL4D_STATE.p3) +
    countNonEmpty(SOL4D_STATE.p4) + countNonEmpty(SOL4D_STATE.p5) + countNonEmpty(SOL4D_STATE.p6) +
    countNonEmpty(SOL4D_STATE.p7) + countNonEmpty(SOL4D_STATE.p8) + countNonEmpty(SOL4D_STATE.p9) +
    countNonEmpty(SOL4D_STATE.p10mc) + countNonEmpty(SOL4D_STATE.p10rw) + countNonEmpty(SOL4D_STATE.bonus);
  const tot = 140;
  const pct = Math.min(100, Math.round((ans / tot) * 100));
  const fill = document.getElementById('globalProgressFill');
  const txt = document.getElementById('globalProgressText');
  if (fill) fill.style.width = `${pct}%`;
  if (txt) txt.textContent = `4D: ${pct}% (${ans}/${tot})`;
}

function submitAllSol4D() {
  const parts = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'p10'];
  let grandC = 0, grandT = 0;
  parts.forEach(p => {
    const r = gradeSol4DPart(p, true);
    grandC += r.correct;
    grandT += r.total;
  });
  showFinalSummaryModal('Pre-Intermediate Solutions – Unit 4D', grandC, grandT);
}

function resetSol4D() {
  Object.keys(SOL4D_STATE).forEach(k => { SOL4D_STATE[k] = {}; });
  renderSol4D();
  updateSol4DProgress();
  showToast('🔄 Đã làm mới toàn bộ bài tập Unit 4D!');
}

document.addEventListener('DOMContentLoaded', () => {
  renderSol4D();
});
