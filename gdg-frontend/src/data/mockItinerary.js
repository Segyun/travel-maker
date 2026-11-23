const mockAsset = (name) => `${import.meta.env.BASE_URL}assets/${name}.png`;

// AI API 연결 전 사용하는 임시 일정입니다.
// 실제 목데이터를 받으면 이 객체만 같은 구조로 교체하면 됩니다.
export const mockItinerary = {
  destination: "일본",
  city: "도쿄",
  days: [1, 2, 3].map((id) => ({
    id,
    title: "도쿄 대표 명소 여행",
    images: [null, null, null],
    map: {
      markers: [
        { id: "sensoji", label: "센소지", x: 22, y: 15 },
        { id: "kappabashi", label: "갓파바시", x: 12, y: 52 },
        { id: "sumida", label: "스미다 공원", x: 79, y: 57 },
        { id: "azumabashi", label: "아즈마바시", x: 46, y: 86 },
      ],
      routes: [
        { id: "group-one", label: "나 · 동행자 1 경로", type: "solid", points: "22,15 20,35 12,52 13,72 46,86" },
        { id: "group-two", label: "동행자 2 경로", type: "dashed", points: "12,52 39,59 44,73 46,86 79,57" },
      ],
      meetingPoint: { x: 46, y: 86, label: "다시 만나는 장소" },
    },
    schedule: [
      {
        time: "10:00",
        endTime: "11:30",
        title: "센소지 방문",
        image: mockAsset("quiz-heritage"),
        companions: "나 · 동행자 1 · 동행자 2",
        description: "센소지는 도쿄 아사쿠사에 있는 도쿄에서 가장 오래된 사찰이에요. 가미나리몬과 나카미세 거리를 지나 본당까지 천천히 둘러봐요.",
      },
      {
        time: "12:00",
        endTime: "13:00",
        title: "아사쿠사 점심",
        image: mockAsset("quiz-local-food"),
        companions: "나 · 동행자 1 · 동행자 2",
        description: "아사쿠사의 골목에서 현지 음식을 맛보며 점심 시간을 보내요.",
      },
      {
        time: "14:00",
        endTime: "16:00",
        title: "각자 즐기는 오후",
        split: [
          { label: "나·동행자 1", title: "갓파바시", image: mockAsset("quiz-shopping"), description: "다양한 조리도구와 식기점을 둘러봐요." },
          { label: "동행자 2", title: "스미다 공원", image: mockAsset("quiz-nature"), description: "스미다강을 따라 산책하며 도쿄의 풍경을 감상해요." },
        ],
      },
      {
        time: "16:00",
        endTime: "17:00",
        title: "아즈마바시",
        image: mockAsset("quiz-landmark"),
        companions: "나 · 동행자 1 · 동행자 2",
        description: "스미다강과 도쿄 스카이트리가 보이는 다리에서 풍경을 감상해요.",
      },
      {
        time: "18:00",
        endTime: "19:00",
        title: "초키시마 몬자 타운",
        image: mockAsset("quiz-market-food"),
        companions: "나 · 동행자 1 · 동행자 2",
        description: "몬자야키 골목에서 함께 저녁 식사를 즐겨요.",
      },
    ],
  })),
};
