import { useEffect, useState } from "react";
import "./App.css";

import japanLight from "./assets/japan-light.png";
import japanDark from "./assets/japan-dark.png";
import logoPurple from "./assets/logo-purple.png";
import logoWhite from "./assets/logo-white.png";
import travelMakerTitle from "./assets/travel-maker-title.png";
import googleLogo from "./assets/google-logo.png";
import roundNextButton from "./assets/round-next-button.png";
import onboarding01 from "./assets/onboarding-01.png";
import onboarding02 from "./assets/onboarding-02.png";
import onboarding03 from "./assets/onboarding-03.png";
import loadingIcon from "./assets/loading-icon.png";
import detailIntroIcon from "./assets/detail-intro-icon.png";
import calendarConfirmIcon from "./assets/calendar-confirm-icon.png";
import companionIcon from "./assets/companion-icon.png";
import transportIcon from "./assets/transport-icon.png";
import mountainPhoto from "./assets/quiz-mountain.png";
import campingPhoto from "./assets/quiz-camping.png";
import beachPhoto from "./assets/quiz-beach.png";
import cityPhoto from "./assets/quiz-city.png";
import landmarkPhoto from "./assets/quiz-landmark.png";
import heritagePhoto from "./assets/quiz-heritage.png";
import naturePhoto from "./assets/quiz-nature.png";
import islandPhoto from "./assets/quiz-island.png";
import exhibitionPhoto from "./assets/quiz-exhibition.png";
import trekkingPhoto from "./assets/quiz-trekking.png";
import locationPhoto from "./assets/quiz-location.png";
import nightViewPhoto from "./assets/quiz-night-view.png";
import localFoodPhoto from "./assets/quiz-local-food.png";
import fineDiningPhoto from "./assets/quiz-fine-dining.png";
import cafePhoto from "./assets/quiz-cafe.png";
import marketFoodPhoto from "./assets/quiz-market-food.png";
import localPubPhoto from "./assets/quiz-local-pub.png";
import wineBarPhoto from "./assets/quiz-wine-bar.png";
import localRestaurantPhoto from "./assets/quiz-local-restaurant.png";
import nightMarketPhoto from "./assets/quiz-night-market.png";
import campgroundPhoto from "./assets/quiz-campground.png";
import hotelPhoto from "./assets/quiz-hotel.png";
import guesthousePhoto from "./assets/quiz-guesthouse.png";
import budgetStayPhoto from "./assets/quiz-budget-stay.png";
import localFestivalPhoto from "./assets/quiz-local-festival.png";
import craftPhoto from "./assets/quiz-craft.png";
import extremeSportsPhoto from "./assets/quiz-extreme-sports.png";
import farmExperiencePhoto from "./assets/quiz-farm-experience.png";
import shoppingPhoto from "./assets/quiz-shopping.png";
import performancePhoto from "./assets/quiz-performance.png";
import waterPlayPhoto from "./assets/quiz-water-play.png";
import alleyWalkPhoto from "./assets/quiz-alley-walk.png";
import meditationPhoto from "./assets/quiz-meditation.png";
import hotSpringPhoto from "./assets/quiz-hot-spring.png";
import animalPhoto from "./assets/quiz-animal.png";
import amusementPhoto from "./assets/quiz-amusement.png";

const SPLASH_DURATION = 600;
const TRANSITION_DURATION = 900;

const introSlides = [
  "가고 싶은 곳도, 하고 싶은 것도 서로 다른 우리.\n여행 계획부터 고민되셨나요?",
  "마음에 드는 사진을 선택하고, 동행자와 서로의 여행\n취향을 비교해 보세요.",
  "AI가 우리 모두의 취향을 고려해 함께 즐길 수 있는\n일본 여행 일정을 추천해 드려요.",
];

const introImages = [onboarding01, onboarding02, onboarding03];
const firstQuizImages = [mountainPhoto, campingPhoto, beachPhoto, cityPhoto];
const secondQuizImages = [landmarkPhoto, heritagePhoto, naturePhoto, islandPhoto];
const thirdQuizImages = [exhibitionPhoto, trekkingPhoto, locationPhoto, nightViewPhoto];
const fourthQuizImages = [localFoodPhoto, fineDiningPhoto, cafePhoto, marketFoodPhoto];
const fifthQuizImages = [localPubPhoto, wineBarPhoto, localRestaurantPhoto, nightMarketPhoto];
const sixthQuizImages = [campgroundPhoto, hotelPhoto, guesthousePhoto, budgetStayPhoto];
const seventhQuizImages = [localFestivalPhoto, craftPhoto, extremeSportsPhoto, farmExperiencePhoto];
const eighthQuizImages = [shoppingPhoto, performancePhoto, waterPlayPhoto, alleyWalkPhoto];
const ninthQuizImages = [meditationPhoto, hotSpringPhoto, animalPhoto, amusementPhoto];
const quizImageSets = [firstQuizImages, secondQuizImages, thirdQuizImages, fourthQuizImages, fifthQuizImages, sixthQuizImages, seventhQuizImages, eighthQuizImages, ninthQuizImages];
const TOTAL_QUIZ_STEPS = 9;

const quizQuestions = [
  ["어떤 여행지가\n가장 끌리나요?", ["산", "캠핑", "바다", "도심"]],
  ["여행 중 어떤 장소에\n가보고 싶나요?", ["랜드마크", "유적지", "자연경관", "섬"]],
  ["여행에서 어떤 시간을\n보내고 싶나요?", ["전시관람", "트레킹·등산", "촬영지 탐방", "야경"]],
  ["여행 중 먹거리를\n어떻게 즐기고 싶나요?", ["로컬 음식", "파인다이닝", "카페 투어", "시장 먹거리"]],
  ["여행지에서 저녁을\n어떻게 보내고 싶나요?", ["로컬 술집", "와인바", "로컬 식당", "야시장"]],
  ["여행 중 어떤 숙소에\n머물고 싶나요?", ["캠핑장", "호텔·리조트", "게스트하우스", "가성비 숙소"]],
  ["새로운 경험을 한다면\n무엇을 해보고 싶나요?", ["지역 축제", "공예 만들기", "익스트림 스포츠", "농촌 체험"]],
  ["여행 중 자유 시간이 생기면\n무엇을 하고 싶나요?", ["쇼핑", "공연 관람", "물놀이", "골목 산책"]],
  ["여행 중 몸과 마음을 어떻게\n쉬게 하고 싶나요?", ["명상·리트릿", "온천·스파", "동물 교감", "놀이시설"]],
];

function TravelMakerLogo({ variant, className }) {
  return <img className={className} src={variant === "white" ? logoWhite : logoPurple} alt="Travel Maker" />;
}

function ScreenFrame({ children }) {
  return <div className="app-viewport"><div className="phone-frame">{children}</div></div>;
}

function RoundNext({ onClick, label = "다음 화면" }) {
  return <button className="round-next" type="button" onClick={onClick} aria-label={label}><img src={roundNextButton} alt="" /></button>;
}

function SplashScreen() {
  return <main className="phone-screen splash-screen"><TravelMakerLogo variant="purple" className="splash-logo" /></main>;
}

function LogoTransitionScreen() {
  return (
    <main className="phone-screen transition-screen" aria-label="로그인 화면으로 전환 중">
      <div className="transition-logo" aria-hidden="true">
        <TravelMakerLogo variant="purple" className="transition-logo-image transition-logo-purple" />
        <TravelMakerLogo variant="white" className="transition-logo-image transition-logo-white" />
      </div>
    </main>
  );
}

function LoginScreen({ onContinue }) {
  return (
    <main className="phone-screen login-screen">
      <section className="brand-block">
        <TravelMakerLogo variant="white" className="brand-logo" />
        <h1><img src={travelMakerTitle} alt="TRAVEL MAKER" /></h1>
        <p>서로 다른 취향을 맞춰, 함께 좋아할 여행으로.</p>
      </section>
      <img className="japan-landscape" src={japanLight} alt="" />
      <button className="google-login" type="button" onClick={onContinue}>
        <img className="google-mark" src={googleLogo} alt="" />
        <span>Google 계정으로 로그인하기</span>
      </button>
    </main>
  );
}

function WelcomeScreen({ onNext }) {
  return (
    <main className="phone-screen welcome-screen">
      <h1 className="welcome-greeting"><strong>ㅇㅇ님</strong>, 반가워요!</h1>
      <h2 className="welcome-question">일본 여행을<br />준비하고 계시는군요?</h2>
      <p className="welcome-description">TRAVEL MAKER는<br />동행자와의 여행 취향을 분석해<br />모두가 만족할 수 있는<br />일본 여행 일정을 추천하는 서비스에요.</p>
      <img className="welcome-landscape" src={japanDark} alt="" />
      <RoundNext onClick={onNext} />
    </main>
  );
}

function IntroScreen({ index, onNext }) {
  const isLast = index === introSlides.length - 1;
  return (
    <main className="phone-screen intro-screen">
      <img
        className={"intro-image intro-image-" + index}
        src={introImages[index]}
        alt=""
      />
      <p className="intro-copy">{introSlides[index]}</p>
      <div className="slide-dots">{introSlides.map((_, dot) => <i key={dot} className={dot === index ? "active" : ""} />)}</div>
      {isLast ? <button className="quiz-start" type="button" onClick={onNext}>퀴즈 시작 <span>→</span></button> : <RoundNext onClick={onNext} />}
    </main>
  );
}

function LoadingScreen({ message = "여행 취향을 준비하고 있어요" }) {
  return (
    <main className="phone-screen loading-screen" aria-live="polite">
      <div className="loading-logo-wrap"><img className="loading-icon" src={loadingIcon} alt="" /></div>
      <p>{message}</p>
      <div className="loading-dots"><i /><i /><i /></div>
    </main>
  );
}

function DetailIntroScreen({ onNext }) {
  return (
    <main className="phone-screen detail-intro-screen">
      <img className="detail-intro-icon" src={detailIntroIcon} alt="여행 가방" />
      <h1>거의 다 왔어요!</h1>
      <p>여행자님의 세부 여행정보를<br />조사할게요.</p>
      <button className="detail-intro-action" type="button" onClick={onNext}>세부 정보 입력</button>
    </main>
  );
}

function QuizScreen({ step, selected, onSelect, onLogin, onPrevious, onNext }) {
  const [question, options] = quizQuestions[step];
  const selectedOptions = selected ?? [];
  return (
    <main className="phone-screen quiz-screen">
      <div className="progress"><span style={{ width: `${((step + 1) / TOTAL_QUIZ_STEPS) * 100}%` }} /></div>
      <h1>{question}</h1>
      <p className="quiz-help">마음에 드는 사진들을 선택해주세요.</p>
      <div className="quiz-grid">
        {options.map((option, index) => (
          <button
            className={selectedOptions.includes(index) ? "quiz-card selected" : "quiz-card"}
            type="button"
            key={option}
            aria-pressed={selectedOptions.includes(index)}
            onClick={() => onSelect(index)}
          >
            <img
              className="quiz-art"
              src={quizImageSets[step][index]}
              alt={`${option} 선택 이미지`}
            />
            <strong>{option}</strong>
          </button>
        ))}
      </div>
      <div className="quiz-actions">
        <button type="button" className="secondary-action" onClick={step === 0 ? onLogin : onPrevious}>{step === 0 ? "로그인 화면으로" : "이전으로"}</button>
        <button type="button" className="primary-action" onClick={onNext} disabled={selectedOptions.length === 0}>{step === quizQuestions.length - 1 ? "다음 단계" : "다음 질문"}</button>
      </div>
    </main>
  );
}

function CalendarScreen({ onNext }) {
  const [visibleMonth, setVisibleMonth] = useState({ year: 2026, month: 10 });
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const { year, month } = visibleMonth;
  const firstWeekday = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();
  const days = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: lastDate }, (_, index) => index + 1),
  ];

  const moveMonth = (offset) => {
    const next = new Date(year, month + offset, 1);
    setVisibleMonth({ year: next.getFullYear(), month: next.getMonth() });
  };

  const selectDate = (day) => {
    const picked = new Date(year, month, day);
    if (!startDate || endDate || picked < startDate) {
      setStartDate(picked);
      setEndDate(null);
      return;
    }
    setEndDate(picked);
  };

  const getDayClass = (day) => {
    if (!day) return "";
    const date = new Date(year, month, day);
    const isStart = startDate && date.getTime() === startDate.getTime();
    const isEnd = endDate && date.getTime() === endDate.getTime();
    const isBetween = startDate && endDate && date > startDate && date < endDate;
    const isPendingStart = isStart && !endDate;
    return [isBetween ? "in-range" : "", isStart ? "range-start" : "", isEnd ? "range-end" : "", isPendingStart ? "single-date" : ""].filter(Boolean).join(" ");
  };

  const formatDate = (date) => date
    ? `${date.getFullYear()}. ${date.getMonth() + 1}. ${date.getDate()}`
    : "날짜를 선택해주세요";

  return (
    <main className="phone-screen form-screen">
      <h1>여행 일정을 알려주세요.</h1>
      <div className="calendar">
        <header>
          <button type="button" onClick={() => moveMonth(-1)} aria-label="이전 달">‹</button>
          <strong>{year}년 {month + 1}월</strong>
          <button type="button" onClick={() => moveMonth(1)} aria-label="다음 달">›</button>
        </header>
        <div className="week">{["일","월","화","수","목","금","토"].map(day => <b key={day}>{day}</b>)}</div>
        <div className="days">
          {days.map((day, index) => day
            ? <button type="button" className={getDayClass(day)} onClick={() => selectDate(day)} key={`${year}-${month}-${day}`}>{day}</button>
            : <span key={`blank-${index}`} />
          )}
        </div>
      </div>
      <p className="date-range" aria-live="polite">
        {startDate ? `${formatDate(startDate)} — ${endDate ? formatDate(endDate) : "종료일 선택"}` : "여행 시작일과 종료일을 선택해주세요"}
      </p>
      <button className="wide-action calendar-confirm" type="button" onClick={() => onNext(startDate, endDate)} disabled={!startDate || !endDate}>일정 확인</button>
    </main>
  );
}

function CalendarConfirmScreen({ dates, onEdit, onNext }) {
  const formatConfirmedDate = (date) => `${date.getFullYear()}. ${date.getMonth() + 1}. ${date.getDate()}`;

  return (
    <main className="phone-screen calendar-confirm-screen">
      <img src={calendarConfirmIcon} alt="달력과 시계" />
      <h1>여행 일정을 확인했어요!</h1>
      <p>{formatConfirmedDate(dates.start)} -{formatConfirmedDate(dates.end)}</p>
      <div className="calendar-confirm-actions">
        <button type="button" className="calendar-edit" onClick={onEdit}>수정하기</button>
        <button type="button" className="calendar-next" onClick={onNext}>다음 질문</button>
      </div>
    </main>
  );
}

function ChoiceScreen({ type, onNext }) {
  const companion = type === "companion";
  const options = companion ? ["혼자", "연인", "가족", "친구", "동료"] : ["대중교통", "도보", "기차", "비행기", "렌트카"];
  const [choice, setChoice] = useState(0);
  return (
    <main className={`phone-screen choice-screen ${companion ? "companion-screen" : "transport-screen"}`}>
      {companion
        ? <img className="companion-icon" src={companionIcon} alt="함께 여행하는 사람들" />
        : <img className="transport-icon" src={transportIcon} alt="비행기, 버스와 기차" />}
      <h1>{companion ? "누구와 함께 떠나시나요?" : "어떤 교통수단을\n이용하시나요?"}</h1>
      <div className="choice-pills">{options.map((item, index) => <button type="button" className={choice === index ? "active" : ""} onClick={() => setChoice(index)} key={item}>{item}</button>)}</div>
      <button className="wide-action" type="button" onClick={onNext}>다음 질문</button>
    </main>
  );
}

function CompleteScreen() {
  return (
    <main className="phone-screen complete-screen">
      <TravelMakerLogo variant="purple" className="complete-logo" />
      <h1>여행 준비가 완료됐어요!</h1>
      <p>입력한 취향과 정보를 바탕으로<br />모두가 좋아할 여행을 만들어 드릴게요.</p>
    </main>
  );
}

function App() {
  const [screen, setScreen] = useState("splash");
  const [intro, setIntro] = useState(0);
  const [quizStep, setQuizStep] = useState(0);
  const [quizSelections, setQuizSelections] = useState({});
  const [tripDates, setTripDates] = useState(null);

  useEffect(() => {
    const transitionTimer = window.setTimeout(() => setScreen("transition"), SPLASH_DURATION);
    const loginTimer = window.setTimeout(() => setScreen("login"), SPLASH_DURATION + TRANSITION_DURATION);
    return () => { window.clearTimeout(transitionTimer); window.clearTimeout(loginTimer); };
  }, []);

  const showLoadingThen = (next) => {
    setScreen("loading");
    window.setTimeout(() => setScreen(next), 900);
  };

  if (screen === "splash") return <ScreenFrame><SplashScreen /></ScreenFrame>;
  if (screen === "transition") return <ScreenFrame><LogoTransitionScreen /></ScreenFrame>;
  if (screen === "login") return <ScreenFrame><LoginScreen onContinue={() => setScreen("welcome")} /></ScreenFrame>;
  if (screen === "welcome") return <ScreenFrame><WelcomeScreen onNext={() => setScreen("intro")} /></ScreenFrame>;
  if (screen === "intro") return <ScreenFrame><IntroScreen key={`intro-${intro}`} index={intro} onNext={() => intro < 2 ? setIntro(intro + 1) : showLoadingThen("quiz")} /></ScreenFrame>;
  if (screen === "loading") return <ScreenFrame><LoadingScreen /></ScreenFrame>;
  if (screen === "quiz") return <ScreenFrame><QuizScreen key={`quiz-${quizStep}`} step={quizStep} selected={quizSelections[quizStep]} onSelect={(value) => setQuizSelections((current) => {
    const selectedOptions = current[quizStep] ?? [];
    return {
      ...current,
      [quizStep]: selectedOptions.includes(value)
        ? selectedOptions.filter((option) => option !== value)
        : [...selectedOptions, value],
    };
  })} onLogin={() => { setQuizStep(0); setScreen("login"); }} onPrevious={() => setQuizStep((current) => Math.max(0, current - 1))} onNext={() => quizStep < quizQuestions.length - 1 ? setQuizStep(quizStep + 1) : setScreen("detailIntro")} /></ScreenFrame>;
  if (screen === "detailIntro") return <ScreenFrame><DetailIntroScreen onNext={() => setScreen("calendar")} /></ScreenFrame>;
  if (screen === "calendar") return <ScreenFrame><CalendarScreen onNext={(start, end) => { setTripDates({ start, end }); setScreen("calendarConfirm"); }} /></ScreenFrame>;
  if (screen === "calendarConfirm") return <ScreenFrame><CalendarConfirmScreen dates={tripDates} onEdit={() => setScreen("calendar")} onNext={() => setScreen("companion")} /></ScreenFrame>;
  if (screen === "companion") return <ScreenFrame><ChoiceScreen type="companion" onNext={() => setScreen("transport")} /></ScreenFrame>;
  if (screen === "transport") return <ScreenFrame><ChoiceScreen type="transport" onNext={() => showLoadingThen("complete")} /></ScreenFrame>;
  return <ScreenFrame><CompleteScreen /></ScreenFrame>;
}

export default App;
