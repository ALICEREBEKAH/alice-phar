import React from 'react';
import Billing from '../components/Billing';
import styles from '../styles/Sales.module.css';

const Sales = () => {
  return (
    <div className={styles.sales}>
      <header className={styles.header}>
        <h1>Billing & Sales</h1>
        <p>Create bills and manage sales transactions</p>
      </header>

      <section className={styles.billingSection}>
        <Billing />
      </section>
    </div>
  );
};

export default Sales;
