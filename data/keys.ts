// 생각 열쇠 17장.
// 원리는 임혜진(2012, 영재교육연구 22권 2호)이 초등학생용으로 고른 트리즈 17가지를 따르고,
// 쉬운 이름과 보기는 이 앱에서 새로 붙였다. 대회 문제나 해결 방향은 넣지 않는다(공개되는 코드).

export type KeyGroup = { title: string; color: "blue" | "green" | "amber" | "purple" };

export type ThinkingKey = {
  id: string;
  group: number;
  name: string;
  meaning: string;
  example: string;
  question: string;
  /** 연습 문제(젖은 신발)에서만 보여 주는 보기 */
  practice?: string;
};

export const GROUPS: KeyGroup[] = [
  { title: "어디만 바꿀까?", color: "blue" },
  { title: "언제 하면 될까?", color: "green" },
  { title: "모양이나 재료를 바꿀까?", color: "amber" },
  { title: "순서나 힘을 바꿀까?", color: "purple" },
];

export const KEYS: ThinkingKey[] = [
  {
    id: "split",
    group: 0,
    name: "나누기",
    meaning: "한 덩어리를 조각으로 나눠요",
    example: "한 칸씩 떼어 먹는 초콜릿",
    question: "내 문제에서는 무엇을 나눌까?",
    practice: "안쪽만 떼어서 따로 말려요",
  },
  {
    id: "take",
    group: 0,
    name: "빼내기",
    meaning: "꼭 필요한 것만, 또는 방해되는 것만 따로 빼요",
    example: "과일에서 즙만 짜낸 주스",
    question: "무엇만 쏙 빼내면 될까?",
  },
  {
    id: "spot",
    group: 0,
    name: "한 곳만 다르게",
    meaning: "모두 똑같이 두지 않고 한 곳만 바꿔요",
    example: "손잡이만 나무로 된 프라이팬",
    question: "딱 한 곳만 바꾼다면 어디일까?",
  },
  {
    id: "between",
    group: 0,
    name: "사이에 끼우기",
    meaning: "둘 사이에 다른 것을 넣어요",
    example: "뜨거운 냄비와 식탁 사이의 냄비 받침",
    question: "무엇과 무엇 사이에 넣을까?",
  },
  {
    id: "before",
    group: 1,
    name: "미리 하기",
    meaning: "나중에 할 일을 먼저 해 둬요",
    example: "씻고 잘라서 파는 채소",
    question: "무엇을 미리 해 둘까?",
    practice: "신기 전에 물이 덜 스미게 해 둬요",
  },
  {
    id: "guard",
    group: 1,
    name: "미리 막아 두기",
    meaning: "잘못될 때를 생각해 먼저 준비해요",
    example: "부딪힐 때를 위한 자동차 에어백",
    question: "언제 잘못될까? 그때를 위해 무엇을 둘까?",
  },
  {
    id: "rhythm",
    group: 1,
    name: "쉬었다 하기",
    meaning: "계속하지 않고 했다 쉬었다 되풀이해요",
    example: "깜빡깜빡하는 자전거 뒷불",
    question: "계속하지 않고 쉬었다 하면 어떨까?",
  },
  {
    id: "signal",
    group: 1,
    name: "알려 주기",
    meaning: "지금 어떤지 바로 알 수 있게 해요",
    example: "물이 끓으면 소리 나는 주전자",
    question: "지금 어떤지 무엇으로 알 수 있을까?",
    practice: "다 마르면 색으로 알 수 있게 해요",
  },
  {
    id: "join",
    group: 2,
    name: "합치기",
    meaning: "따로 있던 것을 하나로 모아요",
    example: "지우개가 달린 연필",
    question: "무엇과 무엇을 합칠까?",
  },
  {
    id: "multi",
    group: 2,
    name: "하나로 여러 일",
    meaning: "물건 하나가 여러 가지 일을 해요",
    example: "펼치면 침대가 되는 소파",
    question: "이 물건에 어떤 일을 하나 더 맡길까?",
  },
  {
    id: "nest",
    group: 2,
    name: "포개기",
    meaning: "하나를 다른 것 안에 쏙 넣어요",
    example: "인형 속에서 또 나오는 인형",
    question: "무엇을 무엇 안에 넣을 수 있을까?",
  },
  {
    id: "color",
    group: 2,
    name: "색 바꾸기",
    meaning: "색을 바꾸거나 속이 비쳐 보이게 해요",
    example: "뜨거운 물을 부으면 색이 변하는 컵",
    question: "색이 달라지면 무엇이 좋아질까?",
  },
  {
    id: "copy",
    group: 2,
    name: "본뜬 것 쓰기",
    meaning: "진짜 대신 본뜬 것이나 그림을 써요",
    example: "가게 앞에 놓인 음식 모형",
    question: "진짜 대신 무엇을 쓸 수 있을까?",
  },
  {
    id: "flip",
    group: 3,
    name: "거꾸로 하기",
    meaning: "순서나 방향, 움직이는 쪽을 뒤집어요",
    example: "사람 대신 바닥이 움직이는 러닝머신",
    question: "반대로 하면 어떻게 될까?",
  },
  {
    id: "lift",
    group: 3,
    name: "무게 덜기",
    meaning: "다른 힘이 무게를 대신 받쳐 줘요",
    example: "무거운 짐을 물에 띄워 옮기는 뗏목",
    question: "무엇이 무게를 대신 받쳐 줄까?",
  },
  {
    id: "self",
    group: 3,
    name: "스스로 하게",
    meaning: "사람이 안 해도 저절로 되게 해요",
    example: "손을 놓으면 저절로 닫히는 문",
    question: "저절로 되게 하려면 무엇이 필요할까?",
  },
  {
    id: "renew",
    group: 3,
    name: "없애거나 되살리기",
    meaning: "다 쓴 것은 없어지거나 다시 쓸 수 있게 해요",
    example: "그릇까지 먹는 콘 아이스크림",
    question: "다 쓴 뒤에는 어떻게 되면 좋을까?",
  },
];
