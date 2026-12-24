// 먹물이 맛집 목록 — 가게를 추가할 때는 { ... }, 한 덩어리를 복사해서 아래에 붙이고 내용만 바꾸면 돼.
// lat(위도)·lng(경도): 네이버/구글 지도에서 가게를 길게 누르면 나오는 숫자 두 개
// id: 공유 링크 주소 끝에 붙는 영어 이름 (예: #ramen) / tag: 협찬 등 표시 (없으면 빼기) / sticker: 정보창 먹물이 스티커 그림 / keywords: 검색어 (비슷한 말·오타도 넣어두면 잘 찾아짐)
// menu: ["메뉴 가격", ...] 한 줄씩 / reel: 인스타 릴스 링크 / youtube: 유튜브 링크 (없으면 "" 로 비워두기)
const PLACES = [
  {
    id: "ramen",
    name: "라멘포차",
    sticker: "st-ramen.png",
    keywords: ["라멘","라면","면","일식","탄탄멘","돈코츠","매운","국물","차슈","터미널","혼밥","출장"],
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
    id: "miyu",
    name: "미유 파스타",
    sticker: "st-miyu.png",
    keywords: ["파스타","뇨끼","요끼","스테이크","양식","이탈리안","크림파스타","데이트","당근","혼밥","미유","miyu"],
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
    id: "pine",
    name: "피네 (P ne)",
    sticker: "st-pine.png",
    keywords: ["카페","디저트","딸기","케이크","푸딩","크럼블","요거트","커피","피네","pne"],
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
    id: "88naengsam",
    name: "88냉삼 아산모종점",
    sticker: "st-88.png",
    keywords: ["고기","냉삼","삼겹살","구이","고깃집","소주","맥주","소맥","술집","회식","냉면","물냉면","양은냉면","88","팔팔","8803"],
    category: "냉삼",
    area: "아산 모종동",
    address: "충남 아산시 모종샛들1길 9 1층 101호",
    lat: 36.7830217,
    lng: 127.0233343,
    menu: ["88스페셜세트 (690g) 64,800원", "양은 물냉면 5,800원", "소맥 세트 13,000원"],
    note: "후식 아이스크림은 무료 서비스",
    tag: "협찬",
    reel: "https://www.instagram.com/reel/DgzzxzkSyNy/",
    youtube: ""
  },
  {
    id: "jeongjegwa",
    name: "정제과",
    sticker: "st-jjg.png",
    keywords: ["베이커리","빵","빵집","케이크","카페","디저트","소금빵","딸기","머랭","머랭롤","초코","생크림","온양","포장"],
    category: "베이커리 카페",
    area: "아산",
    address: "충남 아산시 문화로 257",
    lat: 36.790002,
    lng: 127.0144589,
    menu: ["딸기 초코 생크림 케이크 9,300원", "딸기 생크림 케이크 9,300원", "딸기 머랭롤 9,800원"],
    note: "매장이 밝고 깔끔해요. 인기 빵은 일찍 나가요",
    reel: "https://www.instagram.com/reel/DhHbepDy5Ka/",
    youtube: ""
  },
  {
    id: "summercherry",
    name: "썸머체리 케이크 카페",
    sticker: "st-summer.png",
    keywords: ["썸머체리","summercherry","썸머","썸머잡화점","잡화점","팔찌","키링","체리","케이크","카페","디저트","딸기","생크림","딸기생크림","파블로바","머랭","머랭롤","레몬","레몬차","소품샵","소품","남산로"],
    category: "케이크 카페",
    area: "아산",
    address: "충남 아산시 남산로 9 1층",
    lat: 36.7825143,
    lng: 126.9951834,
    menu: ["딸기생크림 케이크 8,000원", "파블로바 머랭롤 9,500원", "레몬차 (아이스) 4,300원"],
    note: "디저트도 맛있고 분위기도 좋아요. 안쪽 summer 잡화점에 팔찌·키링 같은 예쁜 잡화가 많아서 구경하는 재미도 있어요",
    reel: "https://www.instagram.com/reel/DhUoEqRScDW/",
    youtube: ""
  }
];

// ───────── 사이트 설정 ─────────
// links: 링크를 넣으면 화면 왼쪽 아래에 버튼이 자동으로 생겨 (비워두면 숨김)
// banners: 위에 돌아가는 '먹물이 일상' 배너. img = 그림 파일, text = 배너 문구, link = 누르면 갈 주소(없으면 "")
const SITE = {
  // 맛집 제보가 메일로 오게 하는 Web3Forms 키 (web3forms.com에서 받은 키를 따옴표 안에)
  web3formsKey: "06bdefcc-ea1d-4c93-9def-56b739ad8ef4",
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
    { img: "daily10.jpg", text: "비 오는 날 버스 기다리기", link: "" },
    { img: "daily11.jpg", text: "팝콘 없인 영화 못 봐", link: "" },
    { img: "daily12.jpg", text: "장보기는 카트 타고", link: "" },
    { img: "daily13.jpg", text: "노래방 고음 도전", link: "" },
    { img: "daily14.jpg", text: "벚꽃 아래 김밥 소풍", link: "" },
    { img: "daily15.jpg", text: "강변 따라 자전거", link: "" },
    { img: "daily16.jpg", text: "도서관에서 조용히 독서", link: "" }
  ]
};
