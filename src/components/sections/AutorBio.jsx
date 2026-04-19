import './styles/autorBio.css';

export default function AutorBio() {
  return (
    <section className="bio section">
      <div className="bio__leftside-content">
        <h3 className="h3-header h-header">Pedro Pascal</h3>
        <h4 className="h4-header h-header bio__speciality">
          Psychology • Numbers • Vibes
        </h4>

        <img
          className="bio__autor-image"
          src="./images/pedro-pascal.png"
          alt="author"
        />

        <nav className="bio__contacts">
          <h4 className="h4-header h-header">Direct Telegram</h4>
          <ul className="bio__ul">
            <li>
              <a href="#" target="_blank">
                👉 @PedroPascal
              </a>
            </li>
          </ul>

          <h4 className="h4-header h-header">Numerology Channel</h4>
          <ul className="bio__ul">
            <li>
              <a href="https://t.me/vseprostocifri" target="_blank">
                👉 Numbers Made Simple | Pedro is Brilliant
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="bio__rightside-content quote">
        <span className="quote__bunk quote__bunk--top h1-header h-header">
          "
        </span>

        <p className="italic-text">
          Numbers are the hidden language of the universe — quietly embedded in
          the dates and events of your life. They reveal your strengths, your
          hidden talents, and the paths you didn’t even know existed.
        </p>

        <p className="italic-text">
          I help people decode these patterns using a mix of psychology,
          intuition, and just a little bit of cosmic curiosity. Together, we’ll
          figure out what forces shape your life — and how to turn them in your
          favor.
        </p>

        <span className="quote__bunk quote__bunk--bottom h1-header h-header">
          "
        </span>
      </div>
    </section>
  );
}