// 먹물이 맛집 목록 — 가게를 추가할 때는 { ... }, 한 덩어리를 복사해서 아래에 붙이고 내용만 바꾸면 돼.
// lat(위도)·lng(경도): 네이버/구글 지도에서 가게를 길게 누르면 나오는 숫자 두 개
// tag: 협찬·직원 관계 등 표시 (없으면 빼기)
// menu: ["메뉴 가격", ...] 한 줄씩 / reel: 인스타 릴스 링크 / youtube: 유튜브 링크 (없으면 "" 로 비워두기)
const PLACES = [
  {
    name: "라멘포차",
    category: "라멘",
    area: "아산터미널",
    address: "충남 아산시 문화로 225 아산터미널 건물 6층",
    lat: 36.7846016,
    lng: 127.0160054,
    menu: ["탄탄멘 8,000원", "매운 돈코츠라멘 9,000원"],
    note: "출장 가기 전 버스 타기 전에 꼭 들르는 곳",
    reel: "https://www.instagram.com/reel/DhADl0VzPRs/",
    youtube: ""
  },
  {
    name: "미유 파스타",
    category: "파스타",
    area: "아산",
    address: "충남 아산시 충무로72번길 17-14 상가동 1층",
    lat: 36.7877005,
    lng: 127.0083529,
    menu: ["당근 뇨끼 17,000원", "베이컨 크림파스타 16,000원", "스테이크 (300g) 33,000원"],
    note: "빨간 벽돌 외관에 화이트톤 실내, 창가 1인석도 있어요",
    reel: "https://www.instagram.com/reel/DgzKQrMzGrz/",
    youtube: ""
  },
  {
    name: "피네 (P ne)",
    category: "디저트 카페",
    area: "온양",
    address: "충남 아산시 청운로 117-1 1층",
    lat: 36.7844199,
    lng: 127.0078318,
    menu: ["딸기 크럼블 푸딩 (가격 변동)", "후르츠 요거트 케이크 (가격 변동)"],
    note: "초록 식물이랑 창가 햇살이 예쁜 디저트 카페",
    reel: "https://www.instagram.com/reel/Dg32mN6zw4h/",
    youtube: ""
  },
  {
    name: "88냉삼 아산모종점",
    category: "냉삼",
    area: "아산 모종동",
    address: "충남 아산시 모종샛들1길 9 1층 101호",
    lat: 36.7830217,
    lng: 127.0233343,
    menu: ["88스페셜세트 (690g) 64,800원", "88모둠세트 (570g) 49,800원", "[2인] 호돌이세트 29,800원"],
    note: "후식 아이스크림은 무료 서비스",
    tag: "김먹물씨가 일하는 가게예요",
    reel: "https://www.instagram.com/reel/DgzzxzkSyNy/",
    youtube: ""
  },
  {
    name: "정제과",
    category: "베이커리 카페",
    area: "아산",
    address: "충남 아산시 문화로 257",
    lat: 36.790002,
    lng: 127.0144589,
    menu: ["딸기 생크림 케이크", "초코 케이크", "딸기 머랭 케이크"],
    note: "소금빵이랑 케이크 쇼케이스가 가득",
    reel: "",
    youtube: ""
  }
];

// ───────── 사이트 설정 ─────────
// links: 링크를 넣으면 화면 왼쪽 아래에 버튼이 자동으로 생겨 (비워두면 숨김)
// banners: 위에 돌아가는 '먹물이 일상' 배너. img = 그림 파일, text = 배너 문구, link = 누르면 갈 주소(없으면 "")
const SITE = {
  links: {
    instagram: "",
    youtube: "",
    blog: ""
  },
  bannerSeconds: 10,
  banners: [
    { img: "daily4.jpg", text: "다음 맛집 찾으러 출발", link: "" },
    { img: "daily5.jpg", text: "오늘은 팔 운동하는 날", link: "" },
    { img: "daily1.jpg", text: "라멘 한 그릇 후루룩", link: "" },
    { img: "daily6.jpg", text: "친구들이랑 수다 타임", link: "" },
    { img: "daily7.jpg", text: "아침 러닝 완주", link: "" },
    { img: "daily2.jpg", text: "이 딸기는 먹물이 거야", link: "" },
    { img: "daily8.jpg", text: "새벽까지 릴스 편집 중", link: "" },
    { img: "daily3.jpg", text: "파스타 돌돌 말기", link: "" },
    { img: "daily9.jpg", text: "주말엔 늦잠이지", link: "" },
    { img: "daily10.jpg", text: "비 오는 날 버스 기다리기", link: "" }
  ]
};
