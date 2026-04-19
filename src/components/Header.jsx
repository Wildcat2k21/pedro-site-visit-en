import './styles/header.css';
import { useEffect, useRef } from 'react';
import Typed from 'typed.js';

const notices = [
  'Why is self-growth so hard?',
  'Why don’t people notice me?',
  'Do I even need self-development?',
  'I can’t clearly explain what I’m struggling with',
  'There are things I can’t talk about with anyone',
  'How do I get through a life crisis?',
  'Why isn’t life like in the movies?',
  'Why am I unlucky in relationships?',
  'I’m afraid of big life changes',
  'I want to be braver, but I feel uncertain',
  'Why does everyone else seem so successful?',
  'Why do I feel like I’m missing opportunities?',
  'Why is self-growth so hard?',
  'Who actually shapes your destiny?',
  'The Law of Attraction — why do we meet the wrong people?',
  '🎭 What personality type am I?',
  '🎴 Daily Card reading',
];

export default function Header() {
  const typedRef = useRef(null);
  const el = useRef(null);

  useEffect(() => {
    typedRef.current = new Typed(el.current, {
      strings: notices,
      typeSpeed: 40,
      backSpeed: 10,
      backDelay: 3000,
      loop: true,
      cursorChar: '|',
    });

    return () => typedRef.current.destroy();
  }, []);

  return (
    <header className="header">
      <div className="header__foreground"></div>

      <img
        className="header__lamps-image"
        src="./images/lamps.png"
        alt="header visual"
      />

      <div className="header__notice-wrapper">
        <h1 className="header__notice-main h-header h1-header">
          Discover
        </h1>

        <div className="header__notice-content">
          <span
            className="header__notice-info h-header h4-header"
            ref={el}
          ></span>
        </div>
      </div>
    </header>
  );
}