const LEVEL_META = {
  5: { kr: "완전 독립", emr: "Indep" },
  4: { kr: "최소 도움", emr: "Min A" },
  3: { kr: "중등도 도움", emr: "Mod A" },
  2: { kr: "최대 도움", emr: "Max A" },
  1: { kr: "완전 의존", emr: "Total A" }
};

const MBI_ITEMS = [
  {
    id: "hygiene",
    domain: "Self-care",
    title: "1. 개인위생 (Personal Hygiene)",
    emrName: "Personal hygiene",
    desc: "양치질, 손 씻기, 세안, 머리 빗기, 면도/화장 수행 정도를 체크하세요.",
    scores: { 1: 0, 2: 1, 3: 3, 4: 4, 5: 5 },
    maxScore: 5,
    questions: [
      {
        key: "main",
        type: "radio",
        title: "핵심 활동(양치질, 손 씻기, 세안, 머리 빗기, 면도)을 혼자서 수행할 수 있나요?",
        options: [
          { value: "indep", label: "모든 활동을 도움 없이 안전하게 혼자 수행함", level: 5, kr: "양치·세안·머리빗기·면도 등 전 과정 독립 수행 가능", emr: "all steps indep" },
          { value: "min", label: "핵심 활동은 혼자 하나, 수행 전·후 최소한의 도움 필요 (물 온도 조절, 면도날 고정, 플러그 끼우기, 뒷정리 등)", level: 4, kr: "핵심 활동 독립 가능하나 수행 전·후 안전 준비 및 정리 등 최소 도움 필요", emr: "set-up/clean-up assist" },
          { value: "mod", label: "환자 참여가 더 많으나 1가지 이상 부분 도움 또는 지속적 힌트(큐) 필요 (한 손 씻기/말리기, 턱밑 면도, 뒷머리 빗기 등)", level: 3, kr: "지속적 큐 또는 일부 단계(한 손 씻기/말리기, 뒷머리 빗기 등) 부분 도움 필요", emr: "partial assist & verbal cue" },
          { value: "max", label: "1~2가지는 시도하나 대부분의 단계에서 타인의 도움이 더 많음", level: 2, kr: "1~2가지 활동 외 대부분 단계에서 최대 도움 필요", emr: "max assist in most steps" },
          { value: "total", label: "모든 과정에서 전적으로 타인에게 의존함", level: 1, kr: "개인위생 전 과정 완전 의존", emr: "total dependent" }
        ]
      },
      {
        key: "details",
        type: "checkbox",
        title: "도움이 필요한 세부 항목이 있다면 모두 선택하세요 (선택)",
        options: [
          { value: "prep", label: "안전 준비 (뜨거운 물 조절, 플러그·면도날 끼우기)", kr: "안전 준비 도움", emr: "safety set-up" },
          { value: "brush", label: "양치질 / 의치 착탈·세척", kr: "양치질 도움", emr: "brushing assist" },
          { value: "wash", label: "손 씻기 / 세안 / 수건으로 닦기", kr: "세안·손씻기 도움", emr: "washing/drying assist" },
          { value: "hair", label: "머리 빗기 (뒷머리 등)", kr: "머리빗기 도움", emr: "combing assist" },
          { value: "shave", label: "면도하기 (얼굴·코밑·턱밑)", kr: "면도 도움", emr: "shaving assist", genderOnly: "M" },
          { value: "makeup", label: "화장하기 / 지우기 / 고치기", kr: "화장 도움", emr: "make-up assist", makeupOnly: true }
        ]
      }
    ]
  },
  {
    id: "bathing",
    domain: "Self-care",
    title: "2. 목욕하기 (Bathing)",
    emrName: "Bathing",
    desc: "샤워, 욕조 목욕, 스펀지 목욕(머리 감기 포함) 수행 정도를 체크하세요.",
    scores: { 1: 0, 2: 1, 3: 3, 4: 4, 5: 5 },
    maxScore: 5,
    questions: [
      {
        key: "main",
        type: "radio",
        title: "목욕(씻기, 헹구기, 닦기, 머리 감기) 수행 수준은 어느 정도인가요?",
        options: [
          { value: "indep", label: "도움 없이 모든 단계를 독립 수행함 (긴 손잡이 스펀지 등 보조도구 사용, 시간 2배 이내 지연 포함)", level: 5, kr: "보조도구 활용 포함 목욕 전 과정 독립 수행 가능", emr: "all steps indep" },
          { value: "min", label: "씻기·헹구기·닦기는 혼자 하나 물 온도·용품 준비, 욕실 이동 시 감독 필요 또는 시간 3배 이상 소요", level: 4, kr: "씻기·닦기 독립 가능하나 사전 준비·이동 감독 필요(또는 시간 3배 이상 지연)", emr: "set-up/supervision or 3x time delay" },
          { value: "mod", label: "욕조/샤워 이동, 씻기·헹구기·닦기 중 일부 단계에 도움·힌트·감독 필요 (환자 참여가 더 많음)", level: 3, kr: "이동 또는 씻기·닦기 일부 단계에서 부분 도움 및 감독 필요", emr: "partial assist in transfer/washing/drying" },
          { value: "max", label: "가슴과 팔 정도만 스스로 씻을 수 있고 모든 단계에서 도움과 지시 필요", level: 2, kr: "가슴·팔 외 목욕 전 단계에서 최대 도움 필요", emr: "max assist (chest/arms only)" },
          { value: "total", label: "목욕 전 과정에 완전히 의존함", level: 1, kr: "목욕 전 과정 완전 의존", emr: "total dependent" }
        ]
      },
      {
        key: "details",
        type: "checkbox",
        title: "해당하는 세부 사항을 선택하세요 (선택)",
        options: [
          { value: "prep", label: "목욕물 온도 조절 / 용품 준비 도움", kr: "물온도·용품 준비 도움", emr: "water/item set-up" },
          { value: "transfer", label: "욕실 이동 / 욕조·샤워의자 앉기 감독·도움", kr: "욕실 이동 도움", emr: "tub/shower transfer assist" },
          { value: "distal", label: "등·다리·발 등 신체 원위부 씻기/닦기 도움", kr: "등·하지 씻기/닦기 도움", emr: "back/LE washing assist" },
          { value: "hair", label: "머리 감기 도움", kr: "머리감기 도움", emr: "hair washing assist" },
          { value: "time3", label: "정상인 대비 3배 이상 시간 소요", kr: "시간 지연(3배 이상)", emr: "time delay(>=3x)" }
        ]
      }
    ]
  },
  {
    id: "feeding",
    domain: "Self-care",
    title: "3. 식사하기 (Feeding)",
    emrName: "Feeding",
    desc: "식사 준비, 도구 사용, 음식 뜨기, 삼키기 또는 튜브영양 수행 정도를 체크하세요.",
    scores: { 1: 0, 2: 2, 3: 5, 4: 8, 5: 10 },
    maxScore: 10,
    questions: [
      {
        key: "main",
        type: "radio",
        title: "차려진 음식을 스스로 먹는 수준은 어느 정도인가요?",
        options: [
          { value: "indep", label: "음식이 손 닿는 곳에 있으면 준비(고기 자르기 등)부터 먹기까지 전 과정 독립 수행 (보조도구 포함)", level: 5, kr: "식사 준비 및 도구 사용 포함 독립 식사 가능", emr: "indep feeding" },
          { value: "min", label: "고기·김치 자르기, 생선 바르기, 병뚜껑 열기 등 난이도 높은 준비만 해주면 혼자 먹음 (연하보조식 배려·시간 지연 포함)", level: 4, kr: "난이도 높은 식사 준비(자르기·뚜껑 열기 등) 시 독립 식사 가능", emr: "set-up for cutting/opening, indep eating" },
          { value: "mod", label: "국에 밥 말기, 비비기, 물 따르기 등 일반적 준비가 필요하거나 속도 조절·삼킴 안전을 위한 감독/지시 필요", level: 3, kr: "일반적 식사 준비 및 속도/삼킴 감독 하에 자가 식사 가능", emr: "general set-up & supervision" },
          { value: "max", label: "숟가락을 잡거나 입으로 가져갈 수 있으나 음식을 떠주는 등 식사 중 적극적 도움 필요", level: 2, kr: "도구 조작 일부 가능하나 식사 중 적극적 도움 필요", emr: "active assist during meal" },
          { value: "total", label: "전적으로 떠먹여 주어야 함 (씹고 삼키기만 가능) 또는 튜브영양(L-tube/PEG) 전 과정 의존", level: 1, kr: "자가 식사 불가(전적 도움 또는 관급식 전 과정 의존)", emr: "total dependent / tube feeding" }
        ]
      },
      {
        key: "details",
        type: "checkbox",
        title: "세부 식이 및 도구 상태를 선택하세요 (선택)",
        options: [
          { value: "spoonOnly", label: "숟가락만 사용 (젓가락 사용 불가)", kr: "숟가락 단독 사용", emr: "spoon only" },
          { value: "dysphagiaDiet", label: "연하보조식(다진식·갈은식·점도증진제 등) 섭취", kr: "연하보조식", emr: "dysphagia diet" },
          { value: "tube", label: "튜브영양 (L-tube / PEG)", kr: "튜브영양", emr: "tube feeding" },
          { value: "cutAssist", label: "고기·김치 자르기 / 생선 바르기 / 병뚜껑 열기 도움", kr: "난이도 높은 준비 도움", emr: "cutting/opening assist" },
          { value: "delay", label: "식사 시간 지연됨", kr: "식사 시간 지연", emr: "time delay(+)" }
        ]
      }
    ]
  },
  {
    id: "toileting",
    domain: "Self-care",
    title: "4. 용변처리 (Toileting)",
    emrName: "Toileting",
    desc: "변기 접근, 옷 내리기/올리기, 앉고 일어서기, 회음부 위생, 손 씻기 수행 정도를 체크하세요.",
    scores: { 1: 0, 2: 2, 3: 5, 4: 8, 5: 10 },
    maxScore: 10,
    questions: [
      {
        key: "main",
        type: "radio",
        title: "화장실(또는 밤에 이동변기)에서 용변 처리하는 수준은 어느 정도인가요?",
        options: [
          { value: "indep", label: "변기 접근, 옷 정리, 회음부 위생, 물 내리기까지 전 과정 독립 수행 (이동변기 사용 시 세척까지 독립)", level: 5, kr: "변기 접근·착탈의·회음부 위생 등 용변처리 전 과정 독립 수행", emr: "all steps indep" },
          { value: "min", label: "혼자 수행 가능하나 안전 감독, 화장지 준비/변기 위치 안내, 또는 밤에 이동변기 세척에 도움 필요", level: 4, kr: "안전 감독 또는 화장지 준비/이동변기 세척 등 최소 도움 필요", emr: "supervision / commode cleaning assist" },
          { value: "mod", label: "회음부 위생 등 1가지 이상은 독립 수행하나, 착·탈의, 균형 잡기, 손 씻기, 이동에 부분 도움/감독 필요", level: 3, kr: "일부 단계(회음부 위생 등) 가능하나 착탈의·균형·이동에 부분 도움 필요", emr: "partial assist in clothing/balance/transfer" },
          { value: "max", label: "이동, 옷 정리, 화장지 사용, 회음부 위생 등 모든 과정에서 많은 도움 필요", level: 2, kr: "용변처리 전 과정에서 최대 도움 필요", emr: "max assist in all steps" },
          { value: "total", label: "용변처리 전 과정에 완전히 의존함 (기저귀/침상 처리 등)", level: 1, kr: "용변처리 전 과정 완전 의존", emr: "total dependent" }
        ]
      },
      {
        key: "details",
        type: "checkbox",
        title: "세부 사항을 선택하세요 (선택)",
        options: [
          { value: "bidet", label: "비데 사용 (보조도구로 간주)", kr: "비데 사용", emr: "bidet(+)" },
          { value: "bidetAssist", label: "비데 조작에 도움 필요 (회음부 위생 도움)", kr: "비데 조작 도움", emr: "bidet assist" },
          { value: "commode", label: "야간 이동변기 사용 (세척 도움 필요)", kr: "야간 이동변기 세척 도움", emr: "night commode cleaning assist" },
          { value: "balance", label: "옷 내리기/올리기 시 균형 잡기 도움", kr: "착탈의 시 균형 도움", emr: "balance assist during clothing" }
        ]
      }
    ]
  },
  {
    id: "stairs",
    domain: "Mobility",
    title: "5. 계단 오르내리기 (Stair Climbing)",
    emrName: "Stair climbing",
    desc: "한 층(12~14개 계단) 오르내리기 및 보행 보조장비 운반 수행 정도를 체크하세요.",
    scores: { 1: 0, 2: 2, 3: 5, 4: 8, 5: 10 },
    maxScore: 10,
    questions: [
      {
        key: "main",
        type: "radio",
        title: "계단 한 층(12~14개)을 오르내리는 수준은 어느 정도인가요?",
        options: [
          { value: "indep", label: "도움이나 감독 없이 안전하게 오르내림 (난간, 지팡이·목발 등 보조장비 독립 사용 및 운반 포함)", level: 5, kr: "한 층 계단 오르내리기 및 보조장비 운반 독립 수행", emr: "indep 1 flight" },
          { value: "min", label: "스스로 오르내리고 보조도구도 운반하나, 근력 저하·호흡곤란 등으로 가끔 안전 감독 필요", level: 4, kr: "스스로 계단 이용 가능하나 안전을 위한 감독 필요", emr: "supervision for safety" },
          { value: "mod", label: "계단 오르내리기는 가능하나 보행 보조기를 스스로 나를 수 없어 감독이나 보조 필요", level: 3, kr: "계단 승강 가능하나 보조기 운반 및 감독/부분 도움 필요", emr: "assist for carrying aid & supervision" },
          { value: "max", label: "1명의 부축과 보행 보조장비 사용 등 모든 과정에서 도움 필요", level: 2, kr: "1인 부축 등 계단 승강 전 과정 최대 도움 필요", emr: "max assist (1 person)" },
          { value: "total", label: "계단을 오르내릴 수 없음 (또는 2명의 도움 필요)", level: 1, kr: "계단 승강 불가", emr: "unable" }
        ]
      },
      {
        key: "details",
        type: "checkbox",
        title: "세부 사항을 선택하세요 (선택)",
        options: [
          { value: "rail", label: "난간 잡고 이용", kr: "난간 사용", emr: "handrail(+)" },
          { value: "cane", label: "지팡이/목발 사용", kr: "지팡이/목발 사용", emr: "cane/crutch(+)" },
          { value: "dyspnea", label: "호흡곤란/피로로 휴식 또는 감독 필요", kr: "호흡곤란·피로로 감독 필요", emr: "supervision d/t dyspnea/fatigue" }
        ]
      }
    ]
  },
  {
    id: "dressing",
    domain: "Self-care",
    title: "6. 옷 입고 벗기 (Dressing)",
    emrName: "Dressing",
    desc: "상의·하의·속옷·양말·신발 착탈의, 여밈장치(단추·지퍼 등), 보조기 착용 정도를 체크하세요.",
    scores: { 1: 0, 2: 2, 3: 5, 4: 8, 5: 10 },
    maxScore: 10,
    questions: [
      {
        key: "main",
        type: "radio",
        title: "옷을 입고 벗는 수행 수준은 어느 정도인가요?",
        options: [
          { value: "indep", label: "모든 종류의 옷과 신발·보조기를 시간 지연 없이 독립적으로 입고 벗음 (보조도구 사용 포함)", level: 5, kr: "전 의류 착탈의 및 여밈장치 조작 독립 수행", emr: "indep dressing" },
          { value: "min", label: "옷을 몸에 끼우고 빼는 것은 혼자 하나, 옷 꺼내기·여밈장치(단추·지퍼·브래지어·신발끈)·보조기 고정에 최소 도움 필요 또는 시간 3배 이상 소요", level: 4, kr: "착탈의 동작 독립 가능하나 준비·여밈장치·마무리 최소 도움(또는 시간 3배 지연)", emr: "min assist for fasteners/set-up or 3x delay" },
          { value: "mod", label: "옷을 입고 벗는 과정에서 부분적인 도움 필요 (타인의 도움보다 환자의 참여가 더 많음)", level: 3, kr: "상의/하의 착탈의 과정에서 부분 도움 필요(환자 참여 우세)", emr: "partial assist in upper/lower dressing" },
          { value: "max", label: "옷 입기에 일부 참여는 하나 모든 활동에서 타인의 도움이 더 많이 필요함", level: 2, kr: "일부 참여 가능하나 전 과정에서 최대 도움 필요", emr: "max assist in all steps" },
          { value: "total", label: "모든 과정에 완전히 의존함", level: 1, kr: "옷 입고 벗기 전 과정 완전 의존", emr: "total dependent" }
        ]
      },
      {
        key: "details",
        type: "checkbox",
        title: "도움이 필요한 세부 영역을 선택하세요 (선택)",
        options: [
          { value: "fastener", label: "단추·지퍼·벨트·브래지어 후크·신발끈 조작", kr: "여밈장치 조작 도움", emr: "fastener assist" },
          { value: "lower", label: "하의·양말·신발 착탈의", kr: "하의·양말·신발 도움", emr: "LE dressing assist" },
          { value: "orthosis", label: "보조기/코르셋 착용 및 고정", kr: "보조기 착용 도움", emr: "orthosis assist" },
          { value: "delay", label: "정상인 대비 3배 이상 시간 소요", kr: "시간 지연(3배 이상)", emr: "time delay(>=3x)" }
        ]
      }
    ]
  },
  {
    id: "bowel",
    domain: "Sphincter",
    title: "7. 대변 조절 (Bowel Control)",
    emrName: "Bowel control",
    desc: "실변 유무, 배변 자세 취하기, 좌약·관장·기저귀 등 보조도구 관리 정도를 체크하세요.",
    scores: { 1: 0, 2: 2, 3: 5, 4: 8, 5: 10 },
    maxScore: 10,
    questions: [
      {
        key: "main",
        type: "radio",
        title: "대변 조절 및 배변 관리 수준은 어느 정도인가요?",
        options: [
          { value: "indep", label: "실변 없이 항상 조절 가능 (약물·좌약·관장·인공항문 관리도 독립 수행)", level: 5, kr: "실변 없이 대변 조절 독립 가능", emr: "continent, indep" },
          { value: "min", label: "대체로 조절 가능하나 가끔 실변이 있거나, 규칙적 배변을 위한 힌트/재촉·좌약/관장 시 감독 필요", level: 4, kr: "가끔 실변 또는 배변 유도/좌약·관장 시 감독 필요", emr: "occasional accident or supervision" },
          { value: "mod", label: "배변 자세는 취할 수 있으나 종종 실변이 있고, 회음부 뒤처리·패드/기저귀 등 보조기구 사용에 도움 필요", level: 3, kr: "배변 자세 가능하나 종종 실변, 뒤처리·보조기구 도움 필요", emr: "frequent accidents, assist for hygiene/pad" },
          { value: "max", label: "종종 실변이 있으며 배변 자세 취하기 및 패드 착용 등에 최대 도움 필요 (배변훈련 초기)", level: 2, kr: "종종 실변, 배변 자세 및 패드 착용 최대 도움 필요", emr: "max assist for positioning/pad" },
          { value: "total", label: "대변 조절 불가 (기저귀/흡수용 패드 항시 착용, 완전 의존)", level: 1, kr: "대변 조절 불가(기저귀 착용, 완전 의존)", emr: "incontinent, diaper dependent" }
        ]
      },
      {
        key: "details",
        type: "checkbox",
        title: "세부 사항을 선택하세요 (선택)",
        options: [
          { value: "laxative", label: "변비약/좌약/관장 사용 중", kr: "배변 약물/관장 사용", emr: "laxative/enema(+)" },
          { value: "diaper", label: "기저귀/패드 착용", kr: "기저귀/패드 착용", emr: "diaper/pad(+)" },
          { value: "stoma", label: "인공항문(장루) 관리", kr: "장루 관리", emr: "ostomy care" }
        ]
      }
    ]
  },
  {
    id: "bladder",
    domain: "Sphincter",
    title: "8. 소변 조절 (Bladder Control)",
    emrName: "Bladder control",
    desc: "주·야간 실뇨 유무, 배뇨 자세, 도뇨관·소변통·기저귀 관리 정도를 체크하세요.",
    scores: { 1: 0, 2: 2, 3: 5, 4: 8, 5: 10 },
    maxScore: 10,
    questions: [
      {
        key: "main",
        type: "radio",
        title: "소변 조절 및 배뇨 관리 수준은 어느 정도인가요?",
        options: [
          { value: "indep", label: "낮과 밤 모두 실뇨 없이 조절 가능 (도뇨기구·패드·약물도 독립 관리)", level: 5, kr: "주·야간 실뇨 없이 소변 조절 독립 가능", emr: "continent day & night, indep" },
          { value: "min", label: "대체로 조절되나 가끔 실뇨가 있거나, 규칙적 배뇨 힌트/재촉 또는 기구 사용에 약간의 도움 필요", level: 4, kr: "가끔 실뇨 또는 배뇨 힌트/기구 사용 최소 도움 필요", emr: "occasional accident / min assist for device" },
          { value: "mod", label: "낮에는 조절되나 밤에 실뇨가 있고, 배뇨 자세·기구(소변통/패드) 사용에 유도·감독·도움 필요", level: 3, kr: "야간 실뇨 있으며 배뇨 자세·보조기구 사용에 부분 도움 필요", emr: "night incontinence, partial assist for device" },
          { value: "max", label: "실뇨가 있으며 배뇨 자세 및 외부 도뇨기구·배뇨백 관리에 전반적(최대) 도움 필요", level: 2, kr: "실뇨 있으며 배뇨 자세·기구 관리 최대 도움 필요", emr: "incontinent, max assist for device" },
          { value: "total", label: "배뇨 조절 불가(주·야간 실뇨) 또는 지속적 유치도뇨관(Foley) 유지하며 전적 의존", level: 1, kr: "소변 조절 불가(지속적 도뇨 또는 기저귀 완전 의존)", emr: "incontinent / Foley dependent" }
        ]
      },
      {
        key: "details",
        type: "checkbox",
        title: "세부 사항을 선택하세요 (선택)",
        options: [
          { value: "foley", label: "유치도뇨관(Foley) 유지 중", kr: "Foley 유지 중", emr: "Foley cath(+)" },
          { value: "cic", label: "간헐적 도뇨(CIC) 시행", kr: "CIC 시행", emr: "CIC(+)" },
          { value: "diaper", label: "기저귀/패드 착용", kr: "기저귀/패드 착용", emr: "diaper/pad(+)" },
          { value: "urinal", label: "소변통/이동변기 사용", kr: "소변통 사용", emr: "urinal(+)" }
        ]
      }
    ]
  },
  {
    id: "ambulation",
    domain: "Mobility",
    title: "9. 보행 (Ambulation)",
    emrName: "Ambulation",
    desc: "50m 평지 보행, 모퉁이 돌기·문턱 넘기, 보행보조도구 사용 정도를 체크하세요. (보행 불가 시 의자차 항목으로 자동 이동합니다)",
    scores: { 1: 0, 2: 3, 3: 8, 4: 12, 5: 15 },
    maxScore: 15,
    questions: [
      {
        key: "main",
        type: "radio",
        title: "보행 수행 수준은 어느 정도인가요?",
        options: [
          { value: "indep", label: "도움·감독 없이 50m 이상 안전하게 보행 가능 (보조기·지팡이·워커 독립 사용, 길 찾기 포함)", level: 5, kr: "50m 이상 독립 보행 가능(보조도구 독립 사용 포함)", emr: "indep ambulation >=50m" },
          { value: "min", label: "독립 보행 가능하나 50m 미만 거리 제한, 시간 지연, 또는 안전을 위한 감독·힌트 필요", level: 4, kr: "독립 보행 가능하나 50m 미만 제한·시간 지연 또는 안전 감독 필요", emr: "ambulation <50m or supervision" },
          { value: "mod", label: "보행 가능하나 보조도구 잡기/조작 또는 모퉁이 돌기·문턱 넘기·울퉁불퉁한 지면에서 1명의 도움 필요", level: 3, kr: "평지 보행 가능하나 보조도구 조작·불규칙 지면·회전 시 부분 도움 필요", emr: "partial assist for aid/uneven surface" },
          { value: "max", label: "보행하는 동안 지속적으로 1명 이상의 부축(최대 도움)이 필요함", level: 2, kr: "보행 시 지속적 1인 이상 최대 도움 필요", emr: "max assist (constant >=1 person)" },
          { value: "total", label: "스스로 보행할 수 없음 (2명의 도움 필요 → 의자차 평가로 이동)", level: 1, kr: "보행 불가(의자차 항목으로 평가)", emr: "unable (evaluate W/C)" }
        ]
      },
      {
        key: "details",
        type: "checkbox",
        title: "사용 중인 보행 보조도구 및 제한사항 (선택)",
        options: [
          { value: "cane", label: "지팡이(Cane) 사용", kr: "지팡이 사용", emr: "cane(+)" },
          { value: "walker", label: "보행기(Walker) 사용", kr: "워커 사용", emr: "walker(+)" },
          { value: "afo", label: "발목보조기(AFO) 등 보조기 착용", kr: "보조기 착용", emr: "orthosis(+)" },
          { value: "under50", label: "50m 미만 보행 가능", kr: "50m 미만", emr: "<50m" }
        ]
      }
    ]
  },
  {
    id: "wheelchair",
    domain: "Mobility",
    title: "9-1. 의자차 이동 (Wheelchair)",
    emrName: "Wheelchair",
    desc: "보행이 불가능한 경우에만 평가합니다. 50m 이동, 코너 돌기, 제한된 공간 위치잡기 정도를 체크하세요.",
    scores: { 1: 0, 2: 1, 3: 3, 4: 4, 5: 5 },
    maxScore: 5,
    conditionalOn: { id: "ambulation", level: 1 },
    questions: [
      {
        key: "main",
        type: "radio",
        title: "의자차(휠체어) 조작 및 이동 수준은 어느 정도인가요?",
        options: [
          { value: "indep", label: "독립적으로 50m 이상 이동하며 코너 돌기·회전·탁자/침대/화장실 위치잡기까지 독립 수행", level: 5, kr: "50m 이상 의자차 독립 이동 및 제한 공간 위치잡기 가능", emr: "indep W/C >=50m" },
          { value: "min", label: "50m 이내 독립 운전 가능하나 시간 지연이 있거나, 좁은 모퉁이·제한된 공간에서 약간의 도움/지시 필요", level: 4, kr: "50m 이내 독립 이동 가능하나 좁은 공간 조작 시 최소 도움/감독 필요", emr: "W/C <50m or min assist in tight corners" },
          { value: "mod", label: "평지 이동 및 조작은 가능하나 가구 주위·좁은 공간에서 지속적인 1명의 도움 필요", level: 3, kr: "평지 이동 가능하나 제한 공간 조작에 지속적 부분 도움 필요", emr: "partial assist in tight spaces" },
          { value: "max", label: "평지 단거리 전진만 가능하며 브레이크·팔걸이 조작 및 이동 전반에 최대 도움 필요", level: 2, kr: "평지 단거리 이동만 가능하며 조작 전반 최대 도움 필요", emr: "short flat distance only, max assist" },
          { value: "total", label: "의자차 이동에 전적인 도움이 필요함", level: 1, kr: "의자차 이동 완전 의존", emr: "total dependent" }
        ]
      }
    ]
  },
  {
    id: "transfer",
    domain: "Mobility",
    title: "10. 의자/침대 이동 (Chair-Bed Transfer)",
    emrName: "Chair-Bed transfer",
    desc: "침대·의자(또는 의자차) 접근, 브레이크·발판 조작, 일어나기·회전·앉기 수행 정도를 체크하세요.",
    scores: { 1: 0, 2: 3, 3: 8, 4: 12, 5: 15 },
    maxScore: 15,
    questions: [
      {
        key: "main",
        type: "radio",
        title: "침대와 의자(또는 휠체어) 간 옮겨 앉기 수준은 어느 정도인가요?",
        options: [
          { value: "indep", label: "접근, 브레이크·발판 조작(휠체어 시), 앉고 서기·옮겨 앉기 전 과정 독립 수행 (보조도구 포함)", level: 5, kr: "의자/침대 이동 전 과정 독립 수행", emr: "indep transfer" },
          { value: "min", label: "혼자 옮겨 앉고 브레이크·발판 조작도 가능하나, 안전·자신감을 위한 감독 및 지시 필요", level: 4, kr: "독립 이동 가능하나 안전·자신감을 위한 감독 필요", emr: "supervision for safety/confidence" },
          { value: "mod", label: "이동 동작의 어느 단계에서든 1명의 부분적인 도움이 필요함", level: 3, kr: "이동 과정 중 1인의 부분 도움 필요", emr: "partial assist (1 person)" },
          { value: "max", label: "환자가 일부 참여는 하지만 전 과정에서 1명의 최대한의 도움이 필요함", level: 2, kr: "일부 참여 가능하나 전 과정 1인 최대 도움 필요", emr: "max assist (1 person)" },
          { value: "total", label: "이동에 전혀 참여하지 못하며 2명의 도움이 필요함", level: 1, kr: "이동 참여 불가(2인 완전 의존)", emr: "total dependent (2 persons)" }
        ]
      },
      {
        key: "details",
        type: "checkbox",
        title: "세부 사항을 선택하세요 (선택)",
        options: [
          { value: "board", label: "슬라이딩 보드 / 안전바 사용", kr: "보조도구(슬라이딩 보드/바) 사용", emr: "sliding board/bar(+)" },
          { value: "brake", label: "휠체어 브레이크·발판 조작 도움", kr: "브레이크·발판 조작 도움", emr: "brake/footrest assist" }
        ]
      }
    ]
  }
];