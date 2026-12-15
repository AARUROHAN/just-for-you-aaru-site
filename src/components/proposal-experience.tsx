"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { galleryMemories, loveJourney, proposalCopy } from "@/content/proposal-content";

function HeartMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.4 8.5c0 5-8.4 10-8.4 10S3.6 13.5 3.6 8.5A4.5 4.5 0 0 1 12 6.1a4.5 4.5 0 0 1 8.4 2.4Z" fill="currentColor" />
    </svg>
  );
}

function HeroSweetheart() {
  return (
    <svg className="hero-sweetheart-art" viewBox="0 0 330 260" role="img" aria-label="A little rosy character holding a heart">
      <defs>
        <linearGradient id="sweetheartBody" x1="80" y1="70" x2="250" y2="240" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFF5F1" />
          <stop offset="1" stopColor="#F4C9D5" />
        </linearGradient>
        <linearGradient id="sweetheartHeart" x1="145" y1="100" x2="190" y2="162" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5A7B9" />
          <stop offset="1" stopColor="#C94D70" />
        </linearGradient>
        <filter id="sweetheartShadow" x="45" y="40" width="250" height="230" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>
      <ellipse cx="165" cy="224" rx="88" ry="15" fill="#B97990" opacity=".15" filter="url(#sweetheartShadow)" />
      <path d="M75 104c-21-27-47-13-39 13 7 22 30 29 47 20M255 104c21-27 47-13 39 13-7 22-30 29-47 20" fill="#F5D7DD" stroke="#DCA8B7" strokeWidth="5" strokeLinecap="round" />
      <path d="M80 146c0-56 34-96 85-96s85 40 85 96-34 80-85 80-85-24-85-80Z" fill="url(#sweetheartBody)" stroke="#DDAAB8" strokeWidth="3" />
      <ellipse cx="133" cy="137" rx="6" ry="8" fill="#64434C" />
      <ellipse cx="197" cy="137" rx="6" ry="8" fill="#64434C" />
      <ellipse cx="113" cy="154" rx="13" ry="7" fill="#EF9CAD" opacity=".55" />
      <ellipse cx="217" cy="154" rx="13" ry="7" fill="#EF9CAD" opacity=".55" />
      <path d="M151 161c8 10 20 10 28 0" stroke="#B45E75" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M165 177c-25-24-45-2-27 16l27 22 27-22c18-18-2-40-27-16Z" fill="url(#sweetheartHeart)" stroke="#C66D85" strokeWidth="2" />
      <path d="m153 187 8 8" stroke="#FFE9ED" strokeWidth="3" strokeLinecap="round" />
      <path d="M88 54c-7-12-20-13-24-4m180 1c5-13 20-17 27-5" stroke="#D4B17D" strokeWidth="3" strokeLinecap="round" fill="none" />
      <g fill="#D5AE78">
        <path d="m61 63 4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10Z" />
        <path d="m264 62 3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" />
        <circle cx="45" cy="170" r="3" />
        <circle cx="285" cy="171" r="3" />
      </g>
      <g fill="#E59EAE" opacity=".85">
        <path d="M47 112c-8-8-19 0-10 10l10 9 10-9c9-10-2-18-10-10Z" />
        <path d="M282 117c-6-6-15 0-8 8l8 7 8-7c7-8-2-14-8-8Z" />
      </g>
    </svg>
  );
}

function KneelingProposalArt() {
  return (
    <svg className="proposal-art" viewBox="0 0 760 540" role="img" aria-label="An illustrated proposal: a boy kneels on one knee and offers a ring to a girl in a moonlit garden">
      <defs>
        <linearGradient id="nightSky" x1="380" y1="0" x2="380" y2="540" gradientUnits="userSpaceOnUse">
          <stop stopColor="#292C54" />
          <stop offset=".56" stopColor="#604568" />
          <stop offset="1" stopColor="#D18D9B" />
        </linearGradient>
        <linearGradient id="moonGlow" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FFF9DE" />
          <stop offset="1" stopColor="#EBCB9B" />
        </linearGradient>
        <linearGradient id="boyCoat" x1="290" y1="300" x2="410" y2="440">
          <stop stopColor="#7894A5" />
          <stop offset="1" stopColor="#3F596D" />
        </linearGradient>
        <linearGradient id="girlDress" x1="505" y1="280" x2="630" y2="500">
          <stop stopColor="#F9E9E5" />
          <stop offset="1" stopColor="#DDA9B5" />
        </linearGradient>
        <filter id="sceneGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>
      <rect x="8" y="8" width="744" height="524" rx="34" fill="url(#nightSky)" />
      <circle cx="580" cy="104" r="72" fill="#FBE6C1" opacity=".12" filter="url(#sceneGlow)" />
      <circle cx="580" cy="104" r="43" fill="url(#moonGlow)" />
      <circle cx="564" cy="89" r="5" fill="#E7C68F" opacity=".4" />
      <circle cx="594" cy="113" r="7" fill="#E7C68F" opacity=".32" />
      <g fill="#FFF1D5">
        <path d="m123 68 5 13 13 5-13 5-5 13-5-13-13-5 13-5 5-13Z" />
        <path d="m420 77 4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10Z" />
        <path d="m680 205 3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" />
        <circle cx="214" cy="116" r="3" /><circle cx="344" cy="65" r="2.5" /><circle cx="480" cy="173" r="2" /><circle cx="662" cy="68" r="2.5" />
        <circle cx="79" cy="207" r="2.5" /><circle cx="390" cy="178" r="2" />
      </g>
      <path d="M9 382c104-48 194-29 275 7 75 33 155 32 230 2 89-35 157-35 238-2v133H9V382Z" fill="#39475C" opacity=".45" />
      <path d="M9 434c104-44 187-31 279 2 86 31 156 31 248 0 76-26 143-28 216-2v98H9v-98Z" fill="#30445A" opacity=".76" />
      <path d="M9 470c134-18 190-11 287 8 110 22 203 17 310-2 59-10 100-11 146-4v49H9v-51Z" fill="#24394B" />
      <g opacity=".7" fill="none" stroke="#E7C99D" strokeWidth="2">
        <path d="M73 324v-62m0 10 14-15m-14 36-12-13m12 29 16-13M685 344v-72m0 13 14-14m-14 33-13-13m13 30 16-13" />
        <path d="M73 262c-23-19-20-33-7-33 12 0 16 15 7 33Zm0 0c21-21 31-12 23 1-5 8-14 9-23-1ZM685 272c-20-16-17-29-5-28 11 0 13 13 5 28Zm0 0c19-19 28-10 21 2-5 8-13 8-21-2Z" fill="#E5BAC6" stroke="none" />
      </g>
      <g opacity=".78">
        <circle cx="136" cy="397" r="6" fill="#F2C4CE" /><circle cx="156" cy="416" r="4" fill="#E7C99D" />
        <circle cx="633" cy="413" r="6" fill="#F2C4CE" /><circle cx="654" cy="394" r="4" fill="#E7C99D" />
      </g>
      {/* The girl, standing with one hand reaching toward the ring. */}
      <path d="M561 270c-23 4-41 26-42 57-1 29 9 48 18 57l-25 111c36 16 93 16 130 0l-30-119c14-19 18-41 13-64-6-27-31-46-64-42Z" fill="url(#girlDress)" stroke="#F8E7E5" strokeWidth="3" />
      <path d="M537 280c-17-25-10-62 24-74 35-13 70 7 70 45 0 29-15 47-32 57l-8-35c-16-9-32-8-54 7Z" fill="#48354C" />
      <circle cx="570" cy="238" r="27" fill="#EBC0A9" />
      <path d="M545 230c7-31 41-39 64-18 11 10 15 27 9 42-10-15-21-22-37-24-12-1-24 2-36 11Z" fill="#4A354D" />
      <path d="M589 243c4 5 10 5 14 0" stroke="#87556A" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M546 305c-22 16-33 37-42 60l-37 15" stroke="#EBC0A9" strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M471 380l-22 7" stroke="#EBC0A9" strokeWidth="10" strokeLinecap="round" />
      <path d="M602 308c23 20 28 47 32 76" stroke="#EBC0A9" strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d="M554 459c-8 19-17 35-24 52m73-51c7 18 17 35 24 52" stroke="#EBC0A9" strokeWidth="8" strokeLinecap="round" />
      <path d="M546 318c12 28 44 39 78 15" stroke="#FFF8F0" strokeWidth="2" opacity=".7" fill="none" />
      {/* The boy kneeling clearly on one knee, holding out the ring. */}
      <circle cx="329" cy="272" r="31" fill="#E7B89E" />
      <path d="M298 267c2-35 48-49 67-20l-2 19c-9-8-20-11-31-10-14 1-23 7-34 11Z" fill="#3C3445" />
      <path d="M302 273c7 8 15 11 27 10" stroke="#8A5962" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M320 304c-18 7-33 24-40 49l-8 48c30 19 78 24 119 7l-9-63c-5-23-26-41-62-41Z" fill="url(#boyCoat)" stroke="#9CB2C0" strokeWidth="2.5" />
      <path d="m304 315 25 37 21-39" stroke="#DFE8E8" strokeWidth="3" fill="none" />
      <path d="M281 340c-23 20-31 38-38 57" stroke="#E7B89E" strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d="M245 397c20 3 36-3 49-15" stroke="#E7B89E" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M361 340c20 19 37 30 69 35l33 1" stroke="#E7B89E" strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d="M458 376c12 3 18 8 24 16" stroke="#E7B89E" strokeWidth="9" strokeLinecap="round" fill="none" />
      <rect x="479" y="378" width="23" height="7" rx="3.5" transform="rotate(-5 479 378)" fill="#E7B89E" />
      <path d="M306 401c-8 29-7 50 7 64 13 13 37 18 61 11l32-20c12-8 20-9 30-7 10 2 14 10 8 17-8 8-26 12-40 15l-53 28c-17 8-44 4-59-8-22-18-22-52-11-90Z" fill="#34485B" />
      <path d="M305 463c-17 12-31 18-48 17-15-1-26 4-30 13-2 6 4 11 13 11h88c15 0 22-10 17-19-7-13-24-18-40-22Z" fill="#252E42" />
      <path d="M378 474c10-3 21-3 29-1" stroke="#9CA8B5" strokeWidth="3" strokeLinecap="round" />
      <path d="M459 366c9-4 17-4 23 1" stroke="#E7B89E" strokeWidth="8" strokeLinecap="round" />
      {/* Open ring box and a tiny glowing ring. */}
      <path d="m473 349 23-3 15 12-23 5-15-14Z" fill="#B85F78" stroke="#F2C6CE" strokeWidth="2" />
      <path d="m473 349 2-13 22-5 14 15" fill="#F4C7CF" stroke="#F6DDE0" strokeWidth="2" />
      <circle cx="489" cy="341" r="6" fill="none" stroke="#F8E4A8" strokeWidth="3" />
      <path d="m487 333 3-5 4 5" fill="none" stroke="#FFF6DC" strokeWidth="2" strokeLinecap="round" />
      <g fill="#F7DDA9" opacity=".95">
        <path d="m511 313 3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" />
        <circle cx="473" cy="319" r="3" /><circle cx="530" cy="359" r="2.5" />
      </g>
      <path d="M188 455c36-14 62-11 88 0m206 8c35-12 59-9 84 2" stroke="#E1B5A9" strokeWidth="2" strokeLinecap="round" opacity=".45" />
    </svg>
  );
}

function FloatingDetails() {
  return (
    <div className="floating-details" aria-hidden="true">
      {["♡", "✦", "·", "✧", "♡", "·", "✦"].map((symbol, index) => (
        <span className={"floating-detail floating-detail-" + (index + 1)} key={index}>{symbol}</span>
      ))}
    </div>
  );
}

function ConfettiCelebration() {
  return (
    <div className="celebration-sky" aria-hidden="true">
      {Array.from({ length: 54 }, (_, index) => (
        <span
          className={"celebration-piece piece-" + (index % 6)}
          key={index}
          style={{
            left: (((index * 37) % 97) + 1) + "%",
            animationDelay: ((index % 13) * 0.075) + "s",
            animationDuration: (2.9 + (index % 7) * 0.28) + "s"
          }}
        />
      ))}
      <span className="firework firework-one" />
      <span className="firework firework-two" />
      <span className="firework firework-three" />
    </div>
  );
}

export function ProposalExperience() {
  const reduceMotion = useReducedMotion() ?? false;
  const [letterOpened, setLetterOpened] = useState(false);
  const [answer, setAnswer] = useState<"yes" | "moment" | null>(null);
  const [selectedMemory, setSelectedMemory] = useState<string | null>(null);
  const [musicOn, setMusicOn] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioTimerRef = useRef<number | null>(null);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start"
    });
  };

  const openHeart = () => {
    setLetterOpened(true);
    window.setTimeout(() => scrollTo("journey"), reduceMotion ? 0 : 420);
  };

  const stopMusic = () => {
    if (audioTimerRef.current !== null) {
      window.clearInterval(audioTimerRef.current);
      audioTimerRef.current = null;
    }
    const context = audioContextRef.current;
    if (context) {
      void context.close();
      audioContextRef.current = null;
    }
    setMusicOn(false);
  };

  const startMusic = async () => {
    const AudioContextConstructor = window.AudioContext;
    const context = new AudioContextConstructor();
    audioContextRef.current = context;
    await context.resume();

    const chords = [
      [261.63, 329.63, 392.0],
      [293.66, 349.23, 440.0],
      [220.0, 261.63, 329.63],
      [246.94, 293.66, 369.99]
    ];
    let beat = 0;

    const playNote = (frequency: number, delay: number, duration: number) => {
      const oscillator = context.createOscillator();
      const volume = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      volume.gain.setValueAtTime(0.0001, context.currentTime + delay);
      volume.gain.exponentialRampToValueAtTime(0.018, context.currentTime + delay + 0.08);
      volume.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + delay + duration);
      oscillator.connect(volume);
      volume.connect(context.destination);
      oscillator.start(context.currentTime + delay);
      oscillator.stop(context.currentTime + delay + duration + 0.02);
    };

    const playChord = () => {
      const chord = chords[beat % chords.length];
      chord.forEach((frequency, index) => playNote(frequency, index * 0.055, 1.65));
      playNote(chord[0] * 2, 0.18, 1.1);
      beat += 1;
    };

    playChord();
    audioTimerRef.current = window.setInterval(playChord, 1750);
    setMusicOn(true);
  };

  const toggleMusic = async () => {
    if (musicOn) {
      stopMusic();
      return;
    }
    try {
      await startMusic();
    } catch {
      stopMusic();
    }
  };

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedMemory(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      if (audioTimerRef.current !== null) window.clearInterval(audioTimerRef.current);
      if (audioContextRef.current) void audioContextRef.current.close();
    };
  }, []);

  const activeMemory = galleryMemories.find((memory) => memory.id === selectedMemory);

  return (
    <main className="proposal-site">
      <div className="ambient-glow ambient-glow-one" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-two" aria-hidden="true" />

      <header className="proposal-header">
        <a className="brand-mark" href="#home" onClick={(event) => { event.preventDefault(); scrollTo("home"); }}>
          <span className="brand-heart">s<span>♡</span></span>
          <span>something from the heart</span>
        </a>
        <nav className="proposal-nav" aria-label="Main navigation">
          <a href="#home" onClick={(event) => { event.preventDefault(); scrollTo("home"); }}>A little hello</a>
          <a href="#journey" onClick={(event) => { event.preventDefault(); scrollTo("journey"); }}>My feelings</a>
          <a href="#memories" onClick={(event) => { event.preventDefault(); scrollTo("memories"); }}>Little moments</a>
          <a href="#proposal" onClick={(event) => { event.preventDefault(); scrollTo("proposal"); }}>The question</a>
        </nav>
        <button className={"music-toggle" + (musicOn ? " is-playing" : "")} type="button" onClick={toggleMusic} aria-pressed={musicOn} aria-label={musicOn ? "Turn romantic music off" : "Turn romantic music on"}>
          <span className="music-bars" aria-hidden="true"><i /><i /><i /><i /></span>
          <span>{musicOn ? "Music on" : "Music off"}</span>
        </button>
      </header>

      <section className="hero-stage section-anchor" id="home" aria-labelledby="hero-title">
        <FloatingDetails />
        <div className="hero-copy">
          <motion.div
            className="hero-kicker"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.7 }}
          >
            <span className="kicker-line" /> A LITTLE WORLD, MADE WITH LOVE <span className="kicker-line" />
          </motion.div>
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 0.08 }}
          >
            Heyyy, Truchuu <span>Babyy! <HeartMark className="headline-heart" /></span>
          </motion.h1>
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.3 }}
          >
            It&apos;s Sandeep. I have something special to tell you...
          </motion.p>
        </div>

        <motion.div
          className={"hero-envelope-wrap" + (letterOpened ? " is-open" : "")}
          initial={{ opacity: 0, y: reduceMotion ? 0 : 28, scale: reduceMotion ? 1 : 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroSweetheart />
          <div className="envelope-scene" aria-hidden="true">
            <div className="envelope-aura" />
            <div className="envelope-shadow" />
            <div className="envelope">
              <div className="envelope-letter">
                <span>A little note</span>
                <strong>for you</strong>
                <HeartMark />
              </div>
              <div className="envelope-back" />
              <div className="envelope-front" />
              <div className="envelope-flap" />
              <div className="envelope-seal"><HeartMark /></div>
            </div>
            <span className="envelope-spark envelope-spark-one">✧</span>
            <span className="envelope-spark envelope-spark-two">✦</span>
            <span className="envelope-spark envelope-spark-three">·</span>
          </div>
        </motion.div>

        <motion.button
          className="button-primary hero-open-button"
          type="button"
          onClick={openHeart}
          whileHover={reduceMotion ? undefined : { y: -3, scale: 1.025 }}
          whileTap={reduceMotion ? undefined : { scale: 0.975 }}
        >
          Open my heart <span>♡</span>
        </motion.button>
        <p className="hero-whisper">A little something, made just for you.</p>
        <button className="scroll-indicator" type="button" onClick={() => scrollTo("journey")} aria-label="Scroll to the love story">
          <span>there&apos;s a little story waiting</span><i>↓</i>
        </button>
      </section>

      <section className="journey-section section-anchor" id="journey" aria-labelledby="journey-title">
        <div className="section-intro">
          <span className="section-eyebrow">A FEW THINGS I WANT YOU TO KNOW</span>
          <h2 id="journey-title">A little journey <em>of us.</em></h2>
          <p>Some feelings deserve more than a passing mention.</p>
        </div>
        <div className="journey-list">
          {loveJourney.map((story, index) => (
            <motion.article
              className={"story-card story-" + story.accent}
              key={story.number}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 34, rotate: reduceMotion ? 0 : (index % 2 === 0 ? -1 : 1) }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: reduceMotion ? 0 : 0.68, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="story-topline">
                <span className="story-number">{story.number}</span>
                <span className="story-eyebrow">{story.eyebrow}</span>
                <span className={"story-doodle doodle-" + story.doodle} aria-hidden="true">
                  {story.doodle === "flower" ? "✿" : story.doodle === "stars" ? "✧" : story.doodle === "moon" ? "☾" : "♡"}
                </span>
              </div>
              <h3>{story.title}</h3>
              <div className="story-copy">
                {story.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}
              </div>
              <div className="story-bottomline"><span /> <HeartMark /> <span /></div>
            </motion.article>
          ))}
        </div>
        <div className="journey-signoff">
          <span>and there&apos;s one more thing...</span>
          <button type="button" onClick={() => scrollTo("memories")}>Keep going <span>↓</span></button>
        </div>
      </section>

      <section className="gallery-section section-anchor" id="memories" aria-labelledby="gallery-title">
        <div className="gallery-heading">
          <div>
            <span className="section-eyebrow">LITTLE THINGS, BIG FEELINGS</span>
            <h2 id="gallery-title">Little Moments, <em>Endless Love</em> <span>♡</span></h2>
            <p>A few empty frames, waiting for the moments that belong to your story.</p>
          </div>
          <span className="gallery-stamp" aria-hidden="true">LOVE<br />NOTES<br /><b>♥</b></span>
        </div>

        <div className="memory-grid">
          {galleryMemories.map((memory, index) => (
            <motion.button
              className={"memory-card memory-card-" + (index + 1)}
              key={memory.id}
              type="button"
              onClick={() => setSelectedMemory(memory.id)}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 22, rotate: reduceMotion ? 0 : (index % 2 === 0 ? -2 : 2) }}
              whileInView={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -1.4 : 1.4 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : index * 0.07 }}
              whileHover={reduceMotion ? undefined : { y: -8, rotate: 0, scale: 1.025 }}
              whileTap={reduceMotion ? undefined : { scale: 0.985 }}
              aria-label={"Open gallery card: " + memory.caption}
            >
              <span className={"memory-art art-" + memory.artwork}>
                {memory.image ? (
                  <Image src={memory.image} alt={memory.alt} width={900} height={1100} sizes="(max-width: 700px) 80vw, 38vw" />
                ) : (
                  <span className="memory-placeholder-art" aria-hidden="true">
                    <i className="art-sun" /><i className="art-hill art-hill-one" /><i className="art-hill art-hill-two" />
                    <i className="art-flower art-flower-one">✿</i><i className="art-flower art-flower-two">✿</i>
                    <i className="art-spark art-spark-one">✦</i><i className="art-spark art-spark-two">✧</i>
                    <b>YOUR PHOTO<br />GOES HERE</b>
                  </span>
                )}
                <span className="memory-zoom" aria-hidden="true">↗</span>
              </span>
              <span className="memory-caption">{memory.caption}</span>
              <span className="memory-note">{memory.note}</span>
            </motion.button>
          ))}
        </div>
        <p className="gallery-footnote"><span>✧</span> No made-up memories. Just room for yours. <span>✧</span></p>
      </section>

      <section className="proposal-section section-anchor" id="proposal" aria-labelledby="proposal-title">
        <div className="proposal-stars" aria-hidden="true">
          {Array.from({ length: 25 }, (_, index) => (
            <span key={index} style={{ left: (((index * 43) % 94) + 3) + "%", top: (((index * 31) % 82) + 5) + "%", animationDelay: ((index % 8) * -0.55) + "s" }}>✦</span>
          ))}
        </div>
        <div className="proposal-intro">
          <span className="proposal-eyebrow">THE PART I&apos;VE BEEN SAVING FOR LAST</span>
          <h2 id="proposal-title">One question. <em>One heart.</em></h2>
          <p>Take a breath, my favourite human. This is from the heart.</p>
        </div>

        <motion.div
          className="proposal-scene-frame"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 30, scale: reduceMotion ? 1 : 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: reduceMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="scene-glow" aria-hidden="true" />
          <KneelingProposalArt />
          <span className="scene-caption">under a sky full of wishes ✧</span>
        </motion.div>

        <motion.div
          className="proposal-question"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 0.16 }}
        >
          <span className="question-overline">FROM SANDEEP, WITH ALL MY HEART</span>
          <h3>{proposalCopy.proposalQuestion}</h3>
          <p>{proposalCopy.proposalSubtext}</p>
        </motion.div>

        <div className="proposal-actions">
          <motion.button
            className="button-primary yes-button"
            type="button"
            onClick={() => setAnswer("yes")}
            whileHover={reduceMotion ? undefined : { y: -4, scale: 1.035 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          >
            YES! A thousand times YES! <span>❤️</span>
          </motion.button>
          <motion.button
            className="button-soft moment-button"
            type="button"
            onClick={() => setAnswer("moment")}
            whileHover={reduceMotion ? undefined : { y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          >
            I need a moment <span>🥺</span>
          </motion.button>
        </div>

        <AnimatePresence mode="wait">
          {answer === "yes" ? (
            <motion.div
              className="answer-card answer-yes"
              key="yes"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 22, scale: reduceMotion ? 1 : 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
            >
              <ConfettiCelebration />
              <span className="answer-sparkle">✧</span>
              <span className="answer-kicker">A LITTLE FOREVER STARTS HERE</span>
              <h4>{proposalCopy.yesTitle}</h4>
              <p>{proposalCopy.yesMessage}</p>
              <span className="answer-signoff">Sandeep <HeartMark /></span>
            </motion.div>
          ) : answer === "moment" ? (
            <motion.div
              className="answer-card answer-moment"
              key="moment"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: reduceMotion ? 0 : 0.4 }}
              aria-live="polite"
            >
              <span className="answer-sparkle">☾</span>
              <h4>{proposalCopy.waitMessage}</h4>
              <p>There&apos;s no rush, no pressure, and no wrong answer. Thank you for being honest with me.</p>
              <button type="button" className="try-again-link" onClick={() => setAnswer(null)}>Back to the question <span>♡</span></button>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <footer className="proposal-footer">
          <span>made with a whole lot of love</span>
          <HeartMark />
          <span>just for Truchuu Baby</span>
        </footer>
      </section>

      <AnimatePresence>
        {activeMemory ? (
          <motion.div
            className="memory-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeMemory.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
          >
            <motion.div
              className="lightbox-card"
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.94, y: reduceMotion ? 0 : 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button className="lightbox-close" type="button" onClick={() => setSelectedMemory(null)} aria-label="Close photo preview">×</button>
              {activeMemory.image ? (
                <Image src={activeMemory.image} alt={activeMemory.alt} width={900} height={1100} sizes="(max-width: 700px) 90vw, 520px" />
              ) : (
                <div className={"lightbox-art art-" + activeMemory.artwork}>
                  <span className="lightbox-heart">♡</span>
                  <span className="lightbox-label">YOUR PHOTO GOES HERE</span>
                  <span className="lightbox-note">A real memory, when you&apos;re ready.</span>
                </div>
              )}
              <h3>{activeMemory.caption}</h3>
              <p>{activeMemory.note}</p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
