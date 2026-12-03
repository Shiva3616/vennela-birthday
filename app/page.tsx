"use client";

import { useEffect, useRef, useState } from "react";
import {
  Heart,
  Mail,
  Gift,
  Music2,
  Play,
  Pause,
  Sparkles,
  Camera,
} from "lucide-react";

const NAME = "Vennela Patel";
const YOUR_NAME = "Shiva Kumar";
const BIRTHDAY = "2026-12-12T00:00:00";


const memories = [
  {
    image: "/images/birthday_image_1_teddy_bear.png",
    title: "A Beautiful Beginning",
    caption: "A little teddy bear filled with love.",
  },
  {
    image: "/images/birthday_image_2_cake.png",
    title: "Your Special Day",
    caption: "A sweet celebration made just for you.",
  },
  {
    image: "/images/birthday_image_3_romantic_sunset.png",
    title: "A Dreamy World",
    caption: "Beautiful moments under a magical sky.",
  },
  {
    image: "/images/birthday_image_4_roses.png",
    title: "Forever Memories",
    caption: "A thousand roses for someone special.",
  },
];


const reasons = [
  "Your beautiful smile makes every day brighter.",
  "You make ordinary moments feel special.",
  "Your happiness brings happiness to others.",
  "You have a beautiful heart.",
  "Your presence makes everything better.",
  "You inspire people around you.",
  "Your little things make you unique.",
  "You deserve all the happiness in the world.",
  "Simply because you are my favourite girl.",
];

export default function Home() {
  const [letter, setLetter] = useState(false);
  const [surprise, setSurprise] = useState(false);
  const [playing, setPlaying] = useState(false);

  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Birthday countdown
  useEffect(() => {
    const updateCountdown = () => {
      const difference =
        new Date(BIRTHDAY).getTime() - Date.now();

      const remaining = Math.max(0, difference);

      setCountdown({
        days: Math.floor(remaining / 86400000),
        hours: Math.floor((remaining / 3600000) % 24),
        minutes: Math.floor((remaining / 60000) % 60),
        seconds: Math.floor((remaining / 1000) % 60),
      });
    };

    updateCountdown();

    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  // Music setup
  useEffect(() => {
    const audio = new Audio("/music/our-song.mp3");

    audio.loop = true;
    audio.volume = 0.45;

    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Music play and pause
  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        alert(
          "Please add your music file to public/music/our-song.mp3"
        );
      }
    }
  };

  // Smooth scrolling
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main>

      {/* Floating Hearts */}
      <div className="hearts" aria-hidden="true">
        {Array.from({ length: 15 }).map((_, i) => (
          <span key={i}>♥</span>
        ))}
      </div>

      {/* Music Button */}
      <button
        className="music"
        onClick={toggleMusic}
        aria-label={playing ? "Pause music" : "Play music"}
      >
        {playing ? <Pause /> : <Play />}
        {playing ? "Pause Music" : "Play Our Song"}
        <Music2 size={17} />
      </button>

      {/* Welcome Section */}
      <section className="hero" id="home">

        <div className="hero-inner">

          <span className="tag">
            ✨ A SPECIAL SURPRISE FOR YOU ✨
          </span>

          <div className="heart-icon">♥</div>

          <p className="subtitle">
            Happy Birthday, My Favourite Girl
          </p>

          <h1>
            Dear
            <br />
            <span>{NAME}</span>
          </h1>

          <p className="intro">
            Someone special deserves something beautiful.
            This little world is created just for you,
            filled with happiness, smiles and beautiful wishes.
          </p>

          <button
            className="main-button"
            onClick={() => scrollTo("letter")}
          >
            Open Your Surprise ♥
          </button>

          <p className="scroll">
            SCROLL TO EXPLORE ↓
          </p>

        </div>

      </section>

      {/* Countdown */}
      <section className="section">

        <span className="tag">
          A VERY SPECIAL DAY
        </span>

        <h2>Counting Every Moment ♡</h2>

        <p>
          Every second brings us closer to your celebration.
        </p>

        <div className="countdown">

          {[
            ["Days", countdown.days],
            ["Hours", countdown.hours],
            ["Minutes", countdown.minutes],
            ["Seconds", countdown.seconds],
          ].map(([label, value]) => (

            <div className="time" key={label}>
              <strong>
                {String(value).padStart(2, "0")}
              </strong>

              <span>{label}</span>
            </div>

          ))}

        </div>

      </section>

      {/* Love Letter */}
      <section className="section letter" id="letter">

        <span className="tag">
          A LITTLE MESSAGE FOR YOU
        </span>

        <h2>A Special Letter 💌</h2>

        <div className="paper">

          {!letter ? (

            <>
              <Mail size={55} />

              <h3>To My Favourite Girl</h3>

              <p>
                I have something special to share with you...
              </p>

              <button
                className="main-button"
                onClick={() => setLetter(true)}
              >
                Open My Letter ❤️
              </button>
            </>

          ) : (

            <div className="letter-text">

              <h3>My Favourite Girl ❤️</h3>

              <p>
                Happy Birthday, Vennela!
              </p>

              <p>
                Today is all about you and the beautiful
                person you are. Your smile makes my days
                brighter, and your happiness always brings
                a smile to my face.
              </p>

              <p>
                I wish you endless happiness, beautiful
                memories, success, and everything your
                heart wishes for.
              </p>

              <p>
                Keep smiling, keep shining, and never
                forget how special you are.
              </p>

              <p>
                May this new year of your life bring you
                countless opportunities, unforgettable
                moments and beautiful surprises.
              </p>

              <p>
                Enjoy your special day to the fullest.
                You deserve all the happiness in the world!
              </p>

              <p className="signature">
                Always cheering for you,
                <br />
                {YOUR_NAME} ❤️
              </p>

              <button
                className="text-button"
                onClick={() => setLetter(false)}
              >
                Close Letter
              </button>

            </div>

          )}

        </div>

      </section>

      {/* Photo Memories */}
      <section className="section memories" id="memories">

        <span className="tag">
          LITTLE MOMENTS
        </span>

        <h2>Beautiful Memories 📸</h2>

        <p>
          A collection of dreamy moments and beautiful feelings.
        </p>

        <div className="gallery">

          {memories.map((memory, index) => (

            <article className="photo" key={memory.image}>

              <div className="photo-image">

                <img
                  src={memory.image}
                  alt={memory.title}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div className="photo-placeholder">
                  <Camera size={32} />
                  <span>Memory {index + 1}</span>
                </div>

              </div>

              <h3>{memory.title}</h3>

              <p>{memory.caption}</p>

            </article>

          ))}

        </div>

      </section>

      {/* Reasons */}
      <section className="section reasons" id="reasons">

        <span className="tag">
          A MILLION LITTLE REASONS
        </span>

        <h2>Why You Are Special ❤️</h2>

        <p>
          A few beautiful reasons to celebrate you.
        </p>

        <div className="reason-grid">

          {reasons.map((reason, index) => (

            <article className="reason" key={reason}>

              <Heart
                fill="currentColor"
                size={27}
              />

              <span>
                REASON {index + 1}
              </span>

              <p>{reason}</p>

            </article>

          ))}

        </div>

      </section>

      {/* Final Surprise */}
      <section className="section final" id="surprise">

        <Gift size={65} />

        <span className="tag">
          ONE LAST SURPRISE
        </span>

        <h2>
          A Little Something
          <br />
          Just For You...
        </h2>

        <p>
          There is one final message waiting for you.
        </p>

        <button
          className="main-button"
          onClick={() => setSurprise(true)}
        >
          Reveal Your Surprise ✨
        </button>

        {surprise && (

          <div className="reveal">

            <div className="big-heart">
              ❤️
            </div>

            <h3>
              YOU ARE MY FAVOURITE GIRL!
            </h3>

            <p>
              May your smile never fade and may every
              beautiful dream become reality.
            </p>

            <h3>
              Happy Birthday, Vennela!
            </h3>

            <p>
              Wishing you a wonderful year filled with
              happiness, success and unforgettable moments.
            </p>

            <p className="signature">
              With best wishes,
              <br />
              Shiva Kumar ❤️
            </p>

          </div>

        )}

      </section>

      {/* Footer */}
      <footer>

        <Heart fill="currentColor" />

        <h3>
          Made With Love For {NAME}
        </h3>

        <p>
          A little birthday surprise from {YOUR_NAME}.
        </p>

        <span>
          Keep Smiling. Keep Shining. ✨
        </span>

      </footer>

    </main>
  );
}
