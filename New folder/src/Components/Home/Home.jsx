import styles from './Home.module.css';

function Home() {
  return (
    <>
      <section className={styles.first}>
        <div className={styles.container}>
          <div className={styles.card}>
            <img src="img1/imgc1.jpg" alt="" />
          </div>
          <div className={styles.card}>
            <h2>Who we are?</h2>
            <p>
              We have been operating for over 30 years and are Members of The Federation of Master Builders. We work on projects big and small from small residential extensions to full house. We are so happy with this theme. Everyday it make our lives better.
              <ul>
                <li>We care about environment.</li>
                <li>We are trusted by hundreds of clients.</li>
                <li>Social media loves us!</li>
                <li>This list is super easy to create</li>
              </ul>
            </p>
          </div>
          <div className={styles.clr}></div>
        </div>
      </section>

      <section className={styles.first}>
        <div className={styles.container}>
          <div className={styles.card}>
            <h2>Our Location</h2>
            <p>
              We have been operating for over 30 years and are Members of The Federation of Master Builders. We work on projects big and small from small residential extensions to full house. We are so happy with this theme. Everyday it make our lives better. Story on projects big and small from small residential extensions to full house. We are so happy with this theme. Everyday it make our lives better.
            </p>
          </div>
          <div className={styles.card}>
            <img src="img1/imgc2.jpg" alt="" />
          </div>
          <div className={styles.clr}></div>
        </div>
      </section>

      <section className={styles.first}>
        <div className={styles.card}>
          <h2 className={styles.pa12}>Our Baking</h2>
          <p className={styles.pa12}>
            Learn more about them. We have worked truly hard to make them perfect for every use.
          </p>
        </div>

        <div className={styles.container}>
          <div className={styles.card1}>
            <img src="img1/img3.pg.jpg" alt="" />
            <h3>Superior Breads</h3>
            <p className={styles.pa12}>
              Proin interdum, ante ut sollicitudin commodo, tellus quam sagittis libero, at semper mauris velit a velit. Phasellus commodo turpis et lacinia posuere.
            </p>
          </div>

          <div className={styles.card1}>
            <img src="img1/img4.jpg" alt="" />
            <h3>Bagels</h3>
            <p className={styles.pa12}>
              Proin interdum, ante ut sollicitudin commodo, tellus quam sagittis libero, at semper mauris velit a velit. Phasellus commodo turpis et lacinia posuere.
            </p>
          </div>

          <div className={styles.card1}>
            <img src="img1/img5.jpg" alt="" />
            <h3>Cookies</h3>
            <p className={styles.pa12}>
              Proin interdum, ante ut sollicitudin commodo, tellus quam sagittis libero, at semper mauris velit a velit. Phasellus commodo turpis et lacinia posuere.
            </p>
          </div>

          <div className={styles.clr}></div>
        </div>
      </section>
    </>
  );
}

export default Home;
