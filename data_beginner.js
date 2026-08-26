const LESSONS_BEGINNER = [
  {
    day: 1,
    topic: "인사하기 (Greetings)",
    items: [
      { en: "Hello, how are you?", ko: "안녕하세요, 어떻게 지내세요?" },
      { en: "I'm fine, thank you.", ko: "저는 잘 지내요, 감사합니다." },
      { en: "Good morning!", ko: "좋은 아침이에요!" },
      { en: "Good night, sleep well.", ko: "좋은 밤 되세요, 잘 자요." },
      { en: "Nice to meet you.", ko: "만나서 반가워요." },
      { en: "See you later!", ko: "나중에 봐요!" },
      { en: "How's it going?", ko: "요즘 어때요?" },
      { en: "Goodbye, take care.", ko: "안녕히 가세요, 몸조심하세요." }
    ]
  },
  {
    day: 2,
    topic: "자기소개 (Self Introduction)",
    items: [
      { en: "My name is Molly.", ko: "제 이름은 몰리예요." },
      { en: "I'm from Korea.", ko: "저는 한국에서 왔어요." },
      { en: "I'm twenty years old.", ko: "저는 스무 살이에요." },
      { en: "What's your name?", ko: "이름이 뭐예요?" },
      { en: "Where are you from?", ko: "어디서 오셨어요?" },
      { en: "I live in Seoul.", ko: "저는 서울에 살아요." },
      { en: "I'm a student.", ko: "저는 학생이에요." },
      { en: "It's nice to meet you too.", ko: "저도 만나서 반가워요." }
    ]
  },
  {
    day: 3,
    topic: "숫자 말하기 (Numbers)",
    items: [
      { en: "One, two, three, four, five.", ko: "하나, 둘, 셋, 넷, 다섯." },
      { en: "How many apples do you have?", ko: "사과가 몇 개 있어요?" },
      { en: "I have ten dollars.", ko: "저는 10달러 있어요." },
      { en: "There are three people here.", ko: "여기 세 사람이 있어요." },
      { en: "My phone number is 010-1234-5678.", ko: "제 전화번호는 010-1234-5678이에요." },
      { en: "Can you count to twenty?", ko: "20까지 셀 수 있어요?" },
      { en: "I need two more minutes.", ko: "2분만 더 필요해요." },
      { en: "She has one brother.", ko: "그녀는 남동생이 한 명 있어요." }
    ]
  },
  {
    day: 4,
    topic: "시간 말하기 (Telling Time)",
    items: [
      { en: "What time is it?", ko: "지금 몇 시예요?" },
      { en: "It's three o'clock.", ko: "3시예요." },
      { en: "It's half past two.", ko: "2시 반이에요." },
      { en: "I wake up at seven.", ko: "저는 7시에 일어나요." },
      { en: "The meeting starts at nine.", ko: "회의는 9시에 시작해요." },
      { en: "What time do you go to bed?", ko: "몇 시에 자요?" },
      { en: "It's almost midnight.", ko: "거의 자정이에요." },
      { en: "See you at five o'clock.", ko: "5시에 봐요." }
    ]
  },
  {
    day: 5,
    topic: "요일과 날짜 (Days & Dates)",
    items: [
      { en: "What day is it today?", ko: "오늘 무슨 요일이에요?" },
      { en: "Today is Monday.", ko: "오늘은 월요일이에요." },
      { en: "My birthday is in May.", ko: "제 생일은 5월이에요." },
      { en: "What's the date today?", ko: "오늘 며칠이에요?" },
      { en: "It's August 25th.", ko: "8월 25일이에요." },
      { en: "I have a class on Friday.", ko: "저는 금요일에 수업이 있어요." },
      { en: "See you next week.", ko: "다음 주에 봐요." },
      { en: "Tomorrow is Saturday.", ko: "내일은 토요일이에요." }
    ]
  },
  {
    day: 6,
    topic: "가족 소개 (Family)",
    items: [
      { en: "This is my family.", ko: "이 사람들은 제 가족이에요." },
      { en: "I have two sisters.", ko: "저는 여동생이 두 명 있어요." },
      { en: "My father works at a bank.", ko: "저희 아버지는 은행에서 일하세요." },
      { en: "My mother is a teacher.", ko: "저희 어머니는 선생님이세요." },
      { en: "Do you have any siblings?", ko: "형제자매가 있어요?" },
      { en: "My grandparents live with us.", ko: "저희 조부모님은 저희와 함께 사세요." },
      { en: "I'm the youngest in my family.", ko: "저는 저희 가족 중 막내예요." },
      { en: "How many people are in your family?", ko: "가족이 몇 명이에요?" }
    ]
  },
  {
    day: 7,
    topic: "하루 일과 (Daily Routine)",
    items: [
      { en: "I get up at six thirty.", ko: "저는 6시 30분에 일어나요." },
      { en: "I brush my teeth every morning.", ko: "저는 매일 아침 이를 닦아요." },
      { en: "I have breakfast at seven.", ko: "저는 7시에 아침을 먹어요." },
      { en: "I go to work by bus.", ko: "저는 버스로 출근해요." },
      { en: "I come home at six.", ko: "저는 6시에 집에 와요." },
      { en: "I take a shower before bed.", ko: "저는 자기 전에 샤워를 해요." },
      { en: "What time do you have lunch?", ko: "몇 시에 점심 먹어요?" },
      { en: "I usually go to bed at eleven.", ko: "저는 보통 11시에 자요." }
    ]
  },
  {
    day: 8,
    topic: "좋아하는 것 (Likes)",
    items: [
      { en: "I like coffee.", ko: "저는 커피를 좋아해요." },
      { en: "I really like this song.", ko: "저는 이 노래가 정말 좋아요." },
      { en: "She likes reading books.", ko: "그녀는 책 읽는 것을 좋아해요." },
      { en: "What do you like to do?", ko: "뭐 하는 거 좋아해요?" },
      { en: "I love pizza.", ko: "저는 피자를 정말 좋아해요." },
      { en: "He likes playing soccer.", ko: "그는 축구하는 것을 좋아해요." },
      { en: "My favorite color is blue.", ko: "제가 가장 좋아하는 색은 파란색이에요." },
      { en: "I like sunny days.", ko: "저는 화창한 날을 좋아해요." }
    ]
  },
  {
    day: 9,
    topic: "싫어하는 것 (Dislikes)",
    items: [
      { en: "I don't like spicy food.", ko: "저는 매운 음식을 안 좋아해요." },
      { en: "She hates waiting in line.", ko: "그녀는 줄 서서 기다리는 걸 싫어해요." },
      { en: "I don't like rainy days.", ko: "저는 비 오는 날을 안 좋아해요." },
      { en: "He doesn't like coffee.", ko: "그는 커피를 안 좋아해요." },
      { en: "I really dislike loud noises.", ko: "저는 시끄러운 소리를 정말 싫어해요." },
      { en: "What don't you like?", ko: "뭘 안 좋아해요?" },
      { en: "I don't like getting up early.", ko: "저는 일찍 일어나는 걸 안 좋아해요." },
      { en: "She doesn't like cold weather.", ko: "그녀는 추운 날씨를 안 좋아해요." }
    ]
  },
  {
    day: 10,
    topic: "음식 이름 (Food Names)",
    items: [
      { en: "I want some rice.", ko: "저는 밥을 좀 먹고 싶어요." },
      { en: "Do you like noodles?", ko: "국수 좋아해요?" },
      { en: "This soup is delicious.", ko: "이 수프 맛있어요." },
      { en: "I'll have a sandwich.", ko: "저는 샌드위치 먹을게요." },
      { en: "Can I get some bread?", ko: "빵 좀 주시겠어요?" },
      { en: "I ate chicken for dinner.", ko: "저는 저녁으로 치킨을 먹었어요." },
      { en: "Let's order some fruit.", ko: "과일 좀 시키자." },
      { en: "This cake looks great.", ko: "이 케이크 맛있어 보여요." }
    ]
  },
  {
    day: 11,
    topic: "음료 주문 (Ordering Drinks)",
    items: [
      { en: "Can I have a coffee, please?", ko: "커피 한 잔 주시겠어요?" },
      { en: "I'd like a cup of tea.", ko: "차 한 잔 주세요." },
      { en: "What would you like to drink?", ko: "뭐 마시고 싶어요?" },
      { en: "I'll have an orange juice.", ko: "저는 오렌지 주스로 할게요." },
      { en: "Can I get some water?", ko: "물 좀 주시겠어요?" },
      { en: "One iced latte, please.", ko: "아이스 라떼 하나 주세요." },
      { en: "Do you have any soda?", ko: "탄산음료 있어요?" },
      { en: "That's all for now, thanks.", ko: "지금은 이거면 됐어요, 감사합니다." }
    ]
  },
  {
    day: 12,
    topic: "식당에서 (At the Restaurant)",
    items: [
      { en: "A table for two, please.", ko: "두 명 자리 부탁드려요." },
      { en: "Can I see the menu?", ko: "메뉴판 좀 볼 수 있을까요?" },
      { en: "I'll have the pasta.", ko: "저는 파스타로 할게요." },
      { en: "What do you recommend?", ko: "뭐 추천하세요?" },
      { en: "Can we get the bill, please?", ko: "계산서 좀 주시겠어요?" },
      { en: "Is this seat taken?", ko: "이 자리 사람 있어요?" },
      { en: "The food was very good.", ko: "음식이 정말 맛있었어요." },
      { en: "Can I get this to go?", ko: "이거 포장 되나요?" }
    ]
  },
  {
    day: 13,
    topic: "기본 쇼핑 (Basic Shopping)",
    items: [
      { en: "How much is this?", ko: "이거 얼마예요?" },
      { en: "I'm just looking, thanks.", ko: "그냥 구경하는 거예요, 감사합니다." },
      { en: "Do you have this in a different color?", ko: "이거 다른 색깔 있어요?" },
      { en: "I'll take this one.", ko: "이걸로 할게요." },
      { en: "Can I pay by card?", ko: "카드로 계산할 수 있어요?" },
      { en: "Where is the fitting room?", ko: "탈의실이 어디예요?" },
      { en: "Is there a discount?", ko: "할인 있어요?" },
      { en: "Can I get a receipt?", ko: "영수증 받을 수 있어요?" }
    ]
  },
  {
    day: 14,
    topic: "옷 사기 (Buying Clothes)",
    items: [
      { en: "I'm looking for a jacket.", ko: "저는 재킷을 찾고 있어요." },
      { en: "Can I try this on?", ko: "이거 입어봐도 돼요?" },
      { en: "Do you have a smaller size?", ko: "더 작은 사이즈 있어요?" },
      { en: "This shirt fits well.", ko: "이 셔츠 잘 맞아요." },
      { en: "These pants are too big.", ko: "이 바지는 너무 커요." },
      { en: "I like this dress.", ko: "저는 이 원피스가 마음에 들어요." },
      { en: "What size are you?", ko: "사이즈가 어떻게 되세요?" },
      { en: "I'll buy these shoes.", ko: "저는 이 신발을 살게요." }
    ]
  },
  {
    day: 15,
    topic: "색깔 말하기 (Colors)",
    items: [
      { en: "What color do you like?", ko: "무슨 색깔을 좋아해요?" },
      { en: "My bag is black.", ko: "제 가방은 검은색이에요." },
      { en: "The sky is blue today.", ko: "오늘 하늘이 파래요." },
      { en: "I want the red one.", ko: "저는 빨간색을 원해요." },
      { en: "Her dress is yellow.", ko: "그녀의 원피스는 노란색이에요." },
      { en: "This car is white.", ko: "이 차는 흰색이에요." },
      { en: "Do you have it in green?", ko: "초록색으로 있어요?" },
      { en: "I don't like pink.", ko: "저는 분홍색을 안 좋아해요." }
    ]
  },
  {
    day: 16,
    topic: "길 묻기 (Asking Directions)",
    items: [
      { en: "Excuse me, where is the station?", ko: "실례합니다, 역이 어디예요?" },
      { en: "How do I get to the museum?", ko: "박물관에 어떻게 가요?" },
      { en: "Go straight, then turn left.", ko: "직진한 다음 왼쪽으로 도세요." },
      { en: "Is it far from here?", ko: "여기서 멀어요?" },
      { en: "Turn right at the corner.", ko: "모퉁이에서 오른쪽으로 도세요." },
      { en: "It's next to the bank.", ko: "은행 옆에 있어요." },
      { en: "Can you show me on the map?", ko: "지도에 보여주실 수 있어요?" },
      { en: "Thank you for your help.", ko: "도와주셔서 감사해요." }
    ]
  },
  {
    day: 17,
    topic: "대중교통 (Public Transport)",
    items: [
      { en: "Where is the bus stop?", ko: "버스 정류장이 어디예요?" },
      { en: "Which bus goes downtown?", ko: "몇 번 버스가 시내로 가요?" },
      { en: "How much is a subway ticket?", ko: "지하철표가 얼마예요?" },
      { en: "I need to transfer here.", ko: "저는 여기서 환승해야 해요." },
      { en: "What time does the train leave?", ko: "기차가 몇 시에 출발해요?" },
      { en: "Is this seat free?", ko: "이 자리 비어 있어요?" },
      { en: "Please call a taxi for me.", ko: "택시 좀 불러 주세요." },
      { en: "Get off at the next stop.", ko: "다음 정류장에서 내리세요." }
    ]
  },
  {
    day: 18,
    topic: "날씨 말하기 (Weather)",
    items: [
      { en: "How's the weather today?", ko: "오늘 날씨 어때요?" },
      { en: "It's sunny today.", ko: "오늘은 화창해요." },
      { en: "It's raining outside.", ko: "밖에 비가 와요." },
      { en: "It's very cold today.", ko: "오늘 정말 추워요." },
      { en: "It's hot and humid.", ko: "덥고 습해요." },
      { en: "Is it going to snow?", ko: "눈이 올까요?" },
      { en: "Bring an umbrella, it might rain.", ko: "우산 챙기세요, 비 올 수도 있어요." },
      { en: "It's a beautiful day!", ko: "정말 좋은 날씨네요!" }
    ]
  },
  {
    day: 19,
    topic: "계절 (Seasons)",
    items: [
      { en: "What's your favorite season?", ko: "어느 계절을 가장 좋아해요?" },
      { en: "I like spring the most.", ko: "저는 봄을 가장 좋아해요." },
      { en: "Summer is very hot in Korea.", ko: "한국의 여름은 매우 더워요." },
      { en: "The leaves change color in fall.", ko: "가을에는 나뭇잎 색이 변해요." },
      { en: "It's cold and snowy in winter.", ko: "겨울에는 춥고 눈이 와요." },
      { en: "Flowers bloom in spring.", ko: "봄에는 꽃이 펴요." },
      { en: "I go swimming in summer.", ko: "저는 여름에 수영하러 가요." },
      { en: "Winter is coming soon.", ko: "곧 겨울이 와요." }
    ]
  },
  {
    day: 20,
    topic: "취미 말하기 (Hobbies)",
    items: [
      { en: "What's your hobby?", ko: "취미가 뭐예요?" },
      { en: "My hobby is drawing.", ko: "제 취미는 그림 그리기예요." },
      { en: "I enjoy playing the guitar.", ko: "저는 기타 치는 것을 즐겨요." },
      { en: "She likes taking photos.", ko: "그녀는 사진 찍는 것을 좋아해요." },
      { en: "I go hiking on weekends.", ko: "저는 주말에 등산을 가요." },
      { en: "Do you play any sports?", ko: "무슨 운동을 해요?" },
      { en: "I like watching movies at home.", ko: "저는 집에서 영화 보는 것을 좋아해요." },
      { en: "Reading is my favorite hobby.", ko: "독서가 제가 가장 좋아하는 취미예요." }
    ]
  },
  {
    day: 21,
    topic: "감정 표현 (Basic Feelings)",
    items: [
      { en: "I'm happy today.", ko: "저는 오늘 행복해요." },
      { en: "I feel a little tired.", ko: "저는 조금 피곤해요." },
      { en: "Are you okay?", ko: "괜찮아요?" },
      { en: "I'm so excited!", ko: "저는 정말 신나요!" },
      { en: "She looks sad.", ko: "그녀는 슬퍼 보여요." },
      { en: "I'm feeling nervous.", ko: "저는 긴장돼요." },
      { en: "Don't worry, it's fine.", ko: "걱정하지 마세요, 괜찮아요." },
      { en: "I'm really proud of you.", ko: "당신이 정말 자랑스러워요." }
    ]
  },
  {
    day: 22,
    topic: "학교 생활 (School Life)",
    items: [
      { en: "What time does class start?", ko: "수업이 몇 시에 시작해요?" },
      { en: "I have math class today.", ko: "저는 오늘 수학 수업이 있어요." },
      { en: "Can I ask a question?", ko: "질문해도 될까요?" },
      { en: "I did my homework.", ko: "저는 숙제를 했어요." },
      { en: "The test is next Monday.", ko: "시험은 다음 주 월요일이에요." },
      { en: "I study in the library.", ko: "저는 도서관에서 공부해요." },
      { en: "Who is your teacher?", ko: "선생님이 누구세요?" },
      { en: "School finishes at three.", ko: "학교는 3시에 끝나요." }
    ]
  },
  {
    day: 23,
    topic: "직업 말하기 (Jobs)",
    items: [
      { en: "What do you do?", ko: "무슨 일을 하세요?" },
      { en: "I'm a nurse.", ko: "저는 간호사예요." },
      { en: "He works as an engineer.", ko: "그는 엔지니어로 일해요." },
      { en: "Where do you work?", ko: "어디서 일하세요?" },
      { en: "I work at a hospital.", ko: "저는 병원에서 일해요." },
      { en: "She is a good doctor.", ko: "그녀는 좋은 의사예요." },
      { en: "I want to be a chef.", ko: "저는 요리사가 되고 싶어요." },
      { en: "My job is very interesting.", ko: "제 직업은 정말 흥미로워요." }
    ]
  },
  {
    day: 24,
    topic: "집 소개 (My House)",
    items: [
      { en: "This is my house.", ko: "여기가 저희 집이에요." },
      { en: "I have three rooms.", ko: "저희 집에는 방이 세 개 있어요." },
      { en: "My bedroom is upstairs.", ko: "제 침실은 위층에 있어요." },
      { en: "The kitchen is small.", ko: "부엌이 작아요." },
      { en: "We have a nice living room.", ko: "저희 집엔 멋진 거실이 있어요." },
      { en: "There's a garden behind the house.", ko: "집 뒤에 정원이 있어요." },
      { en: "I live on the fifth floor.", ko: "저는 5층에 살아요." },
      { en: "Welcome to my home!", ko: "저희 집에 오신 걸 환영해요!" }
    ]
  },
  {
    day: 25,
    topic: "물건 이름 (Common Objects)",
    items: [
      { en: "Where is my phone?", ko: "제 휴대폰이 어디 있어요?" },
      { en: "Can you pass me that pen?", ko: "그 펜 좀 건네주시겠어요?" },
      { en: "I need a new bag.", ko: "저는 새 가방이 필요해요." },
      { en: "This is my umbrella.", ko: "이건 제 우산이에요." },
      { en: "Do you have a chair?", ko: "의자 있어요?" },
      { en: "I forgot my keys.", ko: "저는 열쇠를 깜빡했어요." },
      { en: "There's a clock on the wall.", ko: "벽에 시계가 있어요." },
      { en: "My glasses are on the table.", ko: "제 안경은 탁자 위에 있어요." }
    ]
  },
  {
    day: 26,
    topic: "전화 기본 (Basic Phone Calls)",
    items: [
      { en: "Hello, this is Molly.", ko: "여보세요, 저는 몰리예요." },
      { en: "Can I speak to Tom, please?", ko: "톰과 통화할 수 있을까요?" },
      { en: "Sorry, he's not here right now.", ko: "죄송해요, 그는 지금 여기 없어요." },
      { en: "Can you call me back later?", ko: "나중에 다시 전화해 주시겠어요?" },
      { en: "I'll call you tomorrow.", ko: "제가 내일 전화할게요." },
      { en: "Sorry, wrong number.", ko: "죄송해요, 전화 잘못 걸었어요." },
      { en: "Please leave a message.", ko: "메시지를 남겨 주세요." },
      { en: "Thanks for calling.", ko: "전화 주셔서 감사해요." }
    ]
  },
  {
    day: 27,
    topic: "병원에서 (At the Doctor)",
    items: [
      { en: "I don't feel well.", ko: "저는 몸이 안 좋아요." },
      { en: "I have a headache.", ko: "저는 머리가 아파요." },
      { en: "I have a fever.", ko: "저는 열이 나요." },
      { en: "What's wrong with me?", ko: "저 어디가 안 좋은 거예요?" },
      { en: "You should get some rest.", ko: "좀 쉬셔야 해요." },
      { en: "I have a stomachache.", ko: "저는 배가 아파요." },
      { en: "How long have you felt sick?", ko: "언제부터 아프셨어요?" },
      { en: "Take this medicine twice a day.", ko: "이 약을 하루에 두 번 드세요." }
    ]
  },
  {
    day: 28,
    topic: "약국에서 (At the Pharmacy)",
    items: [
      { en: "Do you have anything for a cold?", ko: "감기약 있어요?" },
      { en: "I need some painkillers.", ko: "저는 진통제가 필요해요." },
      { en: "How often should I take this?", ko: "이거 얼마나 자주 먹어야 해요?" },
      { en: "Take one pill after meals.", ko: "식후에 한 알 드세요." },
      { en: "Do I need a prescription?", ko: "처방전이 필요해요?" },
      { en: "This cream is for skin rashes.", ko: "이 크림은 피부 발진용이에요." },
      { en: "Are there any side effects?", ko: "부작용이 있어요?" },
      { en: "Thank you, that's all I need.", ko: "감사합니다, 이게 다예요." }
    ]
  },
  {
    day: 29,
    topic: "은행에서 (At the Bank)",
    items: [
      { en: "I'd like to open an account.", ko: "계좌를 개설하고 싶어요." },
      { en: "Can I withdraw some money?", ko: "돈을 인출할 수 있을까요?" },
      { en: "I want to deposit some cash.", ko: "현금을 입금하고 싶어요." },
      { en: "Where can I find an ATM?", ko: "ATM기가 어디 있어요?" },
      { en: "What's my account balance?", ko: "제 계좌 잔액이 얼마예요?" },
      { en: "I lost my bank card.", ko: "저는 은행 카드를 잃어버렸어요." },
      { en: "Can you exchange this money?", ko: "이 돈을 환전해 주실 수 있어요?" },
      { en: "Please sign here.", ko: "여기에 서명해 주세요." }
    ]
  },
  {
    day: 30,
    topic: "우체국에서 (At the Post Office)",
    items: [
      { en: "I'd like to send this package.", ko: "이 소포를 보내고 싶어요." },
      { en: "How much does it cost to mail this?", ko: "이거 부치는 데 얼마예요?" },
      { en: "I need some stamps.", ko: "저는 우표가 필요해요." },
      { en: "How long will it take to arrive?", ko: "도착하는 데 얼마나 걸려요?" },
      { en: "Can I send this by airmail?", ko: "이거 항공 우편으로 보낼 수 있어요?" },
      { en: "I want to send this to Canada.", ko: "저는 이걸 캐나다로 보내고 싶어요." },
      { en: "Please fill out this form.", ko: "이 양식을 작성해 주세요." },
      { en: "Is it fragile?", ko: "깨지기 쉬운 물건인가요?" }
    ]
  },
  {
    day: 31,
    topic: "공항에서 (At the Airport)",
    items: [
      { en: "Where is the check-in counter?", ko: "체크인 카운터가 어디예요?" },
      { en: "Can I see your passport, please?", ko: "여권을 보여 주시겠어요?" },
      { en: "What gate does my flight leave from?", ko: "제 비행기가 몇 번 게이트에서 출발해요?" },
      { en: "Is my flight on time?", ko: "제 비행기가 정시에 출발해요?" },
      { en: "I'd like a window seat.", ko: "창가 자리로 주세요." },
      { en: "Where is the baggage claim?", ko: "수하물 찾는 곳이 어디예요?" },
      { en: "My flight is delayed.", ko: "제 비행기가 지연됐어요." },
      { en: "Have a safe flight!", ko: "안전한 비행 되세요!" }
    ]
  },
  {
    day: 32,
    topic: "호텔에서 (At the Hotel)",
    items: [
      { en: "I have a reservation.", ko: "저는 예약을 했어요." },
      { en: "What time is check-in?", ko: "체크인이 몇 시예요?" },
      { en: "Can I have a wake-up call?", ko: "모닝콜 부탁드려도 될까요?" },
      { en: "Is breakfast included?", ko: "조식이 포함되어 있어요?" },
      { en: "My room is very clean.", ko: "제 방은 정말 깨끗해요." },
      { en: "Can I get a late check-out?", ko: "늦은 체크아웃 가능할까요?" },
      { en: "Where is the elevator?", ko: "엘리베이터가 어디 있어요?" },
      { en: "I'd like to check out now.", ko: "지금 체크아웃하고 싶어요." }
    ]
  },
  {
    day: 33,
    topic: "약속 정하기 (Simple Plans)",
    items: [
      { en: "Are you free this weekend?", ko: "이번 주말에 시간 있어요?" },
      { en: "Let's meet at noon.", ko: "정오에 만나요." },
      { en: "What time works for you?", ko: "몇 시가 괜찮아요?" },
      { en: "Let's have lunch together.", ko: "같이 점심 먹어요." },
      { en: "Can we meet tomorrow instead?", ko: "내일 만나면 안 될까요?" },
      { en: "I'm busy on Thursday.", ko: "저는 목요일에 바빠요." },
      { en: "Let's meet in front of the station.", ko: "역 앞에서 만나요." },
      { en: "Sounds good, see you then!", ko: "좋아요, 그때 봐요!" }
    ]
  },
  {
    day: 34,
    topic: "초대하기 (Invitations)",
    items: [
      { en: "Would you like to come to my party?", ko: "제 파티에 오실래요?" },
      { en: "I'd love to invite you for dinner.", ko: "저녁 식사에 초대하고 싶어요." },
      { en: "Can you come to my house?", ko: "저희 집에 오실 수 있어요?" },
      { en: "Thanks for inviting me.", ko: "초대해 주셔서 감사해요." },
      { en: "I'd love to come!", ko: "꼭 가고 싶어요!" },
      { en: "Sorry, I can't make it.", ko: "죄송해요, 저는 못 갈 것 같아요." },
      { en: "What should I bring?", ko: "뭘 가져가면 될까요?" },
      { en: "Feel free to bring a friend.", ko: "편하게 친구랑 같이 오세요." }
    ]
  },
  {
    day: 35,
    topic: "생일 파티 (Birthday Party)",
    items: [
      { en: "Happy birthday!", ko: "생일 축하해요!" },
      { en: "How old are you turning?", ko: "몇 살 되는 거예요?" },
      { en: "I made a birthday cake.", ko: "저는 생일 케이크를 만들었어요." },
      { en: "Let's sing happy birthday.", ko: "생일 축하 노래 부르자." },
      { en: "This present is for you.", ko: "이 선물은 당신 거예요." },
      { en: "Make a wish!", ko: "소원을 빌어요!" },
      { en: "Thank you for coming to my party.", ko: "제 파티에 와 주셔서 감사해요." },
      { en: "I hope you like your gift.", ko: "선물이 마음에 들었으면 좋겠어요." }
    ]
  },
  {
    day: 36,
    topic: "사과하기 (Apologizing)",
    items: [
      { en: "I'm sorry.", ko: "죄송해요." },
      { en: "I'm sorry I'm late.", ko: "늦어서 죄송해요." },
      { en: "It was my fault.", ko: "제 잘못이었어요." },
      { en: "I didn't mean to hurt you.", ko: "상처 줄 생각은 아니었어요." },
      { en: "Please forgive me.", ko: "용서해 주세요." },
      { en: "I'm sorry for the mistake.", ko: "실수해서 죄송해요." },
      { en: "That's okay, don't worry.", ko: "괜찮아요, 걱정하지 마세요." },
      { en: "I won't do it again.", ko: "다시는 그러지 않을게요." }
    ]
  },
  {
    day: 37,
    topic: "감사 인사 (Saying Thanks)",
    items: [
      { en: "Thank you so much.", ko: "정말 감사해요." },
      { en: "I really appreciate your help.", ko: "도와주셔서 정말 감사해요." },
      { en: "Thanks for everything.", ko: "모든 것에 감사해요." },
      { en: "You're welcome.", ko: "천만에요." },
      { en: "I owe you one.", ko: "신세 졌네요." },
      { en: "That's very kind of you.", ko: "정말 친절하시네요." },
      { en: "Thank you for your time.", ko: "시간 내주셔서 감사해요." },
      { en: "No problem at all.", ko: "전혀 문제없어요." }
    ]
  },
  {
    day: 38,
    topic: "부탁하기 (Asking for Favors)",
    items: [
      { en: "Can you help me, please?", ko: "저 좀 도와주시겠어요?" },
      { en: "Could you do me a favor?", ko: "부탁 하나 들어주시겠어요?" },
      { en: "Can you open the window?", ko: "창문 좀 열어 주시겠어요?" },
      { en: "Could you pass the salt?", ko: "소금 좀 건네주시겠어요?" },
      { en: "Can you wait a moment?", ko: "잠깐 기다려 주시겠어요?" },
      { en: "Would you mind helping me?", ko: "저 좀 도와주실 수 있어요?" },
      { en: "Can I ask you something?", ko: "뭐 좀 여쭤봐도 될까요?" },
      { en: "Thanks for helping me out.", ko: "도와주셔서 감사해요." }
    ]
  },
  {
    day: 39,
    topic: "허락 구하기 (Asking Permission)",
    items: [
      { en: "Can I sit here?", ko: "여기 앉아도 될까요?" },
      { en: "May I use your phone?", ko: "전화 좀 써도 될까요?" },
      { en: "Is it okay if I open the door?", ko: "문 열어도 괜찮을까요?" },
      { en: "Can I take a picture here?", ko: "여기서 사진 찍어도 될까요?" },
      { en: "Do you mind if I ask a question?", ko: "질문해도 괜찮을까요?" },
      { en: "Can I leave early today?", ko: "오늘 일찍 나가도 될까요?" },
      { en: "Sure, go ahead.", ko: "네, 그러세요." },
      { en: "I'm afraid you can't do that.", ko: "죄송하지만 그건 안 돼요." }
    ]
  },
  {
    day: 40,
    topic: "사람 묘사하기 (Describing People)",
    items: [
      { en: "She is tall and friendly.", ko: "그녀는 키가 크고 친절해요." },
      { en: "He has short black hair.", ko: "그는 짧은 검은 머리예요." },
      { en: "My friend is very kind.", ko: "제 친구는 정말 친절해요." },
      { en: "She wears glasses.", ko: "그녀는 안경을 써요." },
      { en: "He is a bit shy.", ko: "그는 좀 수줍음이 많아요." },
      { en: "My sister is smart and funny.", ko: "제 언니는 똑똑하고 재미있어요." },
      { en: "What does he look like?", ko: "그는 어떻게 생겼어요?" },
      { en: "She has a nice smile.", ko: "그녀는 미소가 예뻐요." }
    ]
  },
  {
    day: 41,
    topic: "물건 묘사하기 (Describing Things)",
    items: [
      { en: "This bag is very light.", ko: "이 가방은 정말 가벼워요." },
      { en: "That box is really heavy.", ko: "그 상자는 정말 무거워요." },
      { en: "This phone is new.", ko: "이 휴대폰은 새 거예요." },
      { en: "My chair is old.", ko: "제 의자는 오래됐어요." },
      { en: "This blanket feels soft.", ko: "이 담요는 부드러워요." },
      { en: "The table is very hard.", ko: "그 탁자는 정말 단단해요." },
      { en: "This cup is small.", ko: "이 컵은 작아요." },
      { en: "That building is huge.", ko: "저 건물은 정말 커요." }
    ]
  },
  {
    day: 42,
    topic: "비교하기 (Comparing Things)",
    items: [
      { en: "This bag is bigger than that one.", ko: "이 가방이 저것보다 더 커요." },
      { en: "My phone is newer than yours.", ko: "제 휴대폰이 당신 것보다 새것이에요." },
      { en: "She is taller than me.", ko: "그녀는 저보다 키가 커요." },
      { en: "This is the best restaurant in town.", ko: "여기가 이 동네에서 가장 좋은 식당이에요." },
      { en: "He runs faster than his brother.", ko: "그는 그의 형보다 더 빨리 달려요." },
      { en: "This coffee is cheaper than that one.", ko: "이 커피가 저것보다 더 싸요." },
      { en: "Today is colder than yesterday.", ko: "오늘이 어제보다 더 추워요." },
      { en: "This is the biggest one.", ko: "이게 가장 큰 거예요." }
    ]
  },
  {
    day: 43,
    topic: "과거 이야기하기 (Talking about the Past)",
    items: [
      { en: "I went to the park yesterday.", ko: "저는 어제 공원에 갔어요." },
      { en: "She called me last night.", ko: "그녀는 어젯밤에 저에게 전화했어요." },
      { en: "We watched a movie last weekend.", ko: "우리는 지난 주말에 영화를 봤어요." },
      { en: "I visited my grandmother last month.", ko: "저는 지난달에 할머니를 뵈러 갔어요." },
      { en: "Did you have a good trip?", ko: "여행 좋았어요?" },
      { en: "I woke up early this morning.", ko: "저는 오늘 아침 일찍 일어났어요." },
      { en: "What did you do last night?", ko: "어젯밤에 뭐 했어요?" },
      { en: "I was very busy last week.", ko: "저는 지난주에 정말 바빴어요." }
    ]
  },
  {
    day: 44,
    topic: "미래 계획 (Future Plans)",
    items: [
      { en: "I'm going to travel next year.", ko: "저는 내년에 여행 갈 거예요." },
      { en: "What are you going to do tomorrow?", ko: "내일 뭐 할 거예요?" },
      { en: "I will call you later.", ko: "제가 나중에 전화할게요." },
      { en: "We're going to move next month.", ko: "저희는 다음 달에 이사할 거예요." },
      { en: "I plan to study English.", ko: "저는 영어를 공부할 계획이에요." },
      { en: "She's going to start a new job.", ko: "그녀는 새 직장을 시작할 거예요." },
      { en: "I'll be there soon.", ko: "저 곧 도착할 거예요." },
      { en: "What will you do this summer?", ko: "이번 여름에 뭐 할 거예요?" }
    ]
  },
  {
    day: 45,
    topic: "주말 계획 (Weekend Plans)",
    items: [
      { en: "What are your plans for the weekend?", ko: "주말 계획이 뭐예요?" },
      { en: "I'm going to relax at home.", ko: "저는 집에서 쉴 거예요." },
      { en: "We're going hiking on Saturday.", ko: "저희는 토요일에 등산 갈 거예요." },
      { en: "I don't have any plans yet.", ko: "저는 아직 계획이 없어요." },
      { en: "Let's do something fun this weekend.", ko: "이번 주말에 재미있는 거 하자." },
      { en: "I'm going to visit my parents.", ko: "저는 부모님을 뵈러 갈 거예요." },
      { en: "Do you want to go shopping with me?", ko: "저랑 쇼핑 갈래요?" },
      { en: "I'll probably just sleep in.", ko: "저는 아마 그냥 늦잠 잘 거예요." }
    ]
  },
  {
    day: 46,
    topic: "스포츠 (Sports)",
    items: [
      { en: "Do you like sports?", ko: "스포츠 좋아해요?" },
      { en: "I play soccer every weekend.", ko: "저는 주말마다 축구를 해요." },
      { en: "She's good at basketball.", ko: "그녀는 농구를 잘해요." },
      { en: "Let's watch the baseball game.", ko: "야구 경기 보자." },
      { en: "Who won the game?", ko: "누가 이겼어요?" },
      { en: "I go swimming twice a week.", ko: "저는 일주일에 두 번 수영해요." },
      { en: "My favorite sport is tennis.", ko: "제가 가장 좋아하는 스포츠는 테니스예요." },
      { en: "Do you want to play badminton?", ko: "배드민턴 칠래요?" }
    ]
  },
  {
    day: 47,
    topic: "운동하기 (Exercise)",
    items: [
      { en: "I exercise every morning.", ko: "저는 매일 아침 운동해요." },
      { en: "Let's go for a run.", ko: "우리 달리기 하러 가자." },
      { en: "I go to the gym after work.", ko: "저는 퇴근 후에 헬스장에 가요." },
      { en: "Do you do yoga?", ko: "요가 해요?" },
      { en: "I need to lose some weight.", ko: "저는 살을 좀 빼야 해요." },
      { en: "Stretching is good for your body.", ko: "스트레칭은 몸에 좋아요." },
      { en: "How often do you exercise?", ko: "얼마나 자주 운동해요?" },
      { en: "I feel great after exercising.", ko: "저는 운동한 후에 기분이 좋아요." }
    ]
  },
  {
    day: 48,
    topic: "동물 (Animals)",
    items: [
      { en: "I saw a cat in the garden.", ko: "저는 정원에서 고양이를 봤어요." },
      { en: "Dogs are very loyal animals.", ko: "개는 정말 충성스러운 동물이에요." },
      { en: "Do you like animals?", ko: "동물 좋아해요?" },
      { en: "There's a bird on the tree.", ko: "나무에 새가 있어요." },
      { en: "Elephants are very big.", ko: "코끼리는 정말 커요." },
      { en: "I'm scared of spiders.", ko: "저는 거미가 무서워요." },
      { en: "What's your favorite animal?", ko: "가장 좋아하는 동물이 뭐예요?" },
      { en: "Rabbits are so cute.", ko: "토끼는 정말 귀여워요." }
    ]
  },
  {
    day: 49,
    topic: "애완동물 (Pets)",
    items: [
      { en: "Do you have any pets?", ko: "애완동물 키워요?" },
      { en: "I have a dog named Coco.", ko: "저는 코코라는 이름의 강아지가 있어요." },
      { en: "My cat sleeps all day.", ko: "제 고양이는 하루 종일 자요." },
      { en: "I walk my dog every evening.", ko: "저는 매일 저녁 강아지를 산책시켜요." },
      { en: "What kind of pet do you want?", ko: "어떤 애완동물을 원해요?" },
      { en: "My dog is very friendly.", ko: "제 강아지는 정말 친근해요." },
      { en: "I need to feed my cat.", ko: "저는 고양이에게 밥을 줘야 해요." },
      { en: "Pets make me happy.", ko: "애완동물은 저를 행복하게 해요." }
    ]
  },
  {
    day: 50,
    topic: "영화 이야기 (Talking about Movies)",
    items: [
      { en: "Did you watch that new movie?", ko: "그 새 영화 봤어요?" },
      { en: "What's your favorite movie?", ko: "가장 좋아하는 영화가 뭐예요?" },
      { en: "This movie is really funny.", ko: "이 영화 정말 재미있어요." },
      { en: "Let's watch a movie tonight.", ko: "오늘 밤에 영화 보자." },
      { en: "Who is your favorite actor?", ko: "가장 좋아하는 배우가 누구예요?" },
      { en: "The movie starts at eight.", ko: "영화는 8시에 시작해요." },
      { en: "I love romantic movies.", ko: "저는 로맨스 영화를 정말 좋아해요." },
      { en: "That movie made me cry.", ko: "그 영화 보고 울었어요." }
    ]
  },
  {
    day: 51,
    topic: "음악 이야기 (Talking about Music)",
    items: [
      { en: "What kind of music do you like?", ko: "어떤 음악 좋아해요?" },
      { en: "I love listening to pop music.", ko: "저는 팝 음악 듣는 걸 좋아해요." },
      { en: "This song is so catchy.", ko: "이 노래 정말 중독성 있어요." },
      { en: "Can you play the piano?", ko: "피아노 칠 줄 알아요?" },
      { en: "Who is your favorite singer?", ko: "가장 좋아하는 가수가 누구예요?" },
      { en: "I go to concerts sometimes.", ko: "저는 가끔 콘서트에 가요." },
      { en: "This is my favorite album.", ko: "이게 제가 가장 좋아하는 앨범이에요." },
      { en: "Let's listen to some music.", ko: "우리 음악 듣자." }
    ]
  },
  {
    day: 52,
    topic: "TV 프로그램 (TV Shows)",
    items: [
      { en: "What are you watching?", ko: "뭐 보고 있어요?" },
      { en: "I love this TV show.", ko: "저는 이 TV 프로그램을 정말 좋아해요." },
      { en: "What time does it start?", ko: "몇 시에 시작해요?" },
      { en: "Have you seen the latest episode?", ko: "최신 에피소드 봤어요?" },
      { en: "I watch the news every morning.", ko: "저는 매일 아침 뉴스를 봐요." },
      { en: "This drama is so interesting.", ko: "이 드라마 정말 흥미로워요." },
      { en: "Let's binge-watch this weekend.", ko: "이번 주말에 몰아 보자." },
      { en: "I don't watch much TV.", ko: "저는 TV를 많이 안 봐요." }
    ]
  },
  {
    day: 53,
    topic: "숫자와 가격 (Prices)",
    items: [
      { en: "How much does this cost?", ko: "이거 얼마예요?" },
      { en: "That's too expensive.", ko: "그건 너무 비싸요." },
      { en: "This is very cheap.", ko: "이건 정말 싸요." },
      { en: "Can you lower the price?", ko: "가격 좀 깎아 주실 수 있어요?" },
      { en: "It costs twenty dollars.", ko: "20달러예요." },
      { en: "Is tax included?", ko: "세금 포함이에요?" },
      { en: "That's a good price.", ko: "좋은 가격이네요." },
      { en: "I don't have enough money.", ko: "저는 돈이 충분하지 않아요." }
    ]
  },
  {
    day: 54,
    topic: "사이즈 말하기 (Sizes)",
    items: [
      { en: "What size do you need?", ko: "어떤 사이즈 필요하세요?" },
      { en: "I wear a medium size.", ko: "저는 미디엄 사이즈를 입어요." },
      { en: "Do you have a larger size?", ko: "더 큰 사이즈 있어요?" },
      { en: "These shoes are too small.", ko: "이 신발은 너무 작아요." },
      { en: "This jacket is a bit tight.", ko: "이 재킷은 좀 꽉 껴요." },
      { en: "It fits perfectly.", ko: "딱 맞아요." },
      { en: "Can I try a bigger size?", ko: "더 큰 사이즈로 입어봐도 돼요?" },
      { en: "What's your shoe size?", ko: "신발 사이즈가 어떻게 되세요?" }
    ]
  },
  {
    day: 55,
    topic: "집안일 (Housework)",
    items: [
      { en: "I need to clean the house.", ko: "저는 집을 청소해야 해요." },
      { en: "Can you do the dishes?", ko: "설거지 좀 해 줄래요?" },
      { en: "I have to do the laundry.", ko: "저는 빨래를 해야 해요." },
      { en: "Please take out the trash.", ko: "쓰레기 좀 버려 주세요." },
      { en: "I vacuumed the living room.", ko: "저는 거실을 청소기로 청소했어요." },
      { en: "Can you make the bed?", ko: "침대 정리 좀 해 줄래요?" },
      { en: "I need to iron my shirt.", ko: "저는 셔츠를 다려야 해요." },
      { en: "Let's clean up together.", ko: "같이 청소하자." }
    ]
  },
  {
    day: 56,
    topic: "요리하기 (Cooking Basics)",
    items: [
      { en: "What are you cooking?", ko: "뭐 요리하고 있어요?" },
      { en: "I'm making dinner.", ko: "저는 저녁을 만들고 있어요." },
      { en: "Can you cut the vegetables?", ko: "채소 좀 썰어 줄래요?" },
      { en: "Add some salt and pepper.", ko: "소금과 후추를 좀 넣으세요." },
      { en: "This recipe is easy to follow.", ko: "이 레시피는 따라 하기 쉬워요." },
      { en: "The water is boiling.", ko: "물이 끓고 있어요." },
      { en: "I love cooking Korean food.", ko: "저는 한국 음식 요리하는 걸 좋아해요." },
      { en: "Dinner is ready!", ko: "저녁 다 됐어요!" }
    ]
  },
  {
    day: 57,
    topic: "이웃과 인사 (Neighbors)",
    items: [
      { en: "Hi, I'm your new neighbor.", ko: "안녕하세요, 저는 새로 이사 온 이웃이에요." },
      { en: "Nice to meet you, neighbor.", ko: "만나서 반가워요, 이웃님." },
      { en: "Do you live nearby?", ko: "근처에 사세요?" },
      { en: "I live right next door.", ko: "저는 바로 옆집에 살아요." },
      { en: "Sorry for the noise last night.", ko: "어젯밤 소음 죄송해요." },
      { en: "Let me know if you need anything.", ko: "필요한 게 있으면 알려 주세요." },
      { en: "Thanks for the delicious food.", ko: "맛있는 음식 감사해요." },
      { en: "Have a good day, neighbor!", ko: "좋은 하루 되세요, 이웃님!" }
    ]
  },
  {
    day: 58,
    topic: "공원에서 (At the Park)",
    items: [
      { en: "Let's take a walk in the park.", ko: "공원에서 산책하자." },
      { en: "The park is very beautiful today.", ko: "오늘 공원이 정말 아름다워요." },
      { en: "Kids are playing on the swings.", ko: "아이들이 그네를 타고 있어요." },
      { en: "Let's sit on this bench.", ko: "이 벤치에 앉자." },
      { en: "I love the fresh air here.", ko: "저는 여기 신선한 공기가 정말 좋아요." },
      { en: "Can we have a picnic here?", ko: "여기서 소풍해도 될까요?" },
      { en: "There's a nice lake in the park.", ko: "공원에 멋진 호수가 있어요." },
      { en: "Let's ride our bikes together.", ko: "같이 자전거 타자." }
    ]
  },
  {
    day: 59,
    topic: "시장에서 (At the Market)",
    items: [
      { en: "How fresh is this fish?", ko: "이 생선 얼마나 신선해요?" },
      { en: "Can I get a discount?", ko: "할인 받을 수 있을까요?" },
      { en: "These apples look great.", ko: "이 사과들 정말 좋아 보여요." },
      { en: "How much for a kilo?", ko: "1킬로에 얼마예요?" },
      { en: "I'll take two of these.", ko: "이거 두 개 주세요." },
      { en: "Do you sell vegetables here?", ko: "여기서 채소 파세요?" },
      { en: "This is fresh from the farm.", ko: "이건 농장에서 갓 온 거예요." },
      { en: "Thank you, have a nice day.", ko: "감사합니다, 좋은 하루 되세요." }
    ]
  },
  {
    day: 60,
    topic: "간단한 길안내 (Simple Directions)",
    items: [
      { en: "It's on the second floor.", ko: "2층에 있어요." },
      { en: "Go straight and turn left.", ko: "직진하다가 왼쪽으로 도세요." },
      { en: "It's just around the corner.", ko: "바로 모퉁이만 돌면 있어요." },
      { en: "Walk for five minutes.", ko: "5분 정도 걸으세요." },
      { en: "It's across from the park.", ko: "공원 맞은편에 있어요." },
      { en: "You can't miss it.", ko: "쉽게 찾을 수 있어요." },
      { en: "It's between the bank and the cafe.", ko: "은행과 카페 사이에 있어요." },
      { en: "Follow me, I'll show you.", ko: "저를 따라오세요, 보여드릴게요." }
    ]
  },
  {
    day: 61,
    topic: "분실물 (Lost Items)",
    items: [
      { en: "I lost my wallet.", ko: "저는 지갑을 잃어버렸어요." },
      { en: "Have you seen my umbrella?", ko: "제 우산 보셨어요?" },
      { en: "I can't find my keys.", ko: "저는 열쇠를 못 찾겠어요." },
      { en: "Where is the lost and found?", ko: "분실물 센터가 어디예요?" },
      { en: "I left my bag on the bus.", ko: "저는 버스에 가방을 두고 내렸어요." },
      { en: "Someone found my phone.", ko: "누군가 제 휴대폰을 찾아줬어요." },
      { en: "What does it look like?", ko: "그거 어떻게 생겼어요?" },
      { en: "Thank goodness, I found it!", ko: "다행이다, 찾았어요!" }
    ]
  },
  {
    day: 62,
    topic: "간단한 불만 (Simple Complaints)",
    items: [
      { en: "This isn't what I ordered.", ko: "이건 제가 주문한 게 아니에요." },
      { en: "This food is cold.", ko: "이 음식이 차가워요." },
      { en: "Can you fix this, please?", ko: "이거 고쳐 주시겠어요?" },
      { en: "This doesn't work.", ko: "이거 작동이 안 돼요." },
      { en: "I'd like a refund, please.", ko: "환불 받고 싶어요." },
      { en: "The room is too noisy.", ko: "방이 너무 시끄러워요." },
      { en: "Can I speak to the manager?", ko: "매니저와 이야기할 수 있을까요?" },
      { en: "I'm not happy with this service.", ko: "이 서비스가 마음에 안 들어요." }
    ]
  },
  {
    day: 63,
    topic: "교실 표현 (Classroom Phrases)",
    items: [
      { en: "Can you repeat that, please?", ko: "다시 한번 말씀해 주시겠어요?" },
      { en: "I don't understand.", ko: "저는 이해가 안 돼요." },
      { en: "How do you spell that?", ko: "그거 철자가 어떻게 돼요?" },
      { en: "Can you speak more slowly?", ko: "좀 더 천천히 말씀해 주시겠어요?" },
      { en: "What does this word mean?", ko: "이 단어가 무슨 뜻이에요?" },
      { en: "Please open your books.", ko: "책을 펴 주세요." },
      { en: "I have a question.", ko: "질문이 있어요." },
      { en: "Can I go to the restroom?", ko: "화장실에 가도 될까요?" }
    ]
  },
  {
    day: 64,
    topic: "안전 표현 (Safety Phrases)",
    items: [
      { en: "Please be careful.", ko: "조심하세요." },
      { en: "Watch out for cars.", ko: "차 조심하세요." },
      { en: "Call the police, please.", ko: "경찰을 불러 주세요." },
      { en: "Is everyone okay?", ko: "다들 괜찮아요?" },
      { en: "Please fasten your seatbelt.", ko: "안전벨트를 매 주세요." },
      { en: "There's a fire, get out now!", ko: "불이야, 지금 나가요!" },
      { en: "Please wash your hands.", ko: "손을 씻어 주세요." },
      { en: "Stay safe out there.", ko: "밖에서 조심하세요." }
    ]
  },
  {
    day: 65,
    topic: "명절 인사 (Holiday Greetings)",
    items: [
      { en: "Happy New Year!", ko: "새해 복 많이 받으세요!" },
      { en: "Merry Christmas!", ko: "메리 크리스마스!" },
      { en: "Happy holidays to you and your family.", ko: "당신과 가족에게 행복한 명절 되세요." },
      { en: "Have a great Chuseok.", ko: "즐거운 추석 보내세요." },
      { en: "Wishing you a wonderful holiday.", ko: "멋진 명절 보내시길 바라요." },
      { en: "Enjoy the long weekend!", ko: "긴 연휴 즐겁게 보내세요!" },
      { en: "I hope you have a great year.", ko: "좋은 한 해 보내시길 바라요." },
      { en: "Thank you, same to you!", ko: "감사해요, 당신도요!" }
    ]
  },
  {
    day: 66,
    topic: "나라와 언어 (Countries & Languages)",
    items: [
      { en: "Where are you from?", ko: "어느 나라에서 오셨어요?" },
      { en: "I'm from the United States.", ko: "저는 미국에서 왔어요." },
      { en: "What language do you speak?", ko: "무슨 언어를 하세요?" },
      { en: "I speak a little English.", ko: "저는 영어를 조금 해요." },
      { en: "Do you speak Korean?", ko: "한국어 하세요?" },
      { en: "I'm learning English now.", ko: "저는 지금 영어를 배우고 있어요." },
      { en: "Which country do you want to visit?", ko: "어느 나라에 가고 싶어요?" },
      { en: "Korean is my native language.", ko: "한국어는 제 모국어예요." }
    ]
  },
  {
    day: 67,
    topic: "몸 상태 말하기 (How I Feel Physically)",
    items: [
      { en: "I feel dizzy.", ko: "저는 어지러워요." },
      { en: "My back hurts.", ko: "저는 허리가 아파요." },
      { en: "I'm very tired today.", ko: "저는 오늘 정말 피곤해요." },
      { en: "I have a sore throat.", ko: "저는 목이 아파요." },
      { en: "I feel much better now.", ko: "저는 지금 훨씬 좋아졌어요." },
      { en: "I couldn't sleep well last night.", ko: "저는 어젯밤에 잠을 잘 못 잤어요." },
      { en: "My eyes feel tired.", ko: "저는 눈이 피곤해요." },
      { en: "I need to rest a bit.", ko: "저는 좀 쉬어야 해요." }
    ]
  },
  {
    day: 68,
    topic: "하루 마무리 (Ending the Day)",
    items: [
      { en: "I'm going to bed now.", ko: "저는 이제 자러 갈 거예요." },
      { en: "It was a long day.", ko: "정말 긴 하루였어요." },
      { en: "Let's turn off the lights.", ko: "불을 끄자." },
      { en: "I'm so sleepy.", ko: "저는 정말 졸려요." },
      { en: "Did you have a good day?", ko: "오늘 하루 좋았어요?" },
      { en: "I'm going to lock the door.", ko: "저는 문을 잠글 거예요." },
      { en: "Sweet dreams.", ko: "좋은 꿈 꿔요." },
      { en: "See you in the morning.", ko: "아침에 봐요." }
    ]
  },
  {
    day: 69,
    topic: "자기 소개 심화 (More About Me)",
    items: [
      { en: "I've been learning English for a year.", ko: "저는 1년 동안 영어를 배우고 있어요." },
      { en: "My hobbies are reading and cooking.", ko: "제 취미는 독서와 요리예요." },
      { en: "I'm interested in traveling.", ko: "저는 여행에 관심이 있어요." },
      { en: "I work as a designer.", ko: "저는 디자이너로 일해요." },
      { en: "I have a big family.", ko: "저는 대가족이에요." },
      { en: "My dream is to visit London.", ko: "제 꿈은 런던에 가는 거예요." },
      { en: "I'm a positive person.", ko: "저는 긍정적인 사람이에요." },
      { en: "Tell me more about yourself.", ko: "당신에 대해 더 말해 주세요." }
    ]
  },
  {
    day: 70,
    topic: "한 주 마무리 대화 (Weekly Review Chat)",
    items: [
      { en: "How was your week?", ko: "이번 주 어땠어요?" },
      { en: "This week was really busy.", ko: "이번 주는 정말 바빴어요." },
      { en: "I learned a lot this week.", ko: "저는 이번 주에 많이 배웠어요." },
      { en: "What was the best part of your week?", ko: "이번 주 가장 좋았던 부분이 뭐예요?" },
      { en: "I'm looking forward to the weekend.", ko: "저는 주말이 기다려져요." },
      { en: "Let's have a great week ahead.", ko: "다가오는 한 주도 잘 보내요." },
      { en: "Thanks for a wonderful week.", ko: "멋진 한 주 감사해요." },
      { en: "See you next week!", ko: "다음 주에 봐요!" }
    ]
  }
];
