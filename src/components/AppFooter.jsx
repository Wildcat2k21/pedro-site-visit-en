import './styles/appFooter.css';

export default function AppFooter() {
  return (
    <footer className="footer">
      <div className="telegram-logo">
        <div className="telegram-logo__img"></div>
        <span className="telegram-logo__text">
          <a href="#" target="_blank">
            @Telegram Channel
          </a>
        </span>
      </div>
    </footer>
  );
}
