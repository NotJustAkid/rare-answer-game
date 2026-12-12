
const prompts = [
  {
    question: "한국 과자 이름을 말해 보세요",
    answers: [
      // Score 5
      { name: "새우깡", aliases: [], score: 5 },
      { name: "포카칩", aliases: [], score: 5 },
      { name: "빼빼로", aliases: [], score: 5 },
      { name: "홈런볼", aliases: [], score: 5 },
      { name: "초코파이", aliases: ["오리온 초코파이"], score: 5 },

      // Score 15
      { name: "꼬북칩", aliases: [], score: 15 },
      { name: "오징어집", aliases: [], score: 15 },
      { name: "맛동산", aliases: [], score: 15 },
      { name: "꿀꽈배기", aliases: [], score: 15 },
      { name: "고래밥", aliases: [], score: 15 },
      { name: "칸쵸", aliases: [], score: 15 },
      { name: "초코송이", aliases: [], score: 15 },
      { name: "빅파이", aliases: [], score: 15 },
      { name: "오예스", aliases: [], score: 15 },
      { name: "몽쉘", aliases: [], score: 15 },
      { name: "마가렛트", aliases: [], score: 15 },
      { name: "버터링", aliases: [], score: 15 },
      { name: "에이스", aliases: ["해태 에이스"], score: 15 },
      { name: "꼬깔콘", aliases: [], score: 15 },
      { name: "바나나킥", aliases: [], score: 15 },
      { name: "양파링", aliases: [], score: 15 },

      // Score 30
      { name: "자갈치", aliases: [], score: 30 },
      { name: "포스틱", aliases: [], score: 30 },
      { name: "감자깡", aliases: [], score: 30 },
      { name: "고구마깡", aliases: [], score: 30 },
      { name: "양파깡", aliases: [], score: 30 },
      { name: "닭다리", aliases: [], score: 30 },
      { name: "콘칩", aliases: [], score: 30 },
      { name: "썬칩", aliases: [], score: 30 },
      { name: "눈을감자", aliases: ["눈을 감자"], score: 30 },
      { name: "수미칩", aliases: [], score: 30 },
      { name: "예감", aliases: [], score: 30 },
      { name: "쫄병스낵", aliases: ["쫄병"], score: 30 },
      { name: "인디안밥", aliases: [], score: 30 },
      { name: "계란과자", aliases: [], score: 30 },
      { name: "사브레", aliases: [], score: 30 },
      { name: "엄마손파이", aliases: [], score: 30 },
      { name: "후렌치파이", aliases: [], score: 30 },
      { name: "참크래커", aliases: [], score: 30 },
      { name: "아이비", aliases: [], score: 30 },
      { name: "제크", aliases: [], score: 30 },
      { name: "쿠크다스", aliases: [], score: 30 },
      { name: "칙촉", aliases: [], score: 30 },
      { name: "촉촉한 초코칩", aliases: ["촉촉초코칩"], score: 30 },
      { name: "초코하임", aliases: [], score: 30 },
      { name: "화이트하임", aliases: [], score: 30 },
      { name: "찰떡쿠키", aliases: [], score: 30 },
      { name: "빈츠", aliases: [], score: 30 },
      { name: "다이제", aliases: [], score: 30 },
      { name: "오뜨", aliases: [], score: 30 },
      { name: "카스타드", aliases: [], score: 30 },

      // Score 60
      { name: "마이쮸", aliases: [], score: 60 },
      { name: "웨하스", aliases: [], score: 60 },
      { name: "뽀또", aliases: [], score: 60 },
      { name: "빠다코코낫", aliases: [], score: 60 },
      { name: "롤리폴리", aliases: [], score: 60 },
      { name: "구운감자", aliases: [], score: 60 },
      { name: "포테토칩", aliases: [], score: 60 },
      { name: "치토스", aliases: [], score: 60 },
      { name: "신당동 떡볶이", aliases: ["신당동떡볶이"], score: 60 },
      { name: "고구마형과자", aliases: [], score: 60 },
      { name: "누네띠네", aliases: [], score: 60 },
      { name: "건빵", aliases: [], score: 60 },
      { name: "참쌀선과", aliases: [], score: 60 },
      { name: "참쌀설병", aliases: [], score: 60 },
      { name: "쌀로별", aliases: [], score: 60 },
      { name: "오징어땅콩", aliases: [], score: 60 },
      { name: "맛있는 감자칩", aliases: [], score: 60 },
      { name: "고소미", aliases: [], score: 60 },
      { name: "계란과자", aliases: [], score: 60 },
      { name: "후레쉬베리", aliases: [], score: 60 },

      // Score 85
      { name: "논두렁", aliases: [], score: 85 },
      { name: "밭두렁", aliases: [], score: 85 },
      { name: "맛기차콘", aliases: [], score: 85 },
      { name: "차카니", aliases: [], score: 85 },
      { name: "브이콘", aliases: [], score: 85 },
      { name: "꾀돌이", aliases: [], score: 85 },
      { name: "아폴로", aliases: [], score: 85 },
      { name: "별뽀빠이", aliases: [], score: 85 },
      { name: "뻥이요", aliases: [], score: 85 },
      { name: "왕소라형과자", aliases: [], score: 85 },
      { name: "누룽지과자", aliases: [], score: 85 },

      // Score 100
      { name: "쫀드기", aliases: [], score: 100 },
      { name: "라면땅", aliases: [], score: 100 },
      { name: "오란다", aliases: [], score: 100 },
      { name: "산자", aliases: [], score: 100 },
      { name: "유과", aliases: [], score: 100 },
      { name: "다식", aliases: [], score: 100 },
      { name: "강정", aliases: [], score: 100 },
      { name: "고구마말랭이", aliases: [], score: 100 },
      { name: "고구마스틱", aliases: [], score: 100 }
    ]
  },

  {
    question: "라면 브랜드나 종류를 말해 보세요",
    answers: [
      // Score 5
      { name: "신라면", aliases: [], score: 5 },
      { name: "진라면", aliases: [], score: 5 },
      { name: "불닭볶음면", aliases: [], score: 5 },

      // Score 15
      { name: "짜파게티", aliases: [], score: 15 },
      { name: "너구리", aliases: [], score: 15 },
      { name: "안성탕면", aliases: [], score: 15 },
      { name: "삼양라면", aliases: [], score: 15 },
      { name: "육개장 사발면", aliases: ["육개장"], score: 15 },
      { name: "왕뚜껑", aliases: [], score: 15 },
      { name: "팔도비빔면", aliases: [], score: 15 },

      // Score 30
      { name: "참깨라면", aliases: [], score: 30 },
      { name: "튀김우동", aliases: [], score: 30 },
      { name: "새우탕", aliases: [], score: 30 },
      { name: "진짬뽕", aliases: [], score: 30 },
      { name: "열라면", aliases: [], score: 30 },
      { name: "오징어짬뽕", aliases: [], score: 30 },
      { name: "스낵면", aliases: [], score: 30 },
      { name: "감자면", aliases: [], score: 30 },
      { name: "짜왕", aliases: [], score: 30 },
      { name: "비빔면", aliases: [], score: 30 },

      // Score 60
      { name: "나가사끼짬뽕", aliases: [], score: 60 },
      { name: "틈새라면", aliases: [], score: 60 },
      { name: "꼬꼬면", aliases: [], score: 60 },
      { name: "무파마", aliases: [], score: 60 },
      { name: "맛있는라면", aliases: [], score: 60 },
      { name: "오동통면", aliases: [], score: 60 },
      { name: "사리곰탕면", aliases: [], score: 60 },
      { name: "수타면", aliases: [], score: 60 },
      { name: "생생우동", aliases: [], score: 60 },
      { name: "멸치칼국수", aliases: [], score: 60 },

      // Score 85
      { name: "도시락", aliases: [], score: 85 },
      { name: "간짬뽕", aliases: [], score: 85 },
      { name: "불낙볶음면", aliases: [], score: 85 },
      { name: "짜짜로니", aliases: [], score: 85 },
      { name: "사천짜파게티", aliases: [], score: 85 },
      { name: "마라탕면", aliases: [], score: 85 },
      { name: "김치사발면", aliases: [], score: 85 },

      // Score 100
      { name: "삼양라면 골드", aliases: [], score: 100 },
      { name: "쇠고기면", aliases: [], score: 100 },
      { name: "장칼국수", aliases: [], score: 100 },
      { name: "해물안성탕면", aliases: [], score: 100 },
      { name: "후루룩 칼국수", aliases: [], score: 100 }
    ]
  },

  {
    question: "바다에 사는 동물을 말해 보세요",
    answers: [
      // Score 5
      { name: "고래", aliases: [], score: 5 },
      { name: "상어", aliases: [], score: 5 },
      { name: "돌고래", aliases: [], score: 5 },

      // Score 15
      { name: "문어", aliases: [], score: 15 },
      { name: "오징어", aliases: [], score: 15 },
      { name: "해파리", aliases: [], score: 15 },
      { name: "게", aliases: [], score: 15 },
      { name: "새우", aliases: [], score: 15 },
      { name: "거북이", aliases: [], score: 15 },

      // Score 30
      { name: "불가사리", aliases: [], score: 30 },
      { name: "해마", aliases: [], score: 30 },
      { name: "물개", aliases: [], score: 30 },
      { name: "바다사자", aliases: [], score: 30 },
      { name: "바다표범", aliases: [], score: 30 },
      { name: "가오리", aliases: [], score: 30 },
      { name: "바닷가재", aliases: [], score: 30 },
      { name: "조개", aliases: [], score: 30 },
      { name: "소라", aliases: [], score: 30 },
      { name: "해파리", aliases: [], score: 30 },

      // Score 60
      { name: "쥐가오리", aliases: [], score: 60 },
      { name: "범고래", aliases: [], score: 60 },
      { name: "일각고래", aliases: [], score: 60 },
      { name: "벨루가", aliases: [], score: 60 },
      { name: "개복치", aliases: [], score: 60 },
      { name: "청새치", aliases: [], score: 60 },
      { name: "귀상어", aliases: [], score: 60 },
      { name: "톱상어", aliases: [], score: 60 },
      { name: "바다뱀", aliases: [], score: 60 },
      { name: "투구게", aliases: [], score: 60 },

      // Score 85
      { name: "갯민숭달팽이", aliases: [], score: 85 },
      { name: "앵무조개", aliases: [], score: 85 },
      { name: "산갈치", aliases: [], score: 85 },
      { name: "실러캔스", aliases: [], score: 85 },
      { name: "초롱아귀", aliases: [], score: 85 },
      { name: "매가오리", aliases: [], score: 85 },
      { name: "바다악어", aliases: [], score: 85 },

      // Score 100
      { name: "파란고리문어", aliases: [], score: 100 },
      { name: "블롭피쉬", aliases: [], score: 100 },
      { name: "덤보문어", aliases: [], score: 100 },
      { name: "잎해룡", aliases: [], score: 100 },
      { name: "바다돼지", aliases: [], score: 100 },
      { name: "대왕오징어", aliases: [], score: 100 }
    ]
  },

  {
    question: "치킨 메뉴 이름을 말해 보세요",
    answers: [
      // Score 5
      { name: "후라이드치킨", aliases: [], score: 5 },
      { name: "양념치킨", aliases: [], score: 5 },
      { name: "간장치킨", aliases: [], score: 5 },

      // Score 15
      { name: "뿌링클", aliases: [], score: 15 },
      { name: "마늘치킨", aliases: [], score: 15 },
      { name: "허니콤보", aliases: [], score: 15 },
      { name: "반반치킨", aliases: [], score: 15 },
      { name: "파닭", aliases: [], score: 15 },
      { name: "순살치킨", aliases: [], score: 15 },

      // Score 30
      { name: "고추바사삭", aliases: [], score: 30 },
      { name: "레드콤보", aliases: [], score: 30 },
      { name: "슈프림양념치킨", aliases: [], score: 30 },
      { name: "블랙알리오", aliases: [], score: 30 },
      { name: "황금올리브치킨", aliases: [], score: 30 },
      { name: "맛초킹", aliases: [], score: 30 },
      { name: "자메이카 통다리구이", aliases: [], score: 30 },
      { name: "닭강정", aliases: [], score: 30 },
      { name: "핫후라이드", aliases: [], score: 30 },
      { name: "볼케이노치킨", aliases: [], score: 30 },

      // Score 60
      { name: "땡초치킨", aliases: [], score: 60 },
      { name: "마라치킨", aliases: [], score: 60 },
      { name: "허니버터치킨", aliases: [], score: 60 },
      { name: "갈릭치킨", aliases: [], score: 60 },
      { name: "고추치킨", aliases: [], score: 60 },
      { name: "치즈시즈닝치킨", aliases: [], score: 60 },
      { name: "오븐바사삭", aliases: [], score: 60 },
      { name: "레드킹", aliases: [], score: 60 },
      { name: "소이갈릭치킨", aliases: [], score: 60 },
      { name: "청양마요치킨", aliases: [], score: 60 },

      // Score 85
      { name: "고추마요치킨", aliases: [], score: 85 },
      { name: "불닭치킨", aliases: [], score: 85 },
      { name: "옛날통닭", aliases: [], score: 85 },
      { name: "간장윙봉", aliases: [], score: 85 },
      { name: "치즈슈프림", aliases: [], score: 85 },

      // Score 100
      { name: "마늘간장윙", aliases: [], score: 100 },
      { name: "청양고추치킨", aliases: [], score: 100 },
      { name: "고추장숯불치킨", aliases: [], score: 100 }
    ]
  },

  {
    question: "편의점에서 파는 음료를 말해 보세요",
    answers: [
      // Score 5
      { name: "콜라", aliases: [], score: 5 },
      { name: "사이다", aliases: [], score: 5 },

      // Score 15
      { name: "포카리스웨트", aliases: [], score: 15 },
      { name: "바나나우유", aliases: [], score: 15 },
      { name: "초코우유", aliases: [], score: 15 },
      { name: "밀키스", aliases: [], score: 15 },
      { name: "비타500", aliases: [], score: 15 },
      { name: "환타", aliases: [], score: 15 },

      // Score 30
      { name: "데자와", aliases: [], score: 30 },
      { name: "갈아만든배", aliases: [], score: 30 },
      { name: "실론티", aliases: [], score: 30 },
      { name: "레쓰비", aliases: [], score: 30 },
      { name: "핫식스", aliases: [], score: 30 },
      { name: "몬스터에너지", aliases: [], score: 30 },
      { name: "파워에이드", aliases: [], score: 30 },
      { name: "게토레이", aliases: [], score: 30 },
      { name: "토레타", aliases: [], score: 30 },
      { name: "웰치스", aliases: [], score: 30 },
      { name: "닥터페퍼", aliases: [], score: 30 },
      { name: "미닛메이드", aliases: [], score: 30 },

      // Score 60
      { name: "코코팜", aliases: [], score: 60 },
      { name: "쌕쌕", aliases: [], score: 60 },
      { name: "아침햇살", aliases: [], score: 60 },
      { name: "맥콜", aliases: [], score: 60 },
      { name: "솔의눈", aliases: [], score: 60 },
      { name: "초록매실", aliases: [], score: 60 },
      { name: "헛개차", aliases: [], score: 60 },
      { name: "옥수수수염차", aliases: [], score: 60 },
      { name: "보리차", aliases: [], score: 60 },
      { name: "티오피", aliases: [], score: 60 },
      { name: "조지아커피", aliases: [], score: 60 },
      { name: "칸타타", aliases: [], score: 60 },

      // Score 85
      { name: "모구모구", aliases: [], score: 85 },
      { name: "쥬시쿨", aliases: [], score: 85 },
      { name: "쿨피스", aliases: [], score: 85 },
      { name: "탐스제로", aliases: [], score: 85 },
      { name: "나랑드사이다", aliases: [], score: 85 },
      { name: "비락식혜", aliases: [], score: 85 },
      { name: "대추차", aliases: [], score: 85 },
      { name: "홍삼음료", aliases: [], score: 85 },

      // Score 100
      { name: "립톤 아이스티", aliases: ["립톤"], score: 100 },
      { name: "갈배사이다", aliases: [], score: 100 },
      { name: "밀크티", aliases: [], score: 100 }
    ]
  },

  {
    question: "과일 이름을 말해 보세요",
    answers: [
      // Score 5
      { name: "사과", aliases: [], score: 5 },
      { name: "바나나", aliases: [], score: 5 },
      { name: "딸기", aliases: [], score: 5 },

      // Score 15
      { name: "수박", aliases: [], score: 15 },
      { name: "포도", aliases: [], score: 15 },
      { name: "오렌지", aliases: [], score: 15 },
      { name: "귤", aliases: [], score: 15 },
      { name: "복숭아", aliases: [], score: 15 },
      { name: "배", aliases: [], score: 15 },
      { name: "참외", aliases: [], score: 15 },

      // Score 30
      { name: "망고", aliases: [], score: 30 },
      { name: "두리안", aliases: [], score: 30 },
      { name: "키위", aliases: [], score: 30 },
      { name: "파인애플", aliases: [], score: 30 },
      { name: "자두", aliases: [], score: 30 },
      { name: "체리", aliases: [], score: 30 },
      { name: "레몬", aliases: [], score: 30 },
      { name: "자몽", aliases: [], score: 30 },
      { name: "블루베리", aliases: [], score: 30 },
      { name: "석류", aliases: [], score: 30 },
      { name: "감", aliases: [], score: 30 },

      // Score 60
      { name: "리치", aliases: [], score: 60 },
      { name: "패션프루트", aliases: [], score: 60 },
      { name: "용과", aliases: [], score: 60 },
      { name: "망고스틴", aliases: [], score: 60 },
      { name: "코코넛", aliases: [], score: 60 },
      { name: "무화과", aliases: [], score: 60 },
      { name: "살구", aliases: [], score: 60 },
      { name: "멜론", aliases: [], score: 60 },
      { name: "라임", aliases: [], score: 60 },
      { name: "크랜베리", aliases: [], score: 60 },

      // Score 85
      { name: "페이조아", aliases: [], score: 85 },
      { name: "살락", aliases: [], score: 85 },
      { name: "람부탄", aliases: [], score: 85 },
      { name: "구아바", aliases: [], score: 85 },
      { name: "스타프루트", aliases: ["카람볼라"], score: 85 },
      { name: "잭프루트", aliases: [], score: 85 },
      { name: "아세로라", aliases: [], score: 85 },
      { name: "용안", aliases: [], score: 85 },

      // Score 100
      { name: "체리모야", aliases: [], score: 100 },
      { name: "그라비올라", aliases: [], score: 100 },
      { name: "노니", aliases: [], score: 100 },
      { name: "유자", aliases: [], score: 100 },
      { name: "오디", aliases: [], score: 100 },
      { name: "으름", aliases: [], score: 100 }
    ]
  },

  {
    question: "악기 이름을 말해 보세요",
    answers: [
      // Score 5
      { name: "피아노", aliases: [], score: 5 },
      { name: "기타", aliases: [], score: 5 },
      { name: "드럼", aliases: [], score: 5 },

      // Score 15
      { name: "바이올린", aliases: [], score: 15 },
      { name: "플루트", aliases: [], score: 15 },
      { name: "색소폰", aliases: [], score: 15 },
      { name: "첼로", aliases: [], score: 15 },
      { name: "트럼펫", aliases: [], score: 15 },
      { name: "하모니카", aliases: [], score: 15 },

      // Score 30
      { name: "가야금", aliases: [], score: 30 },
      { name: "오카리나", aliases: [], score: 30 },
      { name: "카혼", aliases: [], score: 30 },
      { name: "클라리넷", aliases: [], score: 30 },
      { name: "트롬본", aliases: [], score: 30 },
      { name: "우쿨렐레", aliases: [], score: 30 },
      { name: "아코디언", aliases: [], score: 30 },
      { name: "비올라", aliases: [], score: 30 },
      { name: "콘트라베이스", aliases: [], score: 30 },
      { name: "장구", aliases: [], score: 30 },
      { name: "북", aliases: [], score: 30 },

      // Score 60
      { name: "해금", aliases: [], score: 60 },
      { name: "대금", aliases: [], score: 60 },
      { name: "단소", aliases: [], score: 60 },
      { name: "아쟁", aliases: [], score: 60 },
      { name: "꽹과리", aliases: [], score: 60 },
      { name: "징", aliases: [], score: 60 },
      { name: "피리", aliases: [], score: 60 },
      { name: "양금", aliases: [], score: 60 },
      { name: "바순", aliases: [], score: 60 },
      { name: "오보에", aliases: [], score: 60 },
      { name: "마림바", aliases: [], score: 60 },

      // Score 85
      { name: "디저리두", aliases: [], score: 85 },
      { name: "카주", aliases: [], score: 85 },
      { name: "반도네온", aliases: [], score: 85 },
      { name: "칼림바", aliases: [], score: 85 },
      { name: "허디거디", aliases: [], score: 85 },
      { name: "샤쿠하치", aliases: [], score: 85 },
      { name: "생황", aliases: [], score: 85 },
      { name: "태평소", aliases: [], score: 85 },

      // Score 100
      { name: "비파", aliases: [], score: 100 },
      { name: "훈", aliases: [], score: 100 },
      { name: "윌리츠", aliases: [], score: 100 },
      { name: "오르간", aliases: [], score: 100 },
      { name: "하프시코드", aliases: [], score: 100 },
      { name: "클라비코드", aliases: [], score: 100 }
    ]
  },

  {
    question: "보드게임이나 카드게임 이름을 말해 보세요",
    answers: [
      // Score 5
      { name: "할리갈리", aliases: [], score: 5 },
      { name: "루미큐브", aliases: [], score: 5 },

      // Score 15
      { name: "부루마불", aliases: [], score: 15 },
      { name: "모노폴리", aliases: [], score: 15 },
      { name: "젠가", aliases: [], score: 15 },
      { name: "우노", aliases: [], score: 15 },
      { name: "체스", aliases: [], score: 15 },
      { name: "장기", aliases: [], score: 15 },
      { name: "바둑", aliases: [], score: 15 },
      { name: "오목", aliases: [], score: 15 },

      // Score 30
      { name: "다빈치코드", aliases: [], score: 30 },
      { name: "스플렌더", aliases: [], score: 30 },
      { name: "뱅", aliases: [], score: 30 },
      { name: "아발론", aliases: [], score: 30 },
      { name: "원카드", aliases: [], score: 30 },
      { name: "포커", aliases: [], score: 30 },
      { name: "화투", aliases: [], score: 30 },
      { name: "고스톱", aliases: [], score: 30 },
      { name: "도블", aliases: [], score: 30 },
      { name: "클루", aliases: [], score: 30 },
      { name: "카탄", aliases: [], score: 30 },

      // Score 60
      { name: "윙스팬", aliases: [], score: 60 },
      { name: "루핑루이", aliases: [], score: 60 },
      { name: "텀블링몽키", aliases: [], score: 60 },
      { name: "쿠", aliases: [], score: 60 },
      { name: "스컬", aliases: [], score: 60 },
      { name: "티켓 투 라이드", aliases: [], score: 60 },
      { name: "팬데믹", aliases: [], score: 60 },
      { name: "카르카손", aliases: [], score: 60 },
      { name: "딕싯", aliases: [], score: 60 },
      { name: "코드네임", aliases: [], score: 60 },
      { name: "도미니언", aliases: [], score: 60 },

      // Score 85
      { name: "7원더스", aliases: [], score: 85 },
      { name: "테라포밍 마스", aliases: [], score: 85 },
      { name: "아줄", aliases: [], score: 85 },
      { name: "마작", aliases: [], score: 85 },
      { name: "패치워크", aliases: [], score: 85 },
      { name: "푸에르토 리코", aliases: [], score: 85 },
      { name: "더 마인드", aliases: [], score: 85 },
      { name: "러브레터", aliases: [], score: 85 },

      // Score 100
      { name: "글룸헤이븐", aliases: [], score: 100 },
      { name: "아컴호러", aliases: [], score: 100 },
      { name: "크루", aliases: [], score: 100 },
      { name: "뱅 다이스", aliases: [], score: 100 },
      { name: "스플렌더 듀얼", aliases: [], score: 100 }
    ]
  },

  {
    question: "스마트폰 앱 이름을 말해 보세요",
    answers: [
      // Score 5
      { name: "카카오톡", aliases: [], score: 5 },
      { name: "인스타그램", aliases: [], score: 5 },
      { name: "유튜브", aliases: [], score: 5 },

      // Score 15
      { name: "네이버", aliases: [], score: 15 },
      { name: "틱톡", aliases: [], score: 15 },
      { name: "쿠팡", aliases: [], score: 15 },
      { name: "당근", aliases: ["당근마켓"], score: 15 },
      { name: "토스", aliases: [], score: 15 },
      { name: "구글 지도", aliases: ["Google Maps"], score: 15 },
      { name: "넷플릭스", aliases: [], score: 15 },

      // Score 30
      { name: "에브리타임", aliases: [], score: 30 },
      { name: "왓챠", aliases: [], score: 30 },
      { name: "배달의민족", aliases: ["배민"], score: 30 },
      { name: "요기요", aliases: [], score: 30 },
      { name: "카카오맵", aliases: [], score: 30 },
      { name: "네이버지도", aliases: [], score: 30 },
      { name: "크롬", aliases: [], score: 30 },
      { name: "스포티파이", aliases: [], score: 30 },
      { name: "멜론", aliases: [], score: 30 },
      { name: "디스코드", aliases: [], score: 30 },
      { name: "줌", aliases: [], score: 30 },
      { name: "텔레그램", aliases: [], score: 30 },

      // Score 60
      { name: "티빙", aliases: [], score: 60 },
      { name: "웨이브", aliases: [], score: 60 },
      { name: "쿠팡플레이", aliases: [], score: 60 },
      { name: "라인", aliases: [], score: 60 },
      { name: "파파고", aliases: [], score: 60 },
      { name: "구글 번역", aliases: [], score: 60 },
      { name: "캔바", aliases: [], score: 60 },
      { name: "핀터레스트", aliases: [], score: 60 },
      { name: "스레드", aliases: [], score: 60 },
      { name: "레딧", aliases: [], score: 60 },
      { name: "블라인드", aliases: [], score: 60 },
      { name: "오늘의집", aliases: [], score: 60 },

      // Score 85
      { name: "무신사", aliases: [], score: 85 },
      { name: "올리브영", aliases: [], score: 85 },
      { name: "네이버웹툰", aliases: [], score: 85 },
      { name: "리디", aliases: [], score: 85 },
      { name: "밀리의서재", aliases: [], score: 85 },
      { name: "삼성헬스", aliases: [], score: 85 },
      { name: "캐시워크", aliases: [], score: 85 },
      { name: "코레일톡", aliases: [], score: 85 },
      { name: "카카오T", aliases: [], score: 85 },
      { name: "모바일티머니", aliases: [], score: 85 },

      // Score 100
      { name: "워크온", aliases: [], score: 100 },
      { name: "클래스팅", aliases: [], score: 100 },
      { name: "노션", aliases: [], score: 100 },
      { name: "트렐로", aliases: [], score: 100 },
      { name: "슬랙", aliases: [], score: 100 },
      { name: "구글 드라이브", aliases: [], score: 100 },
      { name: "네이버 MYBOX", aliases: [], score: 100 },
      { name: "어도비 포토샵", aliases: [], score: 100 }
    ]
  },

  {
    question: "찌개나 국 요리 이름을 말해 보세요",
    answers: [
      // Score 5
      { name: "김치찌개", aliases: [], score: 5 },
      { name: "된장찌개", aliases: [], score: 5 },
      { name: "미역국", aliases: [], score: 5 },

      // Score 15
      { name: "순두부찌개", aliases: [], score: 15 },
      { name: "부대찌개", aliases: [], score: 15 },
      { name: "육개장", aliases: [], score: 15 },
      { name: "감자탕", aliases: [], score: 15 },
      { name: "갈비탕", aliases: [], score: 15 },
      { name: "설렁탕", aliases: [], score: 15 },
      { name: "삼계탕", aliases: [], score: 15 },

      // Score 30
      { name: "된장국", aliases: [], score: 30 },
      { name: "청국장찌개", aliases: [], score: 30 },
      { name: "추어탕", aliases: [], score: 30 },
      { name: "곰탕", aliases: [], score: 30 },
      { name: "떡국", aliases: [], score: 30 },
      { name: "떡만둣국", aliases: [], score: 30 },
      { name: "만둣국", aliases: [], score: 30 },
      { name: "콩나물국", aliases: [], score: 30 },
      { name: "북엇국", aliases: [], score: 30 },
      { name: "소고기뭇국", aliases: [], score: 30 },
      { name: "순댓국", aliases: [], score: 30 },
      { name: "돼지국밥", aliases: [], score: 30 },

      // Score 60
      { name: "콩비지찌개", aliases: [], score: 60 },
      { name: "동태찌개", aliases: [], score: 60 },
      { name: "대구탕", aliases: [], score: 60 },
      { name: "알탕", aliases: [], score: 60 },
      { name: "꽃게탕", aliases: [], score: 60 },
      { name: "매운탕", aliases: [], score: 60 },
      { name: "아귀탕", aliases: [], score: 60 },
      { name: "우거지국", aliases: [], score: 60 },
      { name: "시래기국", aliases: [], score: 60 },
      { name: "어묵탕", aliases: [], score: 60 },
      { name: "계란국", aliases: [], score: 60 },
      { name: "만두전골", aliases: [], score: 60 },

      // Score 85
      { name: "버섯전골", aliases: [], score: 85 },
      { name: "곱창전골", aliases: [], score: 85 },
      { name: "닭개장", aliases: [], score: 85 },
      { name: "선지해장국", aliases: [], score: 85 },
      { name: "우거지해장국", aliases: [], score: 85 },
      { name: "재첩국", aliases: [], score: 85 },
      { name: "다슬기국", aliases: [], score: 85 },
      { name: "토란국", aliases: [], score: 85 },

      // Score 100
      { name: "굴국", aliases: [], score: 100 },
      { name: "냉이된장국", aliases: [], score: 100 },
      { name: "올갱이국", aliases: [], score: 100 },
      { name: "황태국", aliases: [], score: 100 },
      { name: "배추된장국", aliases: [], score: 100 }
    ]
  },

  {
    question: "스포츠 종목을 말해 보세요",
    answers: [
      // Score 5
      { name: "축구", aliases: [], score: 5 },
      { name: "야구", aliases: [], score: 5 },
      { name: "농구", aliases: [], score: 5 },

      // Score 15
      { name: "배구", aliases: [], score: 15 },
      { name: "수영", aliases: [], score: 15 },
      { name: "배드민턴", aliases: [], score: 15 },
      { name: "테니스", aliases: [], score: 15 },
      { name: "탁구", aliases: [], score: 15 },
      { name: "골프", aliases: [], score: 15 },
      { name: "태권도", aliases: [], score: 15 },
      { name: "복싱", aliases: [], score: 15 },

      // Score 30
      { name: "펜싱", aliases: [], score: 30 },
      { name: "양궁", aliases: [], score: 30 },
      { name: "컬링", aliases: [], score: 30 },
      { name: "유도", aliases: [], score: 30 },
      { name: "레슬링", aliases: [], score: 30 },
      { name: "체조", aliases: [], score: 30 },
      { name: "육상", aliases: [], score: 30 },
      { name: "마라톤", aliases: [], score: 30 },
      { name: "스키", aliases: [], score: 30 },
      { name: "스노보드", aliases: [], score: 30 },
      { name: "피겨스케이팅", aliases: [], score: 30 },

      // Score 60
      { name: "쇼트트랙", aliases: [], score: 60 },
      { name: "스피드스케이팅", aliases: [], score: 60 },
      { name: "아이스하키", aliases: [], score: 60 },
      { name: "럭비", aliases: [], score: 60 },
      { name: "핸드볼", aliases: [], score: 60 },
      { name: "크리켓", aliases: [], score: 60 },
      { name: "승마", aliases: [], score: 60 },
      { name: "카누", aliases: [], score: 60 },
      { name: "조정", aliases: [], score: 60 },
      { name: "요트", aliases: [], score: 60 },
      { name: "서핑", aliases: [], score: 60 },
      { name: "다이빙", aliases: [], score: 60 },

      // Score 85
      { name: "스쿼시", aliases: [], score: 85 },
      { name: "당구", aliases: [], score: 85 },
      { name: "다트", aliases: [], score: 85 },
      { name: "클라이밍", aliases: [], score: 85 },
      { name: "역도", aliases: [], score: 85 },
      { name: "근대5종", aliases: [], score: 85 },
      { name: "세팍타크로", aliases: [], score: 85 },
      { name: "라크로스", aliases: [], score: 85 },

      // Score 100
      { name: "바이애슬론", aliases: [], score: 100 },
      { name: "철인3종경기", aliases: [], score: 100 },
      { name: "페탕크", aliases: [], score: 100 },
      { name: "카바디", aliases: [], score: 100 },
      { name: "봅슬레이", aliases: [], score: 100 },
      { name: "루지", aliases: [], score: 100 }
    ]
  },

  {
    question: "아이스크림 맛이나 브랜드를 말해 보세요",
    answers: [
      // Score 5
      { name: "바닐라", aliases: [], score: 5 },
      { name: "초코", aliases: [], score: 5 },
      { name: "딸기", aliases: [], score: 5 },

      // Score 15
      { name: "민트초코", aliases: [], score: 15 },
      { name: "쿠앤크", aliases: [], score: 15 },
      { name: "메로나", aliases: [], score: 15 },
      { name: "월드콘", aliases: [], score: 15 },
      { name: "붕어싸만코", aliases: [], score: 15 },
      { name: "수박바", aliases: [], score: 15 },
      { name: "스크류바", aliases: [], score: 15 },
      { name: "죠스바", aliases: [], score: 15 },

      // Score 30
      { name: "찰옥수수", aliases: [], score: 30 },
      { name: "비비빅", aliases: [], score: 30 },
      { name: "탱크보이", aliases: [], score: 30 },
      { name: "빠삐코", aliases: [], score: 30 },
      { name: "폴라포", aliases: [], score: 30 },
      { name: "더위사냥", aliases: [], score: 30 },
      { name: "빵빠레", aliases: [], score: 30 },
      { name: "설레임", aliases: [], score: 30 },
      { name: "구구콘", aliases: [], score: 30 },
      { name: "누가바", aliases: [], score: 30 },
      { name: "돼지바", aliases: [], score: 30 },
      { name: "쌍쌍바", aliases: [], score: 30 },

      // Score 60
      { name: "바밤바", aliases: [], score: 60 },
      { name: "아맛나", aliases: [], score: 60 },
      { name: "옥동자", aliases: [], score: 60 },
      { name: "찰떡아이스", aliases: [], score: 60 },
      { name: "엑설런트", aliases: [], score: 60 },
      { name: "투게더", aliases: [], score: 60 },
      { name: "하겐다즈", aliases: [], score: 60 },
      { name: "나뚜루", aliases: [], score: 60 },
      { name: "레인보우샤베트", aliases: [], score: 60 },
      { name: "체리쥬빌레", aliases: [], score: 60 },
      { name: "엄마는외계인", aliases: [], score: 60 },
      { name: "슈팅스타", aliases: [], score: 60 },

      // Score 85
      { name: "아몬드봉봉", aliases: [], score: 85 },
      { name: "뉴욕치즈케이크", aliases: [], score: 85 },
      { name: "피스타치오", aliases: [], score: 85 },
      { name: "망고소르베", aliases: [], score: 85 },
      { name: "녹차맛", aliases: [], score: 85 },
      { name: "와일드바디", aliases: [], score: 85 },
      { name: "셀렉션", aliases: [], score: 85 },
      { name: "호두마루", aliases: [], score: 85 },
      { name: "체리마루", aliases: [], score: 85 },
      { name: "녹차마루", aliases: [], score: 85 },

      // Score 100
      { name: "빵또아", aliases: [], score: 100 },
      { name: "국화빵", aliases: [], score: 100 },
      { name: "캔디바", aliases: [], score: 100 },
      { name: "생귤탱귤", aliases: [], score: 100 },
      { name: "거북알", aliases: [], score: 100 },
      { name: "더블비얀코", aliases: [], score: 100 }
    ]
  },

  {
    question: "집에서 흔히 볼 수 있는 물건을 말해 보세요",
    answers: [
      // Score 5
      { name: "의자", aliases: [], score: 5 },
      { name: "책상", aliases: [], score: 5 },
      { name: "침대", aliases: [], score: 5 },

      // Score 15
      { name: "텔레비전", aliases: ["TV"], score: 15 },
      { name: "냉장고", aliases: [], score: 15 },
      { name: "전자레인지", aliases: [], score: 15 },
      { name: "선풍기", aliases: [], score: 15 },
      { name: "소파", aliases: [], score: 15 },
      { name: "옷장", aliases: [], score: 15 },
      { name: "거울", aliases: [], score: 15 },

      // Score 30
      { name: "가습기", aliases: [], score: 30 },
      { name: "체중계", aliases: [], score: 30 },
      { name: "서랍장", aliases: [], score: 30 },
      { name: "벽시계", aliases: [], score: 30 },
      { name: "에어컨", aliases: [], score: 30 },
      { name: "청소기", aliases: [], score: 30 },
      { name: "세탁기", aliases: [], score: 30 },
      { name: "건조기", aliases: [], score: 30 },
      { name: "밥솥", aliases: [], score: 30 },
      { name: "토스터기", aliases: [], score: 30 },
      { name: "믹서기", aliases: [], score: 30 },
      { name: "정수기", aliases: [], score: 30 },

      // Score 60
      { name: "공기청정기", aliases: [], score: 60 },
      { name: "다리미", aliases: [], score: 60 },
      { name: "헤어드라이어", aliases: [], score: 60 },
      { name: "고데기", aliases: [], score: 60 },
      { name: "전기포트", aliases: [], score: 60 },
      { name: "스탠드", aliases: [], score: 60 },
      { name: "옷걸이", aliases: [], score: 60 },
      { name: "빨래건조대", aliases: [], score: 60 },
      { name: "휴지통", aliases: [], score: 60 },
      { name: "빗자루", aliases: [], score: 60 },
      { name: "걸레", aliases: [], score: 60 },
      { name: "우산꽂이", aliases: [], score: 60 },
      { name: "도어락", aliases: [], score: 60 },
      { name: "공구함", aliases: [], score: 60 },

      // Score 85
      { name: "드라이버", aliases: [], score: 85 },
      { name: "손전등", aliases: [], score: 85 },
      { name: "액자", aliases: [], score: 85 },
      { name: "화분", aliases: [], score: 85 },
      { name: "가스레인지", aliases: [], score: 85 },
      { name: "인덕션", aliases: [], score: 85 },
      { name: "식기세척기", aliases: [], score: 85 },
      { name: "비데", aliases: [], score: 85 },
      { name: "안마의자", aliases: [], score: 85 },
      { name: "제습기", aliases: [], score: 85 },
      { name: "전기장판", aliases: [], score: 85 },
      { name: "온수매트", aliases: [], score: 85 },

      // Score 100
      { name: "재봉틀", aliases: [], score: 100 },
      { name: "벽난로", aliases: [], score: 100 },
      { name: "모기장", aliases: [], score: 100 },
      { name: "문풍지", aliases: [], score: 100 },
      { name: "실내화", aliases: [], score: 100 },
      { name: "벽걸이형 선풍기", aliases: [], score: 100 },
      { name: "수동식 전화기", aliases: [], score: 100 }
    ]
  },

  {
    question: "한국 영화 제목을 말해 보세요",
    answers: [
      // Score 5
      { name: "기생충", aliases: [], score: 5 },
      { name: "부산행", aliases: [], score: 5 },
      { name: "극한직업", aliases: [], score: 5 },

      // Score 15
      { name: "명량", aliases: [], score: 15 },
      { name: "베테랑", aliases: [], score: 15 },
      { name: "택시운전사", aliases: [], score: 15 },
      { name: "범죄도시", aliases: [], score: 15 },
      { name: "국제시장", aliases: [], score: 15 },
      { name: "살인의 추억", aliases: ["살인의추억"], score: 15 },
      { name: "올드보이", aliases: [], score: 15 },

      // Score 30
      { name: "리틀 포레스트", aliases: ["리틀포레스트"], score: 30 },
      { name: "아저씨", aliases: [], score: 30 },
      { name: "괴물", aliases: [], score: 30 },
      { name: "신과함께", aliases: [], score: 30 },
      { name: "7번방의 선물", aliases: ["7번방의선물"], score: 30 },
      { name: "변호인", aliases: [], score: 30 },
      { name: "태극기 휘날리며", aliases: ["태극기휘날리며"], score: 30 },
      { name: "왕의 남자", aliases: ["왕의남자"], score: 30 },
      { name: "광해", aliases: [], score: 30 },
      { name: "도둑들", aliases: [], score: 30 },
      { name: "암살", aliases: [], score: 30 },
      { name: "곡성", aliases: [], score: 30 },

      // Score 60
      { name: "아가씨", aliases: [], score: 60 },
      { name: "헤어질 결심", aliases: ["헤어질결심"], score: 60 },
      { name: "파묘", aliases: [], score: 60 },
      { name: "서울의 봄", aliases: ["서울의봄"], score: 60 },
      { name: "콘크리트 유토피아", aliases: ["콘크리트유토피아"], score: 60 },
      { name: "잠", aliases: [], score: 60 },
      { name: "한산", aliases: [], score: 60 },
      { name: "노량", aliases: [], score: 60 },
      { name: "밀정", aliases: [], score: 60 },
      { name: "신세계", aliases: [], score: 60 },
      { name: "내부자들", aliases: [], score: 60 },
      { name: "타짜", aliases: [], score: 60 },

      // Score 85
      { name: "추격자", aliases: [], score: 85 },
      { name: "친절한 금자씨", aliases: ["친절한금자씨"], score: 85 },
      { name: "박쥐", aliases: [], score: 85 },
      { name: "장화, 홍련", aliases: ["장화홍련"], score: 85 },
      { name: "엽기적인 그녀", aliases: ["엽기적인그녀"], score: 85 },
      { name: "건축학개론", aliases: [], score: 85 },
      { name: "써니", aliases: [], score: 85 },
      { name: "과속스캔들", aliases: [], score: 85 },
      { name: "완득이", aliases: [], score: 85 },
      { name: "말아톤", aliases: [], score: 85 },
      { name: "버닝", aliases: [], score: 85 },
      { name: "벌새", aliases: [], score: 85 },

      // Score 100
      { name: "시", aliases: [], score: 100 },
      { name: "소공녀", aliases: [], score: 100 },
      { name: "윤희에게", aliases: [], score: 100 },
      { name: "우리집", aliases: [], score: 100 },
      { name: "한공주", aliases: [], score: 100 },
      { name: "김씨 표류기", aliases: ["김씨표류기"], score: 100 },
      { name: "마더", aliases: [], score: 100 },
      { name: "살아있다", aliases: [], score: 100 },
      { name: "지구를 지켜라!", aliases: ["지구를지켜라"], score: 100 },
      { name: "박하사탕", aliases: [], score: 100 },
      { name: "오아시스", aliases: [], score: 100 },
      { name: "밀양", aliases: [], score: 100 },
      { name: "8월의 크리스마스", aliases: ["8월의크리스마스"], score: 100 }
    ]
  },

  {
    question: "학교 건물이나 시설 이름을 말해 보세요",
    answers: [
      // Score 5
      { name: "도서관", aliases: [], score: 5 },
      { name: "강의실", aliases: [], score: 5 },
      { name: "식당", aliases: [], score: 5 },

      // Score 15
      { name: "학생회관", aliases: [], score: 15 },
      { name: "체육관", aliases: [], score: 15 },
      { name: "기숙사", aliases: [], score: 15 },
      { name: "컴퓨터실", aliases: [], score: 15 },
      { name: "운동장", aliases: [], score: 15 },
      { name: "실험실", aliases: [], score: 15 },
      { name: "강당", aliases: [], score: 15 },

      // Score 30
      { name: "동아리방", aliases: [], score: 30 },
      { name: "세미나실", aliases: [], score: 30 },
      { name: "창업지원센터", aliases: [], score: 30 },
      { name: "교무실", aliases: [], score: 30 },
      { name: "행정실", aliases: [], score: 30 },
      { name: "과학실", aliases: [], score: 30 },
      { name: "음악실", aliases: [], score: 30 },
      { name: "미술실", aliases: [], score: 30 },
      { name: "보건실", aliases: [], score: 30 },
      { name: "상담실", aliases: [], score: 30 },
      { name: "방송실", aliases: [], score: 30 },

      // Score 60
      { name: "시청각실", aliases: [], score: 60 },
      { name: "학생상담센터", aliases: [], score: 60 },
      { name: "취업지원센터", aliases: [], score: 60 },
      { name: "국제교류센터", aliases: [], score: 60 },
      { name: "산학협력단", aliases: [], score: 60 },
      { name: "대학본부", aliases: [], score: 60 },
      { name: "대학원", aliases: [], score: 60 },
      { name: "교수연구실", aliases: [], score: 60 },
      { name: "휴게실", aliases: [], score: 60 },
      { name: "매점", aliases: [], score: 60 },
      { name: "카페", aliases: [], score: 60 },
      { name: "복사실", aliases: [], score: 60 },

      // Score 85
      { name: "우체국", aliases: [], score: 85 },
      { name: "은행", aliases: [], score: 85 },
      { name: "보안실", aliases: [], score: 85 },
      { name: "주차장", aliases: [], score: 85 },
      { name: "자전거보관소", aliases: [], score: 85 },
      { name: "기자재실", aliases: [], score: 85 },
      { name: "무용실", aliases: [], score: 85 },
      { name: "합주실", aliases: [], score: 85 },
      { name: "녹음실", aliases: [], score: 85 },
      { name: "서버실", aliases: [], score: 85 },
      { name: "메이커스페이스", aliases: [], score: 85 },

      // Score 100
      { name: "산학협력관", aliases: [], score: 100 },
      { name: "국제관", aliases: [], score: 100 },
      { name: "창의융합관", aliases: [], score: 100 },
      { name: "학생건강센터", aliases: [], score: 100 },
      { name: "기숙사 세탁실", aliases: [], score: 100 },
      { name: "옥상정원", aliases: [], score: 100 },
      { name: "천문대", aliases: [], score: 100 },
      { name: "온실", aliases: [], score: 100 }
    ]
  }
];

prompts.forEach(function (p, i) {
  p.id = i + 1;
});
