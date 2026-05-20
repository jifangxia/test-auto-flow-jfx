import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.navigation}>
      <p className={styles.worldPeas}>World Peas</p>
      <p className={styles.shop}>Shop</p>
      <p className={styles.newstand}>Newstand</p>
      <p className={styles.newstand}>Who we are</p>
      <p className={styles.newstand}>My profile</p>
      <div className={styles.cartButton}>
        <p className={styles.basket3}>Basket (3)</p>
      </div>
    </div>
  );
}

export default Component;
