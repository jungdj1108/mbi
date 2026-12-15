const state = {
  gender: "M",
  makeup: "Y",
  currentIndex: 0,
  answers: {}, // { itemId: { mainValue, details: [], memo: "" } }
  format: "kr" // "kr" | "emr"
};

// DOM 요소
const startScreen = document.getElementById("startScreen");
const surveyScreen = document.getElementById("surveyScreen");
const resultScreen = document.getElementById("resultScreen");
const progressWrap = document.getElementById("progressWrap");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const makeupGroup = document.getElementById("makeupGroup");
const itemBadge = document.getElementById("itemBadge");
const itemTitle = document.getElementById("itemTitle");
const itemDesc = document.getElementById("itemDesc");
const questionArea = document.getElementById("questionArea");
const itemMemo = document.getElementById("itemMemo");

// 성별 선택 시 화장 여부 토글
document.querySelectorAll('input[name="gender"]').forEach(el => {
  el.addEventListener("change", (e) => {
    state.gender = e.target.value;
    makeupGroup.style.display = state.gender === "F" ? "block" : "none";
  });
});

document.querySelectorAll('input[name="makeup"]').forEach(el => {
  el.addEventListener("change", (e) => { state.makeup = e.target.value; });
});

// 현재 유효한 항목 리스트 (보행이 1단계가 아니면 의자차 제외)
function getActiveItems() {
  return MBI_ITEMS.filter(item => {
    if (!item.conditionalOn) return true;
    const targetAns = state.answers[item.conditionalOn.id];
    if (!targetAns) return false;
    const targetItem = MBI_ITEMS.find(i => i.id === item.conditionalOn.id);
    const opt = targetItem.questions[0].options.find(o => o.value === targetAns.mainValue);
    return opt && opt.level === item.conditionalOn.level;
  });
}

// 설문 시작
document.getElementById("startBtn").addEventListener("click", () => {
  startScreen.style.display = "none";
  surveyScreen.style.display = "block";
  progressWrap.style.display = "flex";
  state.currentIndex = 0;
  renderQuestion();
});

// 현재 항목 렌더링
function renderQuestion() {
  const items = getActiveItems();
  const item = items[state.currentIndex];
  const saved = state.answers[item.id] || { mainValue: "", details: [], memo: "" };

  itemBadge.textContent = item.domain;
  itemTitle.textContent = item.title;
  itemDesc.textContent = item.desc;
  itemMemo.value = saved.memo || "";

  // 진행률
  const pct = Math.round(((state.currentIndex + 1) / items.length) * 100);
  progressFill.style.width = `${pct}%`;
  progressText.textContent = `${state.currentIndex + 1} / ${items.length}`;

  questionArea.innerHTML = "";
  item.questions.forEach(q => {
    const block = document.createElement("div");
    block.className = "q-block";
    block.innerHTML = `<div class="q-title">${q.title}</div>`;

    const list = document.createElement("div");
    list.className = "option-list";

    q.options.forEach(opt => {
      // 성별/화장 필터링
      if (opt.genderOnly && opt.genderOnly !== state.gender) return;
      if (opt.makeupOnly && (state.gender !== "F" || state.makeup !== "Y")) return;

      const label = document.createElement("label");
      label.className = "option-item";

      const input = document.createElement("input");
      input.type = q.type;
      input.name = `${item.id}_${q.key}`;
      input.value = opt.value;

      if (q.type === "radio" && saved.mainValue === opt.value) input.checked = true;
      if (q.type === "checkbox" && saved.details.includes(opt.value)) input.checked = true;

      label.appendChild(input);
      label.appendChild(document.createTextNode(opt.label));
      list.appendChild(label);
    });

    block.appendChild(list);
    questionArea.appendChild(block);
  });

  document.getElementById("prevBtn").style.visibility = state.currentIndex === 0 ? "hidden" : "visible";
  document.getElementById("nextBtn").textContent = state.currentIndex === items.length - 1 ? "결과 보기" : "다음";
}

// 현재 응답 저장
function saveCurrentAnswer() {
  const items = getActiveItems();
  const item = items[state.currentIndex];
  const mainRadio = document.querySelector(`input[name="${item.id}_main"]:checked`);
  if (!mainRadio) {
    alert("핵심 수행 수준을 선택해 주세요.");
    return false;
  }

  const details = Array.from(document.querySelectorAll(`input[name="${item.id}_details"]:checked`)).map(el => el.value);
  state.answers[item.id] = {
    mainValue: mainRadio.value,
    details,
    memo: itemMemo.value.trim()
  };
  return true;
}

document.getElementById("prevBtn").addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    renderQuestion();
  }
});

document.getElementById("nextBtn").addEventListener("click", () => {
  if (!saveCurrentAnswer()) return;
  const items = getActiveItems();
  if (state.currentIndex < items.length - 1) {
    state.currentIndex++;
    renderQuestion();
  } else {
    showResult();
  }
});

// 코멘트 생성
function buildComment(item, ans, fmt) {
  const mainOpt = item.questions[0].options.find(o => o.value === ans.mainValue);
  const level = mainOpt.level;
  const score = item.scores[level];
  const detailQ = item.questions.find(q => q.key === "details");
  const detailTexts = detailQ
    ? ans.details.map(v => {
        const o = detailQ.options.find(x => x.value === v);
        return o ? o[fmt] : "";
      }).filter(Boolean)
    : [];

  if (fmt === "kr") {
    let text = `${mainOpt.kr}.`;
    if (detailTexts.length > 0) text += ` (${detailTexts.join(", ")})`;
    if (ans.memo) text += ` [비고: ${ans.memo}]`;
    return { level, score, text };
  } else {
    let text = `${item.emrName} (${score}/${item.maxScore}, ${LEVEL_META[level].emr}): ${mainOpt.emr}`;
    if (detailTexts.length > 0) text += `, ${detailTexts.join(", ")}`;
    if (ans.memo) text += ` / Note: ${ans.memo}`;
    return { level, score, text };
  }
}

// 결과 화면 렌더링
function showResult() {
  surveyScreen.style.display = "none";
  progressWrap.style.display = "none";
  resultScreen.style.display = "block";

  const items = getActiveItems();
  const useWC = items.some(i => i.id === "wheelchair");

  let total = 0;
  const domainScores = { "Self-care": 0, Mobility: 0, Sphincter: 0 };
  const resultList = document.getElementById("resultList");
  resultList.innerHTML = "";

  items.forEach(item => {
    // 보행 0점이고 의자차 평가 시, 보행 점수는 0점이므로 합산 영향 없음
    const ans = state.answers[item.id];
    const { level, score, text } = buildComment(item, ans, state.format);

    total += score;
    domainScores[item.domain] += score;

    const div = document.createElement("div");
    div.className = "result-item";
    div.innerHTML = `
      <div class="result-item-head">
        <span class="result-item-title">${item.title}</span>
        <span class="result-item-score">${score} / ${item.maxScore} (${LEVEL_META[level].kr})</span>
      </div>
      <textarea data-id="${item.id}">${text}</textarea>
    `;
    resultList.appendChild(div);
  });

  const maxMob = useWC ? 30 : 40;
  const maxTotal = useWC ? 90 : 100;
  document.getElementById("totalScore").textContent = total;
  document.getElementById("totalMax").textContent = `/ ${maxTotal}`;
  document.getElementById("scoreSelf").textContent = `${domainScores["Self-care"]} / 40`;
  document.getElementById("scoreMob").textContent = `${domainScores.Mobility} / ${maxMob}`;
  document.getElementById("scoreSph").textContent = `${domainScores.Sphincter} / 20`;
}

// 포맷 전환
document.getElementById("fmtKrBtn").addEventListener("click", (e) => {
  state.format = "kr";
  e.target.classList.add("active");
  document.getElementById("fmtEmrBtn").classList.remove("active");
  showResult();
});

document.getElementById("fmtEmrBtn").addEventListener("click", (e) => {
  state.format = "emr";
  e.target.classList.add("active");
  document.getElementById("fmtKrBtn").classList.remove("active");
  showResult();
});

// 전체 텍스트 복사
document.getElementById("copyAllBtn").addEventListener("click", () => {
  const total = document.getElementById("totalScore").textContent;
  const max = document.getElementById("totalMax").textContent;
  const selfS = document.getElementById("scoreSelf").textContent;
  const mobS = document.getElementById("scoreMob").textContent;
  const sphS = document.getElementById("scoreSph").textContent;

  const lines = [
    `[K-MBI 평가 결과] 총점: ${total} ${max}`,
    `- Self-care: ${selfS} / Mobility: ${mobS} / Sphincter: ${sphS}`,
    ""
  ];

  document.querySelectorAll(".result-item").forEach(el => {
    const title = el.querySelector(".result-item-title").textContent;
    const score = el.querySelector(".result-item-score").textContent;
    const comment = el.querySelector("textarea").value;
    lines.push(state.format === "kr" ? `${title} [${score}]\n  ${comment}` : comment);
  });

  navigator.clipboard.writeText(lines.join("\n")).then(() => {
    alert("전체 평가 결과와 코멘트가 클립보드에 복사되었습니다.");
  });
});

document.getElementById("printBtn").addEventListener("click", () => window.print());

document.getElementById("restartBtn").addEventListener("click", () => {
  state.answers = {};
  state.currentIndex = 0;
  resultScreen.style.display = "none";
  startScreen.style.display = "block";
});