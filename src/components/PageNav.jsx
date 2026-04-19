import './styles/mainNav.css';

export default function MainNav() {
  return (
    <section className="main__nav-wrapper">

      <nav className="nav main__nav nav--main">
        <h2 className="nav__title iconed-title nav-main__title h-header h3-header">
          Explore the site
        </h2>

        <ul className="nav__list">
          <li>
            <a href="#chapter-1">
              Why is self-growth so hard?
            </a>
          </li>
          <li>
            <a href="#chapter-2">
              Who actually shapes your destiny?
            </a>
          </li>
          <li>
            <a href="#chapter-3">
              The Law of Attraction — why do we meet the wrong people?
            </a>
          </li>
        </ul>
      </nav>

      <nav className="nav main__nav nav--additional">
        <h2 className="nav__title iconed-title nav-additional__title h-header h3-header">
          Tools
        </h2>

        <ul className="nav__list">
          <li>
            <a href="#day-card">🎴 Daily Card</a>
          </li>
          <li>
            <a href="#psycho-alalyze">🎭 Personality Type Test</a>
          </li>
        </ul>
      </nav>

    </section>
  );
}