export function ThankYou() {
  return (
    <section id="thankyou" className="section thankyou">
      <div className="thankyou__stars" aria-hidden />
      <div className="wrap thankyou__content">
        <p className="thankyou__fade" data-aos="fade-up">
          To all the incredible mothers in my life…
        </p>
        <p className="thankyou__main" data-aos="fade-up" data-aos-delay="120">
          Thank you for your sacrifices, strength, prayers, and endless love. This small website can never
          match what you have done for me… but it carries every ounce of gratitude from my heart.{" "}
          <span className="heart-inline">❤️</span>
        </p>
        <p className="thankyou__sig" id="thankyouSig" data-aos="fade-up" data-aos-delay="220">
          Made with endless love by your child <span className="heart-inline">❤️</span>
        </p>
      </div>
    </section>
  );
}
