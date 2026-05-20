import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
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
  );
}

export default Component;
