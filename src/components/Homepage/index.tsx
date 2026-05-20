import styles from './index.module.scss';

const Homepage = () => {
  return (
    <div className={styles.homepage}>
      <div className={styles.header}>
        <p className={styles.worldPeas}>World Peas</p>
        <p className={styles.shop}>Shop</p>
        <p className={styles.newstand}>Newstand</p>
        <p className={styles.newstand}>Who we are</p>
        <p className={styles.newstand}>My profile</p>
        <div className={styles.cartButton}>
          <p className={styles.basket3}>Basket (3)</p>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.frame1}></div>
        <p className={styles.weReFarmersPurveyors3}>
          <span className={styles.weReFarmersPurveyors}>We’re&nbsp;</span>
          <span className={styles.weReFarmersPurveyors2}>farmers</span>
          <span className={styles.weReFarmersPurveyors}>,&nbsp;</span>
          <span className={styles.weReFarmersPurveyors2}>purveyors</span>
          <span className={styles.weReFarmersPurveyors}>, and&nbsp;</span>
          <span className={styles.weReFarmersPurveyors2}>eaters</span>
          <span className={styles.weReFarmersPurveyors}>
            &nbsp;of organically grown food.
          </span>
        </p>
        <div className={styles.button}>
          <p className={styles.browseOurShop}>Browse our shop</p>
        </div>
      </section>

      <section className={styles.believeSection}>
        <p className={styles.wHatwebelieve}>WHAT WE BELIEVE 啦啦啦</p>
        <p className={styles.weBelieveInProduceTa}>
          We believe in produce. Tasty produce. Produce like:
          <br />
          <br />
          Apples. Oranges. Limes. Lemons. Guavas. Carrots. Cucumbers. Jicamas.
          Cauliflowers. Brussels sprouts. Shallots. Japanese eggplants. Asparagus.
          Artichokes—Jerusalem artichokes, too. Radishes. Broccoli. Baby broccoli.
          Broccolini. Bok choy. Scallions. Ginger. Cherries. Raspberries. Cilantro.
          Parsley. Dill. <br />
          <br />
          What are we forgetting?
          <br />
          <br />
          Oh! Onions. Yams. Avocados. Lettuce. Arugula (to some, “rocket”). Persian
          cucumbers, in addition to aforementioned “normal” cucumbers. Artichokes.
          Zucchinis. Pumpkins. Squash (what some cultures call pumpkins). Sweet potatoes
          and potato-potatoes. Jackfruit. Monk fruit. Fruit of the Loom. Fruits of our
          labor (this website). Sorrel. Pineapple. Mango. Gooseberries. Blackberries.
          Tomatoes. Heirloom tomatoes. Beets. Chives. Corn. Endive. Escarole, which, we
          swear, we’re vendors of organic produce, but if you asked us to describe what
          escaroles are...
        </p>
      </section>

      <section className={styles.imageSection}>
        <div className={styles.mainContent}>
          <img
            src="/image/mpdgwqqt-5kdesvr.png"
            className={styles.stocksyTxp226F62B2AN}
            alt="Fresh vegetables"
          />
          <p className={styles.centralCaliforniaThe3}>
            <span className={styles.centralCaliforniaThe}>Central California</span>
            <span className={styles.centralCaliforniaThe2}>
              &nbsp;— The person who grew these was located in Central California and, er,
              hopefully very well-compensated.
            </span>
          </p>
        </div>
        <div className={styles.sideContent}>
          <img
            src="/image/mpdgwqqz-98hjqs3.png"
            className={styles.jonathanKemper1HHrdI}
            alt="Artistic produce arrangement"
          />
        </div>
      </section>
    </div>
  );
};

export default Homepage;
