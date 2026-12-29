const scenes30 = [
  {
    id: 1,
    time: "0:00~0:02",
    dur: 2.0,
    title: "야구장 전경",
    file: "scene01_stadium.png",
    bg: "linear-gradient(135deg, #1c3832 0%, #091422 100%)",
    status: "edit",
    statusLabel: "보완/재생성",
    desc: "만원 관중의 야간 경기. 펜스와 중앙 전광판에 노란 emart를 배치해 초반 브랜드 인지를 확보합니다.",
    camera: "포수 뒤 와이드 → 천천히 전진",
    sound: "관중 웅성거림, 응원 북소리",
    dialogue: "대사 없음 (브랜드 선점 구간)",
    refs: "씬 1 원본 + 공식 emart 로고",
    note: "펜스 반복 로고는 노란 띠로 정리하고 90% 안전영역을 확인합니다."
  },
  {
    id: 2,
    time: "0:02~0:03.5",
    dur: 1.5,
    title: "눈빛 대결",
    file: "scene02_pitcher.png · scene02_batter.png",
    bg: "linear-gradient(135deg, #27423f 0%, #23262b 100%)",
    status: "edit",
    statusLabel: "분리 생성",
    desc: "좌우 분할 클로즈업으로 투수(흰 유니폼·녹색 모자)와 타자(검은 헬멧·노란 상의·양손 장갑)의 긴장감을 구축합니다.",
    camera: "좌·우 분리 후 0.5초 교차 편집",
    sound: "심장 박동·숨소리, 낮은 타격음",
    dialogue: "대사 없음",
    refs: "투수 시트, 타자 시트",
    note: "합본 대신 좌·우 컷을 분리하고 타자는 양손 장갑으로 고정합니다."
  },
  {
    id: 3,
    time: "0:03.5~0:06.5",
    dur: 3.0,
    title: "마지막 공",
    file: "scene03_pitch.png",
    bg: "linear-gradient(135deg, #1c3832 0%, #102030 100%)",
    status: "edit",
    statusLabel: "보간/합성",
    desc: "와인드업, 투구, 카메라로 다가오는 회전 공까지 세 컷으로 이어지며 캐스터 중계가 시작됩니다. 펜스에는 노란 emart 광고판 하나만 남깁니다.",
    camera: "투수 트래킹 → 공으로 쏠림 → 공이 화면을 덮음",
    sound: "유니폼 스침 → '슈욱' → 커지는 회전음",
    dialogue: "캐스터: “투수 와인드업! 던졌습니다. 빠르게 회전하는 변화구!”",
    refs: "투수 시트 + 야구공 1단계",
    note: "와인드업 컷 이미지가 새로 필요합니다(투수 시트 동작 사용). 공 이탈 궤적을 보간하고 모자를 짙은 녹색(#27423F) 톤으로 맞춥니다."
  },
  {
    id: 4,
    time: "0:06.5~0:08.5",
    dur: 2.0,
    title: "홈런",
    file: "scene04_homerun.png",
    bg: "linear-gradient(135deg, #b47b00 0%, #23262b 70%)",
    status: "ok",
    statusLabel: "유지/미세보정",
    desc: "등번호 31번 타자의 타격과 함께 금빛 폭발이 일어나며 공이 밤하늘로 솟구칩니다.",
    camera: "타자 눈 → 임팩트 슬로우 → 등번호 31 → 불꽃 속으로",
    sound: "0.2초 정적 → '딱!' → 함성",
    dialogue: "캐스터: “타자, 강하게 잡아당겼습니다!!!”",
    refs: "타자 시트 + 야구공 1단계",
    note: "금빛 임팩트와 등번호 31 뒷모습을 유지하고 이름은 표기하지 않습니다."
  },
  {
    id: 5,
    time: "0:08.5~0:10",
    dur: 1.5,
    title: "밤하늘 → 대기권 돌파",
    file: "scene05_atmosphere.png",
    bg: "linear-gradient(180deg, #091422 0%, #1d4ed8 58%, #475569 100%)",
    status: "edit",
    statusLabel: "재생성",
    desc: "대사 없이 밤하늘, 구름, 푸른 하늘, 성층권을 1초 만에 뚫고, 둥근 지구 위로 흰 궤적을 그리며 솟구칩니다.",
    camera: "공 밀착 추격 → 성층권에서 한 번에 넓게",
    sound: "함성이 멀어지고 바람 소리 고조, '펑!' 1회",
    dialogue: "대사·나레이션 없음 (속도감 구간)",
    refs: "하늘 4분할 시트 + 야구공 2단계",
    note: "16:9 연속 상승 배경으로 재구성해 뭉개짐을 막습니다. 공이 오른쪽 위로 나가고 씬 6 왼쪽 아래에서 들어와 방향이 이어집니다."
  },
  {
    id: 6,
    time: "0:10~0:11",
    dur: 1.0,
    title: "우주의 정적",
    file: "scene06_space_silence.png",
    bg: "linear-gradient(135deg, #091422 55%, #3b6998 140%)",
    status: "ok",
    statusLabel: "유지/광원보정",
    desc: "왼쪽 아래에서 들어온 공이 가운데에서 멈춥니다. 정적 끝에 금빛이 새어 나오며 폭발을 예고합니다.",
    camera: "감속 후 고정 프레임",
    sound: "바람 소리 뚝 끊김 → 정적 → '띵!'",
    dialogue: "대사 없음 (핵심 전환 컷)",
    refs: "야구공 3단계 + 우주 배경",
    note: "빨간 실밥을 정면으로 고정하고 좌측 웜라이트, 우측 그림자를 강조합니다."
  },
  {
    id: 7,
    time: "0:11~0:20.5",
    dur: 9.5,
    title: "초특가 할인 폭발",
    file: "scene07_sale_burst.png",
    bg: "linear-gradient(135deg, #92670a 0%, #091422 75%)",
    status: "critical",
    statusLabel: "합성/재생성",
    desc: "공이 터지고 캐스터가 외치는 동안 로고와 배너가 자리를 잡습니다. 0:13부터 상품 6종(사과·배추·한우·연어·라면·콜라)이 하나씩 등장합니다.",
    camera: "90% 안전영역 내 중앙 고정",
    sound: "폭발음·함성 → 0:13 경쾌한 BGM·'뿅!'",
    dialogue: "캐스터: “터졌습니다! 할인이 터졌습니다!” → 나레이션: “사과, 배추, 한우, 연어, 라면, 콜라까지! 이마트 초특가 할인!”",
    refs: "야구공 4단계 + 공식 로고 + 상품 실사",
    note: "라면·콜라는 실사로 바꾸고 상품은 단독으로 들어오도록 레이어를 나눕니다. 금색·흰색 리본은 로고·배너 뒤로 퍼지게 합니다."
  },
  {
    id: 8,
    time: "0:20.5~0:27",
    dur: 6.5,
    title: "외계인의 전화",
    file: "scene08_alien_call.png",
    bg: "linear-gradient(135deg, #091422 40%, #6d7539 135%)",
    status: "critical",
    statusLabel: "재생성",
    desc: "야구 유니폼을 입은 3D 외계인이 담담한 표정으로 통화하며 반전 유머를 완성합니다.",
    camera: "우측 상반신 클로즈업",
    sound: "BGM 축소 → 버튼음 → 연결음",
    dialogue: "외계인: “엄마, 이마트 할인한대.”",
    refs: "외계인 시트(통화 포즈) + 공식 로고",
    note: "좌측 2/3 배너·상품은 디밍/아웃포커스로 눌러 연기에 집중시키고, 외계인에는 따뜻한 노란 림라이트를 약하게 줍니다."
  },
  {
    id: 9,
    time: "0:27~0:30",
    dur: 3.0,
    title: "엔딩 화면",
    file: "scene09_ending.png",
    bg: "linear-gradient(135deg, #091422 45%, #b47b00 155%)",
    status: "edit",
    statusLabel: "재생성",
    desc: "중앙 emart 로고, 행사 기간(예시), 할인율 자리, 안내 줄, 손 흔드는 외계인으로 마무리합니다.",
    camera: "고정 엔딩 카드 (90% 안전영역)",
    sound: "대체 음원 + 나레이션(선택)",
    dialogue: "“가까운 이마트에서 만나세요!”",
    refs: "외계인 시트(인사 포즈) + 공식 로고",
    note: "외계인은 씬 8과 같은 비율로 맞추고 하단에 콘셉트 고지 문구를 넣습니다."
  }
];

const scenes15 = [
  { ...scenes30[0], time: "0:00~0:02.0", dur: 2.0, title: "야구장 → 눈빛 (15s)", file: "scene01_stadium.png → scene02_pitcher.png · scene02_batter.png", refs: "씬 1 원본 + 공식 emart 로고, 투수 시트, 타자 시트", note: "씬 3은 제외합니다. 본편에서 수정한 씬 1·2 에셋을 그대로 씁니다.", desc: "씬 1 야구장(1초) → 씬 2 투수·타자 눈빛(1초)으로 빠르게 진입합니다." },
  { ...scenes30[3], time: "0:02.0~0:03.5", dur: 1.5, title: "홈런 (15s)", note: "씬 5 대기권 돌파는 제외하고 바로 우주로 넘어갑니다.", dialogue: "캐스터: “타자, 강하게 잡아당겼습니다!!!”" },
  { ...scenes30[5], time: "0:03.5~0:04.5", dur: 1.0, title: "우주 정적 (1s)" },
  { ...scenes30[6], time: "0:04.5~0:10.0", dur: 5.5, title: "초특가 할인 + 핵심 4종", dialogue: "캐스터: “할인이 터졌습니다!” → 나레이션: “사과, 한우, 연어, 라면까지! 이마트 초특가 할인!”", desc: "폭발 직후 캐스터의 외침에 이어 사과·한우·연어·라면 4종과 행사 기간 자막으로 핵심만 압축합니다." },
  { ...scenes30[7], time: "0:10.0~0:13.0", dur: 3.0, title: "외계인의 전화 (15s)" },
  { ...scenes30[8], time: "0:13.0~0:15.0", dur: 2.0, title: "엔딩 화면 (2s)" }
];

const palette = [
  { name: "펜스 짙은 녹색", hex: "#1C3832" },
  { name: "타자 노란 상의", hex: "#E8B02A" },
  { name: "emart 노랑", hex: "#F7B72A" },
  { name: "금색 리본", hex: "#DDBB6D" },
  { name: "우주 남색", hex: "#091422" },
  { name: "지구 파랑", hex: "#88ADC7" },
  { name: "외계인 피부", hex: "#A0A864" },
  { name: "빨간 라인", hex: "#C8302E" }
];

let currentMode = "30s";
let currentFilter = "all";

const timelineBar = document.getElementById("timelineBar");
const timelineTitle = document.getElementById("timelineTitle");
const storyboardGrid = document.getElementById("storyboardGrid");
const timelineSection = document.getElementById("timelineSection");
const storyboardSection = document.getElementById("storyboardSection");
const fixSection = document.getElementById("fixSection");
const statusFilter = document.getElementById("statusFilter");
const safeAreaToggle = document.getElementById("safeAreaToggle");
const sceneModal = document.getElementById("sceneModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

function getCurrentData() {
  return currentMode === "15s" ? scenes15 : scenes30;
}

function renderTimeline() {
  const data = getCurrentData();
  const total = data.reduce((sum, s) => sum + s.dur, 0);
  timelineTitle.textContent = currentMode === "15s"
    ? "15초 축약편 타임라인 (총 15.0초)"
    : "30초 본편 타임라인 (총 30.0초)";

  timelineBar.innerHTML = data.map(s => {
    const pct = (s.dur / total) * 100;
    const bg = s.status === "critical" ? "#b91c1c" : s.status === "edit" ? "#b45309" : "#15803d";
    return `
      <button class="timeline-seg" style="width:${pct}%; background:${bg};" data-id="${s.id}" title="씬 ${s.id}: ${s.title} (${s.time})">
        <span class="seg-num">S${s.id}</span>
        <span class="seg-dur">${s.dur}s</span>
      </button>
    `;
  }).join("");

  timelineBar.querySelectorAll(".timeline-seg").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = document.querySelector(`.scene-card[data-id="${btn.dataset.id}"]`);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });
}

function renderCards() {
  const data = getCurrentData().filter(s => currentFilter === "all" || s.status === currentFilter);
  if (!data.length) {
    storyboardGrid.innerHTML = `<p style="color:#475569;">해당 상태의 씬이 없습니다.</p>`;
    return;
  }

  storyboardGrid.innerHTML = data.map(s => `
    <article class="scene-card" data-id="${s.id}">
      <div class="scene-visual" style="background:${s.bg};">
        <div class="safe-area-box"></div>
        <div class="visual-top">
          <span class="scene-pill">씬 ${s.id} · ${s.time}</span>
          <span class="status-pill status-${s.status}">${s.statusLabel}</span>
        </div>
        <div class="visual-center">
          <div class="v-title">${s.title}</div>
          <div class="v-file">${s.file}</div>
        </div>
        <div class="visual-bottom">
          <span>${s.dur.toFixed(1)}초</span>
          <span>안전영역 90%</span>
        </div>
      </div>
      <div class="scene-body">
        <p class="scene-desc">${s.desc}</p>
        <div class="scene-meta-row">
          <div><strong>카메라</strong>${s.camera}</div>
          <div><strong>사운드</strong>${s.sound}</div>
        </div>
        <div class="scene-dialogue">${s.dialogue}</div>
        <p class="scene-refs"><strong>첨부 레퍼런스</strong>${s.refs}</p>
        <p class="scene-note"><strong>보완 포인트:</strong> ${s.note}</p>
      </div>
    </article>
  `).join("");

  storyboardGrid.querySelectorAll(".scene-card").forEach(card => {
    card.addEventListener("click", () => {
      const item = getCurrentData().find(x => x.id === Number(card.dataset.id));
      if (!item) return;
      modalBody.innerHTML = `
        <span class="status-pill status-${item.status}" style="display:inline-block; margin-bottom:10px;">${item.statusLabel}</span>
        <h2 id="modalTitle" style="margin-bottom:6px;">씬 ${item.id}. ${item.title} (${item.time})</h2>
        <p style="font-size:13px; color:#475569; margin-bottom:16px;">키이미지: <code>${item.file}</code> · 길이: ${item.dur.toFixed(1)}초</p>
        <div style="display:flex; flex-direction:column; gap:12px; font-size:14px;">
          <div><strong>화면 구성:</strong> ${item.desc}</div>
          <div><strong>카메라 워크:</strong> ${item.camera}</div>
          <div><strong>오디오/SFX:</strong> ${item.sound}</div>
          <div><strong>대사/나레이션:</strong> ${item.dialogue}</div>
          <div><strong>첨부 레퍼런스:</strong> ${item.refs}</div>
          <div style="background:#fffbeb; padding:12px 14px; border-radius:10px; border-left:4px solid #f7b72a;">
            <strong>제출 전 보완 가이드:</strong><br/>${item.note}
          </div>
        </div>
      `;
      sceneModal.classList.remove("hidden");
    });
  });
}

function renderPalette() {
  document.getElementById("paletteGrid").innerHTML = palette.map(c => `
    <div class="swatch">
      <div class="swatch-color" style="background:${c.hex};"></div>
      <div class="swatch-info">
        <strong>${c.name}</strong>
        <span>${c.hex}</span>
      </div>
    </div>
  `).join("");
}

function switchMode(mode) {
  currentMode = mode;
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === mode);
  });

  const isFix = mode === "fix";
  timelineSection.classList.toggle("hidden", isFix);
  storyboardSection.classList.toggle("hidden", isFix);
  fixSection.classList.toggle("hidden", !isFix);

  if (!isFix) {
    renderTimeline();
    renderCards();
  }
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => switchMode(btn.dataset.mode));
});

statusFilter.addEventListener("change", (e) => {
  currentFilter = e.target.value;
  if (currentMode !== "fix") renderCards();
});

safeAreaToggle.addEventListener("change", (e) => {
  document.body.classList.toggle("hide-safe", !e.target.checked);
});

modalClose.addEventListener("click", () => sceneModal.classList.add("hidden"));
sceneModal.querySelector(".modal-backdrop").addEventListener("click", () => sceneModal.classList.add("hidden"));

renderPalette();
renderTimeline();
renderCards();
