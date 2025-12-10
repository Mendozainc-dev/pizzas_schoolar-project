import "./PreFooter.css";

function PreFooter() {
  return (
    <section className="pre-footer" aria-labelledby="contact-info-title">
      <div>
        <h3 id="contact-info-title">Contáctanos</h3>
        <p>Redes sociales, teléfono y dirección física.</p>
      </div>
      <div className="pre-footer__grid">
        <article>
          <h4>Dirección</h4>
          <p>Calle 123, Guanajuato, México</p>
        </article>
        <article>
          <h4>Teléfono</h4>
          <p>+52 1 477 123 4567</p>
        </article>
        <article>
          <h4>Facebook</h4>
          <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
            facebook.com/pizzaschoolar
          </a>
        </article>
        <article>
          <h4>Instagram</h4>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
          >
            @pizzaschoolar
          </a>
        </article>
      </div>
    </section>
  );
}

export default PreFooter;
