import './styles/feedbacks.css';

export default function Feedbacks() {
  return (
    <section className="reviews section">
      <h3 className="reviews__title h3-header h-header">Testimonials</h3>

      <div className="reviews__list">

        <div className="reviews__item">
          <img className="reviews__image" src="/images/revier2.png" alt="review" />
          <span className="review__name">Marina</span>
          <img className="reviews__stars-mac" src="/images/stars.png" alt="rating" />

          <p className="review__feedback">
            I came during a very difficult period when everything felt like it was falling apart.
            Pedro didn’t just answer my questions — she helped me see things from a completely
            different perspective...
          </p>
        </div>

        <div className="reviews__item">
          <img className="reviews__image" src="/images/revier3.png" alt="review" />
          <span className="review__name">Anna</span>
          <img className="reviews__stars-mac" src="/images/stars.png" alt="rating" />

          <p className="review__feedback">
            Absolutely loved it 🤗🌹 I’ll be following the forecast and results closely ✨
          </p>
        </div>

        <div className="reviews__item">
          <img className="reviews__image" src="/images/revier1.png" alt="review" />
          <span className="review__name">Ekaterina</span>
          <img className="reviews__stars-mac" src="/images/stars.png" alt="rating" />

          <p className="review__feedback">
            Amazing consultation! I got answers to all my questions. Definitely coming back again! 🙏❤️
          </p>
        </div>

      </div>
    </section>
  );
}