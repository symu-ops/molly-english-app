// 중급(Intermediate) 수준 영어 회화 학습 데이터
// 14일 분량, 하루 8개 표현씩 구성됩니다.
const LESSONS = [
  {
    day: 1,
    topic: "약속 잡기 (Making Plans)",
    items: [
      { en: "Are you free this weekend?", ko: "이번 주말에 시간 있어?" },
      { en: "Let's meet up sometime next week.", ko: "다음 주 중에 한번 만나자." },
      { en: "Can we reschedule our meeting?", ko: "우리 미팅 일정을 다시 잡을 수 있을까요?" },
      { en: "I have other plans that day.", ko: "그날은 다른 약속이 있어요." },
      { en: "What time works best for you?", ko: "몇 시가 제일 편해요?" },
      { en: "I'll get back to you by tomorrow.", ko: "내일까지 다시 연락드릴게요." },
      { en: "Let's keep in touch.", ko: "계속 연락하고 지내자." },
      { en: "Something came up, so I need to cancel.", ko: "일이 생겨서 취소해야 할 것 같아요." }
    ]
  },
  {
    day: 2,
    topic: "의견 말하기 (Giving Opinions)",
    items: [
      { en: "In my opinion, that's not a good idea.", ko: "제 생각엔 그건 좋은 생각이 아니에요." },
      { en: "I totally agree with you on that.", ko: "그 점에 대해서는 완전히 동의해요." },
      { en: "I see your point, but I disagree.", ko: "무슨 말인지 알겠지만, 저는 동의하지 않아요." },
      { en: "Personally, I'd rather stay home.", ko: "개인적으로는 집에 있는 게 더 좋아요." },
      { en: "It depends on the situation.", ko: "그건 상황에 따라 달라요." },
      { en: "That makes sense to me.", ko: "그건 이해가 돼요(일리가 있어요)." },
      { en: "I'm not so sure about that.", ko: "그건 잘 모르겠어요." },
      { en: "From my perspective, it's worth trying.", ko: "제 관점에서는 시도해볼 가치가 있어요." }
    ]
  },
  {
    day: 3,
    topic: "스몰토크 (Small Talk)",
    items: [
      { en: "How's it going these days?", ko: "요즘 어떻게 지내요?" },
      { en: "Long time no see!", ko: "오랜만이에요!" },
      { en: "What have you been up to?", ko: "요즘 뭐 하고 지냈어요?" },
      { en: "This weather is amazing, isn't it?", ko: "날씨 정말 좋죠?" },
      { en: "I can't believe how fast time flies.", ko: "시간이 얼마나 빨리 가는지 믿기지 않아요." },
      { en: "So, how was your weekend?", ko: "그래서, 주말은 어땠어요?" },
      { en: "Same old, same old.", ko: "늘 똑같지 뭐." },
      { en: "It was nice catching up with you.", ko: "그동안 못한 이야기 나눠서 좋았어요." }
    ]
  },
  {
    day: 4,
    topic: "여행 (Travel)",
    items: [
      { en: "Where is the nearest subway station?", ko: "가장 가까운 지하철역이 어디예요?" },
      { en: "I'd like to check in, please.", ko: "체크인하고 싶은데요." },
      { en: "Is breakfast included in the price?", ko: "가격에 조식이 포함되어 있나요?" },
      { en: "How long does it take to get there?", ko: "거기까지 가는 데 얼마나 걸려요?" },
      { en: "Could you recommend a good restaurant nearby?", ko: "근처에 괜찮은 식당 추천해 주실 수 있어요?" },
      { en: "My flight got delayed.", ko: "제 비행기가 연착됐어요." },
      { en: "I think I'm lost.", ko: "길을 잃은 것 같아요." },
      { en: "Do you have any rooms available tonight?", ko: "오늘 밤 이용 가능한 방이 있나요?" }
    ]
  },
  {
    day: 5,
    topic: "음식 주문 (Ordering Food)",
    items: [
      { en: "Could I see the menu, please?", ko: "메뉴 좀 볼 수 있을까요?" },
      { en: "I'll have the same as him.", ko: "저도 저 사람과 같은 걸로 할게요." },
      { en: "Can I get this to go?", ko: "이거 포장해 갈 수 있을까요?" },
      { en: "Is this dish spicy?", ko: "이 음식 매운가요?" },
      { en: "Could we get the check, please?", ko: "계산서 좀 주시겠어요?" },
      { en: "I'm allergic to peanuts.", ko: "저는 땅콩 알레르기가 있어요." },
      { en: "Everything was delicious.", ko: "모든 게 다 맛있었어요." },
      { en: "Let's split the bill.", ko: "각자 계산하자(더치페이하자)." }
    ]
  },
  {
    day: 6,
    topic: "직장 이야기 (Talking about Work)",
    items: [
      { en: "I'm swamped with work these days.", ko: "요즘 일이 너무 많아요." },
      { en: "Could you send me that file by email?", ko: "그 파일 이메일로 보내주시겠어요?" },
      { en: "Let's touch base again tomorrow.", ko: "내일 다시 이야기 나눠요." },
      { en: "I'm working on a tight deadline.", ko: "마감 기한이 촉박해서 작업 중이에요." },
      { en: "Can we push the deadline back a bit?", ko: "마감일을 조금 미룰 수 있을까요?" },
      { en: "I really need a break.", ko: "정말 좀 쉬어야 할 것 같아요." },
      { en: "Let's brainstorm some ideas.", ko: "아이디어를 좀 브레인스토밍 해보자." },
      { en: "I got promoted last month.", ko: "저 지난달에 승진했어요." }
    ]
  },
  {
    day: 7,
    topic: "불만 표현 (Making Complaints)",
    items: [
      { en: "This isn't what I ordered.", ko: "이건 제가 주문한 게 아니에요." },
      { en: "I'd like to request a refund.", ko: "환불을 요청하고 싶어요." },
      { en: "This has been really inconvenient.", ko: "이거 정말 불편했어요." },
      { en: "Can I speak to the manager?", ko: "매니저와 이야기할 수 있을까요?" },
      { en: "It's not working properly.", ko: "이게 제대로 작동하지 않아요." },
      { en: "I've been waiting for over an hour.", ko: "한 시간 넘게 기다리고 있어요." },
      { en: "This is the second time this happened.", ko: "이런 일이 벌써 두 번째예요." },
      { en: "I hope this doesn't happen again.", ko: "다시는 이런 일이 없었으면 좋겠어요." }
    ]
  },
  {
    day: 8,
    topic: "도움 요청 (Asking for Help)",
    items: [
      { en: "Could you give me a hand with this?", ko: "이거 좀 도와주실 수 있어요?" },
      { en: "I'm not sure how this works.", ko: "이게 어떻게 작동하는지 잘 모르겠어요." },
      { en: "Would you mind explaining that again?", ko: "그거 다시 설명해 주실 수 있어요?" },
      { en: "I could really use some advice.", ko: "조언이 좀 필요해요." },
      { en: "Do you know how to fix this?", ko: "이거 고치는 방법 아세요?" },
      { en: "Sorry to bother you, but I need help.", ko: "귀찮게 해서 죄송하지만, 도움이 필요해요." },
      { en: "I'm stuck on this problem.", ko: "이 문제에서 막혔어요." },
      { en: "Thanks for helping me out.", ko: "도와줘서 고마워요." }
    ]
  },
  {
    day: 9,
    topic: "감정 표현 (Describing Feelings)",
    items: [
      { en: "I'm a bit overwhelmed right now.", ko: "지금 좀 벅차요(정신이 없어요)." },
      { en: "That really made my day.", ko: "그게 정말 제 하루를 기분 좋게 만들어줬어요." },
      { en: "I'm so relieved to hear that.", ko: "그 말을 들으니 정말 안심이 돼요." },
      { en: "I feel a little nervous about it.", ko: "그것에 대해 좀 긴장돼요." },
      { en: "I'm really proud of you.", ko: "네가 정말 자랑스러워." },
      { en: "That's so frustrating.", ko: "그거 정말 답답하네요." },
      { en: "I'm looking forward to it.", ko: "정말 기대돼요." },
      { en: "I feel like I need a change.", ko: "변화가 필요한 것 같아요." }
    ]
  },
  {
    day: 10,
    topic: "동의와 반대 (Agreeing & Disagreeing)",
    items: [
      { en: "That's exactly what I was thinking.", ko: "제가 딱 그렇게 생각하고 있었어요." },
      { en: "I couldn't agree more.", ko: "전적으로 동의해요." },
      { en: "I see it differently.", ko: "저는 다르게 생각해요." },
      { en: "That's a fair point.", ko: "그거 타당한 지적이네요." },
      { en: "I'm on the fence about this.", ko: "이 문제에 대해서는 아직 결정을 못 했어요." },
      { en: "Let's agree to disagree.", ko: "서로 의견 차이를 인정하자." },
      { en: "You have a point there.", ko: "그 말도 일리가 있네요." },
      { en: "I'm afraid I have to disagree.", ko: "죄송하지만 동의하기 어려울 것 같아요." }
    ]
  },
  {
    day: 11,
    topic: "쇼핑 (Shopping)",
    items: [
      { en: "I'm just browsing, thanks.", ko: "그냥 구경하는 거예요, 감사합니다." },
      { en: "Do you have this in a different size?", ko: "이거 다른 사이즈로도 있나요?" },
      { en: "Can I try this on?", ko: "이거 입어봐도 될까요?" },
      { en: "Is this on sale?", ko: "이거 세일 중인가요?" },
      { en: "Do you accept credit cards?", ko: "신용카드 받으시나요?" },
      { en: "I'd like to return this item.", ko: "이 상품을 반품하고 싶어요." },
      { en: "It doesn't fit me well.", ko: "저한테 잘 안 맞아요." },
      { en: "I'll take it.", ko: "이걸로 할게요." }
    ]
  },
  {
    day: 12,
    topic: "전화 통화 (Phone Calls)",
    items: [
      { en: "May I ask who's calling?", ko: "누구시라고 전해드릴까요?" },
      { en: "Can you hear me okay?", ko: "제 목소리 잘 들리세요?" },
      { en: "Hold on a second, please.", ko: "잠시만 기다려 주세요." },
      { en: "I'll call you back in a bit.", ko: "조금 있다가 다시 전화할게요." },
      { en: "Sorry, the line is breaking up.", ko: "죄송한데 전화가 자꾸 끊겨요." },
      { en: "Could you speak a little louder?", ko: "조금 더 크게 말씀해 주시겠어요?" },
      { en: "He's not available right now.", ko: "그분은 지금 통화가 어려워요." },
      { en: "Can I leave a message?", ko: "메시지를 남겨도 될까요?" }
    ]
  },
  {
    day: 13,
    topic: "조언하기 (Giving Advice)",
    items: [
      { en: "If I were you, I'd take the offer.", ko: "제가 당신이라면 그 제안을 받아들일 거예요." },
      { en: "You might want to think it over.", ko: "그것에 대해 다시 생각해 보는 게 좋을 것 같아요." },
      { en: "It wouldn't hurt to ask.", ko: "물어봐서 손해 볼 건 없어요." },
      { en: "You should give it a try.", ko: "한번 시도해 보는 게 좋겠어요." },
      { en: "I wouldn't worry about it too much.", ko: "너무 걱정하지 않아도 될 것 같아요." },
      { en: "Maybe it's time to move on.", ko: "이제 넘어갈 때가 된 것 같아요." },
      { en: "Take your time deciding.", ko: "천천히 결정하세요." },
      { en: "Trust your instincts.", ko: "당신의 직감을 믿으세요." }
    ]
  },
  {
    day: 14,
    topic: "날씨와 주말 (Weather & Weekend)",
    items: [
      { en: "It looks like it's about to rain.", ko: "곧 비가 올 것 같아요." },
      { en: "What are your plans for the weekend?", ko: "주말 계획이 어떻게 되세요?" },
      { en: "I'm just going to relax at home.", ko: "그냥 집에서 쉴 거예요." },
      { en: "It's freezing outside today.", ko: "오늘 밖이 정말 추워요." },
      { en: "Let's go for a walk while the weather's nice.", ko: "날씨 좋을 때 산책하러 가요." },
      { en: "I heard it's going to be sunny tomorrow.", ko: "내일은 맑을 거라고 들었어요." },
      { en: "I spent the whole weekend binge-watching shows.", ko: "주말 내내 드라마 몰아봤어요." },
      { en: "Monday is right around the corner.", ko: "월요일이 코앞이에요." }
    ]
  }
];
