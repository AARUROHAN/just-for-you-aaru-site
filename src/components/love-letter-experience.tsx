"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { birthdayDate, loveLetter } from "@/content/love-letter";

const floatingDetails = [
  { symbol: "♡", className: "float-one" },
  { symbol: "✧", className: "float-two" },
  { symbol: "·", className: "float-three" },
  { symbol: "♡", className: "float-four" },
  { symbol: "✦", className: "float-five" },
  { symbol: "·", className: "float-six" }
];

const letterContainer = {
  hidden: {},
  visible: (reduceMotion: boolean) => ({
    transition: {
      staggerChildren: reduceMotion ? 0 : 0.12,
      delayChildren: reduceMotion ? 0 : 0.08
    }
  })
};

const letterParagraph = {
  hidden: { opacity: 0, y: 12 },
  visible: (reduceMotion: boolean) => ({
    opacity: 1,
    y: 0,
    transition: { duration: reduceMotion ? 0 : 0.42, ease: "easeOut" as const }
  })
};

function TinyHeart({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M20.8 8.8c0 5.1-8.8 10.2-8.8 10.2S3.2 13.9 3.2 8.8A4.7 4.7 0 0 1 12 6.3a4.7 4.7 0 0 1 8.8 2.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function FlowerDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 112 128"
      fill="none"
    >
      <path
        d="M55 118c3-21 1-35-5-52"
        stroke="#8C9B79"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M52 94c-14-12-24-9-28-3 11 9 20 10 28 3Z"
        fill="#A9B99A"
      />
      <path
        d="M53 105c11-13 22-14 29-7-10 11-20 13-29 7Z"
        fill="#B9C6A9"
      />
      <g transform="translate(48 40)">
        <ellipse cx="0" cy="-15" rx="8.5" ry="13" fill="#EBC5D0" />
        <ellipse cx="14" cy="-5" rx="8.5" ry="13" transform="rotate(68 14 -5)" fill="#F0D3DA" />
        <ellipse cx="9" cy="12" rx="8.5" ry="13" transform="rotate(140 9 12)" fill="#EBC5D0" />
        <ellipse cx="-9" cy="12" rx="8.5" ry="13" transform="rotate(220 -9 12)" fill="#F0D3DA" />
        <ellipse cx="-14" cy="-5" rx="8.5" ry="13" transform="rotate(292 -14 -5)" fill="#EBC5D0" />
        <circle r="6.5" fill="#D6AA69" />
        <circle cx="-2" cy="-2" r="1" fill="#F8E6C8" />
        <circle cx="2.5" cy="1.5" r="1" fill="#F8E6C8" />
      </g>
    </svg>
  );
}

function Envelope({ isOpen }: { isOpen: boolean }) {
  return (
    <div
      className={`envelope-scene${isOpen ? " is-open" : ""}`}
      aria-label={isOpen ? "An opened envelope" : "A sealed envelope with a heart"}
      role="img"
    >
      <div className="envelope-aura" aria-hidden="true" />
      <div className="envelope-shadow" />
      <div className="envelope">
        <div className="envelope-back" />
        <div className="envelope-note">
          <span className="note-kicker">A little note</span>
          <span className="note-name">for Aaru</span>
          <TinyHeart className="note-heart" />
          <span className="note-handwritten">sealed with a kiss</span>
        </div>
        <div className="envelope-front" />
        <div className="envelope-flap" />
        <div className="envelope-seal">
          <TinyHeart />
          <span className="seal-glint" aria-hidden="true">✧</span>
        </div>
      </div>
      <div className="envelope-particles" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <span className={`envelope-particle particle-${index + 1}`} key={index}>
            {index % 3 === 0 ? "✦" : "·"}
          </span>
        ))}
      </div>
      <span className="envelope-glimmer glimmer-left">✧</span>
      <span className="envelope-glimmer glimmer-right">✦</span>
    </div>
  );
}

function FloatingDecor() {
  return (
    <div className="floating-decor" aria-hidden="true">
      {floatingDetails.map((detail) => (
        <span key={detail.className} className={detail.className}>
          {detail.symbol}
        </span>
      ))}
    </div>
  );
}

function HugBurst({ count }: { count: number }) {
  return (
    <AnimatePresence mode="wait">
      {count > 0 ? (
        <motion.div
          className="hug-burst"
          key={count}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-hidden="true"
        >
          {Array.from({ length: 23 }, (_, index) => {
            const spread = (index - 11) * 14;
            const lift = 118 + ((index * 31) % 104);
            const drift = ((index % 3) - 1) * 22;
            return (
              <motion.span
                className={`burst-heart burst-tone-${index % 4}${index % 5 === 0 ? " burst-sparkle" : ""}`}
                key={`${count}-${index}`}
                style={{ left: `calc(50% + ${spread}px)` }}
                initial={{ y: 10, x: 0, opacity: 0, scale: 0.35, rotate: -18 }}
                animate={{
                  y: -lift,
                  x: spread * 0.18 + drift,
                  opacity: [0, 1, 0.92, 0],
                  scale: [0.35, 1.12, 0.82],
                  rotate: index % 2 === 0 ? 24 : -24
                }}
                transition={{
                  duration: 1.8 + (index % 5) * 0.13,
                  ease: [0.18, 0.78, 0.25, 1],
                  delay: (index % 7) * 0.045
                }}
              >
                {index % 5 === 0 ? "✧" : index % 3 === 0 ? "♡" : "♥"}
              </motion.span>
            );
          })}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function LoveLetterExperience() {
  const reduceMotion = useReducedMotion() ?? false;
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [hugCount, setHugCount] = useState(0);

  const openSurprise = () => {
    setEnvelopeOpened(true);
    window.setTimeout(
      () => {
        document.getElementById("letter")?.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start"
        });
      },
      reduceMotion ? 0 : 380
    );
  };

  const goTo = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start"
    });
  };

  return (
    <main className="site-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="site-header">
        <a
          className="wordmark"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            goTo("home");
          }}
          aria-label="Just for you, Aaru — back to the beginning"
        >
          <span className="wordmark-mark">a.</span>
          <span className="wordmark-copy">a little world for aaru</span>
        </a>

        <nav className="glass-nav" aria-label="Main navigation">
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              goTo("home");
            }}
          >
            A little world
          </a>
          <a
            href="#letter"
            onClick={(event) => {
              event.preventDefault();
              goTo("letter");
            }}
          >
            Your letter
          </a>
          <a
            href="#birthday"
            onClick={(event) => {
              event.preventDefault();
              goTo("birthday");
            }}
          >
            Birthday
          </a>
        </nav>
      </header>

      <section className="hero-section section-anchor" id="home" aria-labelledby="hero-title">
        <FloatingDecor />
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="eyebrow hero-eyebrow">
            <span className="eyebrow-line" />
            A LITTLE WORLD, MADE WITH LOVE
            <span className="eyebrow-line" />
          </div>

          <h1 id="hero-title">
            Hey, My Baby <span className="headline-heart">♥</span>
          </h1>
          <p className="hero-subtitle">I made a little something just for you.</p>

          <div className="envelope-wrap">
            <Envelope isOpen={envelopeOpened} />
          </div>

          <motion.button
            className="primary-button hero-button"
            type="button"
            onClick={openSurprise}
            whileHover={reduceMotion ? undefined : { y: -3, scale: 1.015 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          >
            Open your surprise <span aria-hidden="true">♡</span>
          </motion.button>
          <p className="hero-footnote">A small note from my heart to yours.</p>
        </motion.div>

        <a
          className="scroll-cue"
          href="#letter"
          onClick={(event) => {
            event.preventDefault();
            goTo("letter");
          }}
        >
          <span>there&apos;s a little letter waiting</span>
          <span className="scroll-cue-arrow" aria-hidden="true">↓</span>
        </a>
      </section>

      <section className="letter-section section-anchor" id="letter" aria-labelledby="letter-title">
        <div className="section-heading">
          <span className="section-kicker">SECTION 02 · A NOTE FROM THE HEART</span>
          <h2 id="letter-title">A letter from Rohan</h2>
          <p>Some things are just better when they&apos;re written down.</p>
        </div>

        <motion.article
          className="letter-paper"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 26, rotate: 0.35 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: reduceMotion ? 0 : 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="paper-topline">
            <span className="paper-stamp">JUST FOR YOU</span>
            <span className="paper-date">WITH LOVE, ALWAYS</span>
          </div>
          <div className="paper-rule" />

          <motion.div
            className="letter-copy"
            variants={letterContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            custom={reduceMotion}
          >
            {loveLetter.map((paragraph, index) => (
              <motion.p
                className={index === loveLetter.length - 1 ? "letter-last-line" : ""}
                key={`letter-paragraph-${index + 1}`}
                variants={letterParagraph}
                custom={reduceMotion}
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>

          <div className="paper-signoff">
            <span className="signoff-rule" />
            <span>Rohan <span aria-hidden="true">♡</span></span>
          </div>
          <span className="paper-corner-flower" aria-hidden="true">✿</span>
        </motion.article>

        <div className="letter-afterthought">
          <span className="tiny-star" aria-hidden="true">✧</span>
          <span>Keep this little corner of the internet close.</span>
          <span className="tiny-star" aria-hidden="true">✧</span>
        </div>
      </section>

      <section
        className="birthday-section section-anchor"
        id="birthday"
        aria-labelledby="birthday-title"
      >
        <div className="birthday-orb orb-one" aria-hidden="true" />
        <div className="birthday-orb orb-two" aria-hidden="true" />
        <div className="birthday-halo" aria-hidden="true" />
        <div className="birthday-heart-drift" aria-hidden="true">
          {Array.from({ length: 7 }, (_, index) => (
            <span className={`drift-heart drift-heart-${index + 1}`} key={index}>
              {index % 2 === 0 ? "♡" : "✧"}
            </span>
          ))}
        </div>
        <div className="birthday-sparkle sparkle-one" aria-hidden="true">✦</div>
        <div className="birthday-sparkle sparkle-two" aria-hidden="true">✧</div>
        <div className="birthday-sparkle sparkle-three" aria-hidden="true">·</div>
        <div className="birthday-confetti" aria-hidden="true">
          {Array.from({ length: 22 }, (_, index) => (
            <span
              className={`confetti-piece confetti-tone-${index % 4} confetti-size-${index % 3}`}
              key={`confetti-${index}`}
              style={{
                left: `${4 + ((index * 29) % 92)}%`,
                animationDelay: `${(index % 8) * 0.58}s`,
                animationDuration: `${7.5 + (index % 5) * 0.8}s`
              }}
            />
          ))}
        </div>

        <motion.div
          className="birthday-content"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="birthday-flower flower-left"><FlowerDoodle /></div>
          <div className="birthday-flower flower-right"><FlowerDoodle /></div>
          <div className="birthday-top-spark" aria-hidden="true">✦</div>

          <span className="birthday-kicker">THE DAY MY FAVOURITE HUMAN ARRIVED</span>
          <div className="birthday-date-pill">
            <span className="date-dot" />
            {birthdayDate}
            <span className="date-dot" />
          </div>

          <h2 id="birthday-title">
            Happy Birthday,
            <span>My Baby <span className="birthday-heart">♥</span></span>
          </h2>
          <p className="birthday-note">
            May your day feel as lovely, warm and wonderful as you make my world.
          </p>

          <div className="birthday-divider"><span>✧</span></div>
          <p className="birthday-signoff">
            With all my love,
            <span>Rohan</span>
          </p>

          <div className="hug-area">
            <HugBurst count={hugCount} />
            <motion.button
              className="primary-button hug-button"
              type="button"
              onClick={() => setHugCount((count) => count + 1)}
              whileHover={reduceMotion ? undefined : { y: -3, scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              aria-label="One more hug"
            >
              One more hug? <span aria-hidden="true">🥺❤️</span>
            </motion.button>
            <AnimatePresence mode="wait">
              {hugCount > 0 ? (
                <motion.p
                  className="hug-response"
                  key={hugCount}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: reduceMotion ? 0 : 0.28 }}
                  aria-live="polite"
                >
                  {hugCount === 1
                    ? "A big, warm hug — wrapped up just for you. ❤️"
                    : "Another hug, and another, and a million more. ❤️"}
                </motion.p>
              ) : (
                <motion.p
                  className="hug-hint"
                  key="hug-hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  aria-hidden="true"
                >
                  tap for a little cloud of love
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <footer className="site-footer">
          made with a whole lot of love <span aria-hidden="true">♡</span> just for Aaru
        </footer>
      </section>
    </main>
  );
}
