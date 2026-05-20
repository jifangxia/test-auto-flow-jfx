import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.ecommerce}>
      <div className={styles.row}>
        <div className={styles.header}>
          <p className={styles.title}>Title</p>
          <div className={styles.ellipse160}>
            <img
              src="../image/mpb11qdc-ijnyfl6.svg"
              className={styles.iconChevronRightSlim}
            />
          </div>
        </div>
        <div className={styles.carousel}>
          <div className={styles.card}>
            <img src="../image/mpb11qdg-9jwqgwf.png" className={styles.image} />
            <div className={styles.info}>
              <p className={styles.brand}>Brand&nbsp;</p>
              <p className={styles.productName}>Product name</p>
              <p className={styles.a1099}>$10.99</p>
            </div>
          </div>
          <div className={styles.card}>
            <img src="../image/mpb11qdg-5ua85fn.png" className={styles.image} />
            <div className={styles.info}>
              <p className={styles.brand}>Brand&nbsp;</p>
              <p className={styles.productName}>Product name</p>
              <p className={styles.a1099}>$10.99</p>
            </div>
          </div>
          <div className={styles.card}>
            <img src="../image/mpb11qdg-9cu569c.png" className={styles.image} />
            <div className={styles.info}>
              <p className={styles.brand}>Brand&nbsp;</p>
              <p className={styles.productName}>Product name</p>
              <p className={styles.a1099}>$10.99</p>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.carousel2}>
        <img src="../image/mpb11qdg-2gtho47.png" className={styles.image2} />
        <img src="../image/mpb11qdg-0u1nrlw.png" className={styles.image2} />
        <img src="../image/mpb11qdg-sy98rum.png" className={styles.image2} />
        <img src="../image/mpb11qdg-0le7a0e.png" className={styles.image2} />
      </div>
      <div className={styles.pills}>
        <div className={styles.iconLabel}>
          <img
            src="../image/mpb11qdc-jclmo1d.svg"
            className={styles.iconFavorite}
          />
          <p className={styles.label}>Favorites</p>
        </div>
        <div className={styles.iconLabel2}>
          <img
            src="../image/mpb11qdc-ksjfzvd.svg"
            className={styles.iconFavorite}
          />
          <p className={styles.label2}>History</p>
        </div>
        <div className={styles.iconLabel2}>
          <img
            src="../image/mpb11qdc-a5ge4a0.svg"
            className={styles.iconFavorite}
          />
          <p className={styles.label2}>Following</p>
        </div>
        <div className={styles.iconLabel2}>
          <img
            src="../image/mpb11qdc-zpybxuo.svg"
            className={styles.iconFavorite}
          />
          <p className={styles.label2}>Orders</p>
        </div>
      </div>
      <div className={styles.statusBar}>
        <div className={styles.autoWrapper}>
          <img src="../image/mpb11qdd-9pdy0s4.svg" className={styles.time} />
          <img src="../image/mpb11qdc-cga414w.svg" className={styles.rightSide} />
        </div>
        <div className={styles.search2}>
          <img src="../image/mpb11qdc-4f229lj.svg" className={styles.search} />
          <p className={styles.label3}>Search</p>
        </div>
        <div className={styles.banner}>
          <p className={styles.bannerTitle}>Banner title</p>
          <div className={styles.pagination}>
            <div className={styles.selected} />
            <div className={styles.default} />
            <div className={styles.default} />
            <div className={styles.default} />
            <div className={styles.default} />
          </div>
        </div>
        <div className={styles.row2}>
          <div className={styles.header}>
            <p className={styles.title}>Title</p>
            <div className={styles.ellipse160}>
              <img
                src="../image/mpb11qdc-ijnyfl6.svg"
                className={styles.iconChevronRightSlim}
              />
            </div>
          </div>
          <div className={styles.carousel3}>
            <div className={styles.item}>
              <img src="../image/mpb11qdg-7yl3whj.png" className={styles.image3} />
              <p className={styles.title2}>Title</p>
            </div>
            <div className={styles.item}>
              <img src="../image/mpb11qdg-8820n83.png" className={styles.image3} />
              <p className={styles.title2}>Title</p>
            </div>
            <div className={styles.item}>
              <img src="../image/mpb11qdg-5mr3k5j.png" className={styles.image3} />
              <p className={styles.title2}>Title</p>
            </div>
            <div className={styles.item}>
              <img src="../image/mpb11qdg-u0cotd4.png" className={styles.image3} />
              <p className={styles.title2}>Title</p>
            </div>
          </div>
        </div>
        <div className={styles.tabBar}>
          <div className={styles.tabs}>
            <div className={styles.tabBarItem}>
              <img src="../image/mpb11qdc-g6kaakg.svg" className={styles.search} />
            </div>
            <div className={styles.tabBarItem2}>
              <img src="../image/mpb11qdc-afw56zj.svg" className={styles.search} />
            </div>
            <div className={styles.tabBarItem3}>
              <img src="../image/mpb11qdc-w32qlpg.svg" className={styles.search} />
            </div>
            <div className={styles.tabBarItem4}>
              <img src="../image/mpb11qdc-rze7mbt.svg" className={styles.search} />
            </div>
            <div className={styles.tabBarItem5}>
              <img src="../image/mpb11qdc-lm8zj0t.svg" className={styles.search} />
            </div>
          </div>
          <div className={styles.homeIndicator2}>
            <div className={styles.homeIndicator} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Component;
