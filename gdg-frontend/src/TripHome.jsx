import { useEffect, useRef, useState } from "react";
import "./TripHome.css";

const demoSchedule = [
  { time: "10:00", title: "우에노 공원" },
  { time: "12:00", title: "아메요코에서 점심" },
  { time: "16:00", title: "오카치마치 쇼핑" },
];
const labels = ["이전 일정", "현재 일정", "다음 일정"];
const demoCompanions = ["나", "동행인1", "동행인2", "동행인3"];

function TripMap() {
  const [zoom, setZoom] = useState(1);
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={`trip-map${expanded ? " trip-map-expanded" : ""}`}>
      <svg className="trip-map-art" viewBox="0 0 329 239" role="img" aria-label="우에노 공원에서 아메요코를 거쳐 오카치마치로 가는 경로">
        <g style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}>
          <path fill="#cadfca" d="M12 39Q37 27 65 38L111 42l11 37-18 31-64 14Q11 129 10 103Z" />
          <path fill="none" stroke="#bedae5" strokeWidth="24" d="M231-8Q215 37 253 77T301 150Q312 199 337 250" />
          <g fill="none" stroke="white">
            <path strokeWidth="7" d="M-15 16L78-4M33 4l139 237M-8 102L344 5M-8 194L344 100M-8 237L349 146M110 249l237-62" />
            <path strokeWidth="4" d="M-9 60L212-1M-4 146L337 61M-8 179l36 66M-4 25l70 215M84-4l139 244M136-4l140 247M186-4l146 248M241-4l97 165M292-4l46 76" />
          </g>
          <path d="m53 86 28 40 54-15 24 35 64-17 33 56" fill="none" stroke="white" strokeWidth="8" strokeLinejoin="round" />
          <path d="m53 86 28 40 54-15 24 35 28-3" fill="none" stroke="#8e4cd7" strokeWidth="4" strokeLinejoin="round" />
          <path d="m187 143 36-14 33 56" fill="none" stroke="#8e4cd7" strokeWidth="4" strokeDasharray="4 5" />
          <g fontSize="11" fill="#525252">
            <text x="14" y="67">우에노 공원</text>
            <text x="214" y="218">오카치마치</text>
          </g>
          {[[53, 86, 10], [187, 144, 15], [256, 185, 10]].map(([x, y, radius], index) => (
            <g key={x}>
              <circle cx={x} cy={y} r={radius} fill={index === 0 ? "#918d9b" : "#8e4cd7"} stroke="white" strokeWidth={index === 1 ? 4 : 2} />
              <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fill="white" fontSize={index === 1 ? 12 : 10}>{index + 1}</text>
            </g>
          ))}
          <rect x="105" y="93" width="123" height="28" rx="14" fill="#302539" />
          <text x="166.5" y="107" fill="white" opacity=".9" fontSize="12" fontWeight="700" dominantBaseline="central" textAnchor="middle">현재 · 아메요코</text>
        </g>
      </svg>
      <span className="trip-map-label">오늘의 경로</span>
      <div className="trip-map-tools">
        <button type="button" aria-label="지도 확대" onClick={() => setZoom(Math.min(zoom + .25, 2))}><MapIcon type="plus" /></button>
        <button type="button" aria-label="지도 축소" onClick={() => setZoom(Math.max(zoom - .25, 1))}><MapIcon type="minus" /></button>
        <button type="button" aria-label={expanded ? "지도 닫기" : "지도 크게 보기"} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}><MapIcon type={expanded ? "close" : "expand"} /></button>
      </div>
    </div>
  );
}

function MapIcon({ type }) {
  const paths = {
    plus: "M12 3v18M3 12h18",
    minus: "M3 12h18",
    expand: "M14 5v5h5m-5 0 7-7M10 19v-5H5m5 0-7 7",
    close: "m5 5 14 14M19 5 5 19",
  };
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[type]} /></svg>;
}

function TripTabIcon({ tab }) {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
      {tab === "home" && <path d="M7 16a4 4 0 0 1 1.4-3L17.5 5a4 4 0 0 1 5 0l9.1 8a4 4 0 0 1 1.4 3v15a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4Zm9 19V23h8v12" />}
      {tab === "schedule" && <><rect x="3.5" y="8" width="33" height="28" rx="1" strokeWidth="1.4" /><path d="M11 2v10M29 2v10" strokeWidth="1.4" /><path fill="currentColor" stroke="none" d="M4 8h32v7H4zm7 11h7v4h-7zm11 0h7v4h-7zM11 27h7v4h-7zm11 0h7v4h-7z" /></>}
      {tab === "profile" && <><circle cx="20" cy="20" r="17" /><circle cx="20" cy="16" r="6" /><path fill="currentColor" stroke="none" d="M9 33a11 11 0 0 1 22 0 17 17 0 0 1-22 0" /></>}
    </svg>
  );
}

const demoDays = [1, 2, 3].map((id) => ({
  id, title: "프로그램명", schedule: id === 1 ? demoSchedule : [],
}));

function TripChevron({ back = false }) {
  return <svg viewBox="0 0 12 26" width="12" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d={back ? "m8 7-5 6 5 6" : "m2 1 8 12-8 12"} /></svg>;
}

function PhotoSheet({ onClose, onFile, onReset }) {
  const dialog = useRef(null);
  const fileInput = useRef(null);
  useEffect(() => {
    const sheet = dialog.current;
    sheet.showModal();
    return () => sheet.close();
  }, []);

  return (
    <dialog ref={dialog} className="trip-photo-sheet" onCancel={(event) => { event.preventDefault(); onClose(); }} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} aria-labelledby="trip-photo-title">
      <div className="trip-photo-sheet-content">
        <div className="trip-sheet-handle" aria-hidden="true" />
        <h2 id="trip-photo-title">프로필 사진 수정</h2>
        <input ref={fileInput} type="file" accept="image/*" hidden onChange={(event) => {
          const file = event.target.files?.[0];
          if (file?.type.startsWith("image/")) onFile(file);
        }} />
        <button type="button" onClick={() => fileInput.current.click()}>앨범에서 사진 선택 <TripChevron /></button>
        <button type="button" onClick={onReset}>기본 이미지로 변경 <TripChevron /></button>
        <button type="button" onClick={onClose}>취소 <TripChevron /></button>
      </div>
    </dialog>
  );
}

function TripProfile({ photo, name, companions, dates, onPhoto, onHome, onHistory, onLogout, onRetake, onInvite }) {
  return (
    <section className="trip-profile">
      <h1>마이페이지</h1>
      <div className="trip-profile-identity">
        <button className="trip-avatar" type="button" onClick={onPhoto} aria-label="프로필 사진 수정">
          {photo && <img src={photo} alt="" />}
          <span aria-hidden="true"><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="m3 10 7-7 3 3-7 7H3z" /></svg></span>
        </button>
        <div><p><strong>{name}</strong> 님 반가워요!</p><small>나의 여행 프로필</small></div>
        <button className="trip-logout" type="button" onClick={onLogout}>로그아웃</button>
      </div>
      <div className="trip-preferences">
        <div><strong>골목 속 맛집을 찾는 여행자</strong><button type="button" onClick={onRetake}>다시 검사하기 <TripChevron /></button></div>
        <ul>{["로컬 맛집", "골목 산책", "여유로운 일정"].map((tag) => <li key={tag}>{tag}</li>)}</ul>
      </div>
      <div className="trip-profile-section">
        <div className="trip-section-heading"><h2>함께하는 동반자</h2><button className="trip-add-companion" type="button" onClick={onInvite}>동반자 추가 ＋</button></div>
        <ul className="trip-profile-companions">
          {companions.map((person, index) => (
            <li key={person.id ?? index}><TripTabIcon tab="profile" /><div><strong>{person.name}</strong>{person.interests && <small>{person.interests}</small>}</div></li>
          ))}
        </ul>
      </div>
      <div className="trip-profile-section">
        <h2>진행 중인 여행</h2>
        <button className="trip-active-travel" type="button" onClick={onHome}>
          <strong>도쿄 여행</strong>
          <span>{dates}</span>
          <small>동행인 {companions.length}명과 함께　│　여행 1일차</small>
          <TripChevron />
        </button>
      </div>
      <button className="trip-history-link" type="button" onClick={onHistory}>
        <strong>지난 여행</strong><span>함께 다녀온 여행과 일정을 다시 확인해요.</span><TripChevron />
      </button>
    </section>
  );
}

function TripSubpage({ page, onBack, onPastSchedule }) {
  const title = page === "history" ? "지난 여행" : "오사카 여행";
  return (
    <section className="trip-subpage">
      <header><button type="button" onClick={onBack} aria-label="뒤로 가기"><TripChevron back /></button><h1>{title}</h1></header>
      {page === "history" && (
        <>
          <p>함께 다녀온 여행을 다시 만나보세요.</p>
          <article className="trip-past-card">
            <div><h2>오사카 여행</h2><span>여행 완료</span></div>
            <p>2026.08.12 – 08.14 · 2박 3일</p>
            <p>동행인 2명과 함께</p>
            <button type="button" onClick={onPastSchedule}>지난 일정 확인 <TripChevron /></button>
          </article>
        </>
      )}
      {page === "pastSchedule" && <p>2026.08.12 – 08.14 · 2박 3일<br />저장된 세부 일정이 없습니다.</p>}
    </section>
  );
}

function TripScheduleList({ days, date, endDate, count, onOpenDay }) {
  const [filter, setFilter] = useState(null);
  const formatDay = (day) => `${day.getMonth() + 1}.${day.getDate()}`;
  const dates = date && endDate ? `${date.getFullYear()}.${formatDay(date)}-${formatDay(endDate)}` : "2026.11.3-11.5";
  return (
    <section className="trip-plan" aria-label="여행 일정">
      <dl className="trip-plan-summary">
        <div><dt>여행지역</dt><dd>일본</dd></div>
        <div><dt>동행 인원</dt><dd>총 {count}명</dd></div>
        <div><dt>여행일정</dt><dd>{dates}</dd></div>
      </dl>
      <div className="trip-plan-filters" role="group" aria-label="일정 유형">
        {["공통 일정", "분리 일정", "번갈아 일정"].map((label) => (
          <button type="button" key={label} aria-pressed={filter === label} onClick={() => setFilter(filter === label ? null : label)}>{label}</button>
        ))}
      </div>
      <ul className="trip-plan-days">
        {days.map((day, index) => (
          <li key={day.id ?? index}>
            <button type="button" aria-label={`Day ${index + 1} 일정 상세 보기`} onClick={() => onOpenDay(index)}>
              <strong><span>DAY {index + 1}</span>{day.title ?? "프로그램명"}</strong>
              <span className="trip-plan-images" aria-hidden="true">
                {[0, 1, 2].map((slot) => <span key={slot}>{day.images?.[slot] && <img src={day.images[slot]} alt="" />}</span>)}
              </span>
              <TripChevron />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function TripHome({ days = demoDays, scheduleDays = days, date, endDate, companions, profileName = "여행자", profilePhoto, onLogout, onRetake, onInvite, renderSchedule }) {
  const [tab, setTab] = useState("home");
  const [page, setPage] = useState(null);
  const [dayIndex, setDayIndex] = useState(null);
  const [showPhotoSheet, setShowPhotoSheet] = useState(false);
  const [photo, setPhoto] = useState(profilePhoto);
  const content = useRef(null);
  useEffect(() => {
    content.current?.scrollTo(0, 0);
  }, [tab, page, dayIndex]);
  useEffect(() => () => {
    if (photo?.startsWith("blob:")) URL.revokeObjectURL(photo);
  }, [photo]);
  const schedule = days[0]?.schedule ?? demoSchedule;
  const names = companions?.map((person) => person.name) ?? demoCompanions;
  const profileCompanions = companions?.filter((person, index) => person.id !== "me" && (person.name !== "나" || index !== 0)) ?? [
    { name: "동행인 1", interests: "로컬 맛집 · 산책" },
    { name: "동행인 2", interests: "문화 체험 · 쇼핑" },
  ];
  const dayLabel = date ? `${date.getMonth() + 1}월 ${date.getDate()}일` : "11월 3일";
  const monthDay = (value) => `${String(value.getMonth() + 1).padStart(2, "0")}.${String(value.getDate()).padStart(2, "0")}`;
  const startLabel = date ? `${date.getFullYear()}.${monthDay(date)}` : "2026.11.03";
  const endLabel = endDate ? monthDay(endDate) : "11.05";
  const nights = Math.max(0, days.length - 1);
  const tabs = [["home", "홈"], ["schedule", "일정"], ["profile", "마이페이지"]];

  if (dayIndex !== null) {
    return renderSchedule({ dayIndex, onBack: () => setDayIndex(null) });
  }

  return (
    <div className={`trip-home trip-tab-${tab}`}>
      <main className="trip-content" ref={content}>
        {page ? <TripSubpage page={page} onBack={() => setPage(page === "pastSchedule" ? "history" : null)} onPastSchedule={() => setPage("pastSchedule")} /> : <>
        {tab !== "profile" && (
        <header className="trip-header">
          <p>{dayLabel} · 여행 1일차</p>
          <h1>도쿄 여행</h1>
        </header>
        )}
        {tab === "schedule" && <TripScheduleList days={scheduleDays} date={date} endDate={endDate} count={companions?.length ?? 3} onOpenDay={setDayIndex} />}
        {tab === "profile" && <TripProfile photo={photo} name={profileName} companions={profileCompanions} dates={`${startLabel} – ${endLabel} · ${nights}박 ${days.length}일`} onPhoto={() => setShowPhotoSheet(true)} onHome={() => setTab("home")} onHistory={() => setPage("history")} onLogout={onLogout} onRetake={onRetake} onInvite={onInvite} />}
        {tab === "home" && <TripMap />}
        {tab === "home" && (
          <section className="trip-schedule" aria-labelledby="trip-schedule-title">
            <div className="trip-section-heading">
              <h2 id="trip-schedule-title">오늘 일정</h2>
              <button type="button" onClick={() => setTab("schedule")}>전체 보기 ›</button>
            </div>
            <ul>
              {schedule.slice(0, 3).map((event, index) => (
                <li className={index === 1 ? "trip-current-event" : undefined} key={event.id ?? index}>
                  <strong className="trip-event-time">{event.time}</strong>
                  <div>{labels[index] && <small>{labels[index]}</small>}<strong>{event.title}</strong></div>
                </li>
              ))}
            </ul>
          </section>
        )}
        {tab === "home" && (
          <section className="trip-companions" aria-labelledby="trip-companions-title">
            <div className="trip-section-heading">
              <h2 id="trip-companions-title">함께하는 동행</h2>
              {!companions && <span>현재 일정에 2명 참여</span>}
            </div>
            <ul>{names.map((name, index) => <li key={index}><span aria-hidden="true" />{name}</li>)}</ul>
          </section>
        )}
        </>}
      </main>
      {!page && (
      <nav className="trip-tabs" aria-label="여행 메뉴">
        {tabs.map(([id, label]) => (
          <button type="button" key={id} aria-label={label} aria-current={tab === id ? "page" : undefined} onClick={() => setTab(id)}>
            <TripTabIcon tab={id} />
          </button>
        ))}
      </nav>
      )}
      {showPhotoSheet && <PhotoSheet onClose={() => setShowPhotoSheet(false)} onFile={(file) => { setPhoto(URL.createObjectURL(file)); setShowPhotoSheet(false); }} onReset={() => { setPhoto(null); setShowPhotoSheet(false); }} />}
    </div>
  );
}
