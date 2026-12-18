import React, { useEffect, useRef, useState } from "react";
import { Cake, Clock, TreePine } from "lucide-react";
import { BIRTHDAY_CONFIG } from "../data/config";
import { HollyCorner } from "./WinterDecorations";
import CountdownSanta from "./CountdownSanta";

function parseBirthDate(dateStr) {
  const parts = String(dateStr || "").split("-").map(Number);
  const year = Number.isFinite(parts[0]) ? parts[0] : 2009;
  const month = Number.isFinite(parts[1]) ? parts[1] - 1 : 11; // 0-indexed
  const day = Number.isFinite(parts[2]) ? parts[2] : 19;
  return {
    year,
    month,
    day,
    birthMs: new Date(year, month, day, 0, 0, 0).getTime(),
  };
}

const BIRTH = parseBirthDate(BIRTHDAY_CONFIG.BIRTHDAY_DATE);

function computeCountdowns(now) {
  // 1. Live time since birth
  const diffAlive = Math.max(0, now.getTime() - BIRTH.birthMs);
  const aliveDays = Math.floor(diffAlive / (1000 * 60 * 60 * 24));
  const aliveHours = Math.floor((diffAlive / (1000 * 60 * 60)) % 24);
  const aliveMinutes = Math.floor((diffAlive / (1000 * 60)) % 60);
  const aliveSeconds = Math.floor((diffAlive / 1000) % 60);

  const year = now.getFullYear();
  const month = now.getMonth();
  const day = now.getDate();

  // 2. Birthday countdown (derived from BIRTHDAY_CONFIG.BIRTHDAY_DATE, local 00:00)
  const isBirthdayToday = month === BIRTH.month && day === BIRTH.day;
  let bdayTarget = new Date(year, BIRTH.month, BIRTH.day, 0, 0, 0);
  if (now >= bdayTarget) {
    bdayTarget = new Date(year + 1, BIRTH.month, BIRTH.day, 0, 0, 0);
  }
  const diffBday = isBirthdayToday
    ? 0
    : Math.max(0, bdayTarget.getTime() - now.getTime());

  // 3. Christmas countdown:
  //    - Dec 25 (whole day): isToday = true, isChristmasOrAfter = true
  //    - Dec 26–31: isAfterChristmas = true, isChristmasOrAfter = true (no next-year countdown)
  //    - Jan 1–Dec 24: normal countdown to this year's Dec 25 at 00:00 local time
  const isToday = month === 11 && day === 25;
  const isAfterChristmas = month === 11 && day > 25;
  const isChristmasOrAfter = month === 11 && day >= 25;

  let diffXmas = 0;
  if (!isChristmasOrAfter) {
    const xmasTarget = new Date(year, 11, 25, 0, 0, 0);
    diffXmas = Math.max(0, xmasTarget.getTime() - now.getTime());
  }

  return {
    aliveDays: aliveDays.toLocaleString(),
    aliveHours: String(aliveHours).padStart(2, "0"),
    aliveMinutes: String(aliveMinutes).padStart(2, "0"),
    aliveSeconds: String(aliveSeconds).padStart(2, "0"),
    isBirthdayToday,
    bdayDays: String(Math.floor(diffBday / (1000 * 60 * 60 * 24))),
    bdayHours: String(Math.floor((diffBday / (1000 * 60 * 60)) % 24)).padStart(2, "0"),
    bdayMins: String(Math.floor((diffBday / (1000 * 60)) % 60)).padStart(2, "0"),
    isToday,
    isAfterChristmas,
    isChristmasOrAfter,
    xmasDays: String(Math.floor(diffXmas / (1000 * 60 * 60 * 24))),
    xmasHours: String(Math.floor((diffXmas / (1000 * 60 * 60)) % 24)).padStart(2, "0"),
    xmasMins: String(Math.floor((diffXmas / (1000 * 60)) % 60)).padStart(2, "0"),
  };
}

/**
 * Isolated Countdown Cards (Age Counter + Days Until Your Birthday + Days Until Christmas):
 * - Updates ONLY textContent DOM refs via a single shared 1-second interval.
 * - Zero React re-renders per second of the hero or countdown cards!
 */
const HeroCountdowns = React.memo(function HeroCountdowns({
  showChristmas = true,
  showSanta = true,
}) {
  const christmas = BIRTHDAY_CONFIG.CHRISTMAS;
  const birthdayCountdown = BIRTHDAY_CONFIG.BIRTHDAY_COUNTDOWN || {
    label: "Days Until Your Birthday",
    todayTitle: "Today is your day 🎂",
    todaySubtitle:
      "Happy Birthday! Wishing you the warmest, happiest day filled with smiles and December magic.",
  };

  const [initial] = useState(() => computeCountdowns(new Date()));
  const [dateFlags, setDateFlags] = useState(() => ({
    isBirthdayToday: initial.isBirthdayToday,
    isToday: initial.isToday,
    isAfterChristmas: initial.isAfterChristmas,
    isChristmasOrAfter: initial.isChristmasOrAfter,
  }));

  const aliveDaysRef = useRef(null);
  const aliveHoursRef = useRef(null);
  const aliveMinsRef = useRef(null);
  const aliveSecsRef = useRef(null);

  const bdayDaysRef = useRef(null);
  const bdayHoursRef = useRef(null);
  const bdayMinsRef = useRef(null);

  const xmasDaysRef = useRef(null);
  const xmasHoursRef = useRef(null);
  const xmasMinsRef = useRef(null);

  const flagsRef = useRef(dateFlags);

  useEffect(() => {
    const updateDom = () => {
      if (document.hidden) return;
      const next = computeCountdowns(new Date());

      if (aliveDaysRef.current) aliveDaysRef.current.textContent = next.aliveDays;
      if (aliveHoursRef.current) aliveHoursRef.current.textContent = next.aliveHours;
      if (aliveMinsRef.current) aliveMinsRef.current.textContent = next.aliveMinutes;
      if (aliveSecsRef.current) aliveSecsRef.current.textContent = next.aliveSeconds;

      if (bdayDaysRef.current) bdayDaysRef.current.textContent = next.bdayDays;
      if (bdayHoursRef.current) bdayHoursRef.current.textContent = next.bdayHours;
      if (bdayMinsRef.current) bdayMinsRef.current.textContent = next.bdayMins;

      if (xmasDaysRef.current) xmasDaysRef.current.textContent = next.xmasDays;
      if (xmasHoursRef.current) xmasHoursRef.current.textContent = next.xmasHours;
      if (xmasMinsRef.current) xmasMinsRef.current.textContent = next.xmasMins;

      if (
        next.isBirthdayToday !== flagsRef.current.isBirthdayToday ||
        next.isToday !== flagsRef.current.isToday ||
        next.isAfterChristmas !== flagsRef.current.isAfterChristmas ||
        next.isChristmasOrAfter !== flagsRef.current.isChristmasOrAfter
      ) {
        const nextFlags = {
          isBirthdayToday: next.isBirthdayToday,
          isToday: next.isToday,
          isAfterChristmas: next.isAfterChristmas,
          isChristmasOrAfter: next.isChristmasOrAfter,
        };
        flagsRef.current = nextFlags;
        setDateFlags(nextFlags);
      }
    };

    const handleVisibility = () => {
      if (!document.hidden) updateDom();
    };

    const intervalId = setInterval(updateDom, 1000);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  // Re-sync newly mounted countdown textContent if a midnight state flip just mounted countdown cells
  useEffect(() => {
    const nowValues = computeCountdowns(new Date());
    if (bdayDaysRef.current) bdayDaysRef.current.textContent = nowValues.bdayDays;
    if (bdayHoursRef.current) bdayHoursRef.current.textContent = nowValues.bdayHours;
    if (bdayMinsRef.current) bdayMinsRef.current.textContent = nowValues.bdayMins;
    if (xmasDaysRef.current) xmasDaysRef.current.textContent = nowValues.xmasDays;
    if (xmasHoursRef.current) xmasHoursRef.current.textContent = nowValues.xmasHours;
    if (xmasMinsRef.current) xmasMinsRef.current.textContent = nowValues.xmasMins;
  }, [dateFlags]);

  const aliveCells = [
    { label: "Days", value: initial.aliveDays, ref: aliveDaysRef, color: "var(--gold)" },
    { label: "Hours", value: initial.aliveHours, ref: aliveHoursRef, color: "var(--text)" },
    { label: "Minutes", value: initial.aliveMinutes, ref: aliveMinsRef, color: "var(--text)" },
    { label: "Seconds", value: initial.aliveSeconds, ref: aliveSecsRef, color: "var(--rose-accent)" },
  ];

  const bdayCells = [
    { label: "Days", value: initial.bdayDays, ref: bdayDaysRef, color: "var(--rose-accent)" },
    { label: "Hours", value: initial.bdayHours, ref: bdayHoursRef, color: "var(--gold)" },
    { label: "Mins", value: initial.bdayMins, ref: bdayMinsRef, color: "var(--text)" },
  ];

  const xmasCells = [
    { label: "Days", value: initial.xmasDays, ref: xmasDaysRef, color: "var(--pine-bright)" },
    { label: "Hours", value: initial.xmasHours, ref: xmasHoursRef, color: "var(--gold)" },
    { label: "Mins", value: initial.xmasMins, ref: xmasMinsRef, color: "var(--text)" },
  ];

  return (
    <div
      className={
        showChristmas
          ? "hero-counters-grid hero-counters-grid--three"
          : "hero-counters-grid"
      }
    >
      {/* Age / Time Alive Card */}
      <div
        className="glass-card hero-counter-age-card"
        style={{
          padding: "1.55rem 1.45rem",
          borderRadius: "24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {showChristmas && <HollyCorner size={28} />}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.48rem",
            fontSize: "var(--fs-xs)",
            fontWeight: 600,
            color: "var(--gold)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "1.1rem",
          }}
        >
          <Clock size={16} color="var(--gold)" />
          <span>Every Second Since {BIRTHDAY_CONFIG.BIRTHDAY_DISPLAY}</span>
        </div>

        <div className="time-counter-grid">
          {aliveCells.map((unit) => (
            <div
              key={unit.label}
              style={{
                textAlign: "center",
                padding: "0.8rem 0.5rem",
                borderRadius: "16px",
                background: "var(--glass-bg-cell)",
                border: "1px solid var(--glass-border)",
              }}
            >
              <div
                ref={unit.ref}
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "var(--fs-lg)",
                  fontWeight: 600,
                  color: unit.color,
                  lineHeight: 1.15,
                  marginBottom: "0.28rem",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {unit.value}
              </div>
              <div
                style={{
                  fontSize: "var(--fs-xs)",
                  color: "var(--text-muted)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                {unit.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Days Until Your Birthday Card (or Highlighted "Today is your day 🎂" State on Dec 19) */}
      <div
        className={`glass-card ${
          dateFlags.isBirthdayToday ? "birthday-today-card" : ""
        }`}
        style={{
          padding: "1.55rem 1.45rem",
          borderRadius: "24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {dateFlags.isBirthdayToday && (
          <div
            className="birthday-today-glow glow-pulse-el"
            aria-hidden="true"
          />
        )}
        {showChristmas && <HollyCorner size={28} />}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.48rem",
            fontSize: "var(--fs-xs)",
            fontWeight: 600,
            color: "var(--gold)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "1rem",
          }}
        >
          <Cake size={16} color="var(--gold)" />
          <span>
            {dateFlags.isBirthdayToday
              ? BIRTHDAY_CONFIG.BIRTHDAY_DISPLAY
              : birthdayCountdown.label}
          </span>
        </div>

        {dateFlags.isBirthdayToday ? (
          <div style={{ position: "relative", zIndex: 1, padding: "0.35rem 0" }}>
            <div
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "var(--fs-lg)",
                fontWeight: 600,
                color: "var(--gold-bright)",
                marginBottom: "0.4rem",
              }}
            >
              {birthdayCountdown.todayTitle}
            </div>
            <p
              style={{
                fontSize: "var(--fs-base)",
                color: "var(--text-body)",
                lineHeight: 1.6,
              }}
            >
              {birthdayCountdown.todaySubtitle}
            </p>
          </div>
        ) : (
          <div
            style={{
              position: "relative",
              zIndex: 1,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "0.7rem",
            }}
          >
            {bdayCells.map((item) => (
              <div
                key={item.label}
                style={{
                  textAlign: "center",
                  padding: "0.8rem 0.45rem",
                  borderRadius: "16px",
                  background: "var(--glass-bg-cell)",
                  border: "1px solid var(--glass-border)",
                }}
              >
                <div
                  ref={item.ref}
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "var(--fs-lg)",
                    fontWeight: 600,
                    color: item.color,
                    lineHeight: 1.15,
                    marginBottom: "0.28rem",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {item.value}
                </div>
                <div
                  style={{
                    fontSize: "var(--fs-xs)",
                    color: "var(--text-muted)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    fontWeight: 600,
                  }}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Days Until Christmas Card */}
      {showChristmas && (
        <div
          className="glass-card"
          style={{
            padding: "1.55rem 1.45rem",
            borderRadius: "24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <HollyCorner size={28} />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "0.55rem",
              marginBottom: "1rem",
            }}
          >
            {showSanta && (
              <CountdownSanta isChristmasOrAfter={dateFlags.isChristmasOrAfter} />
            )}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.48rem",
                fontSize: "var(--fs-xs)",
                fontWeight: 600,
                color: "var(--gold)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              <TreePine size={16} color="var(--pine-bright)" />
              <span>{christmas.countdownLabel}</span>
            </div>
          </div>

          {dateFlags.isToday ? (
            <div style={{ padding: "0.35rem 0" }}>
              <div
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "var(--fs-lg)",
                  fontWeight: 600,
                  color: "var(--gold)",
                  marginBottom: "0.35rem",
                }}
              >
                {christmas.countdownTodayTitle}
              </div>
              <p
                style={{
                  fontSize: "var(--fs-base)",
                  color: "var(--text-body)",
                  lineHeight: 1.6,
                }}
              >
                {christmas.countdownTodaySubtitle}
              </p>
            </div>
          ) : dateFlags.isAfterChristmas ? (
            <div style={{ padding: "0.35rem 0" }}>
              <div
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "var(--fs-md)",
                  fontWeight: 600,
                  color: "var(--gold)",
                  marginBottom: "0.35rem",
                }}
              >
                {christmas.countdownAfterTitle}
              </div>
              <p
                style={{
                  fontSize: "var(--fs-base)",
                  color: "var(--text-body)",
                  lineHeight: 1.6,
                }}
              >
                {christmas.countdownAfterSubtitle}
              </p>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "0.7rem",
              }}
            >
              {xmasCells.map((item) => (
                <div
                  key={item.label}
                  style={{
                    textAlign: "center",
                    padding: "0.8rem 0.45rem",
                    borderRadius: "16px",
                    background: "var(--glass-bg-cell)",
                    border: "1px solid var(--glass-border)",
                  }}
                >
                  <div
                    ref={item.ref}
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "var(--fs-lg)",
                      fontWeight: 600,
                      color: item.color,
                      lineHeight: 1.15,
                      marginBottom: "0.28rem",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {item.value}
                  </div>
                  <div
                    style={{
                      fontSize: "var(--fs-xs)",
                      color: "var(--text-muted)",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      fontWeight: 600,
                    }}
                  >
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
});

export default HeroCountdowns;
