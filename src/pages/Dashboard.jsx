import React, { useContext } from 'react';
import { MedicineContext } from '../context/MedicineContext';
import AlertBanner from '../components/AlertBanner';
import StockTable from '../components/StockTable';
import styles from '../styles/Dashboard.module.css';

const Dashboard = () => {
  const {
    medicines,
    loading,
    getLowStockMedicines,
    getExpiringMedicines,
    getExpiredMedicines,
  } = useContext(MedicineContext);

  const lowStockMedicines = getLowStockMedicines();
  const expiringMedicines = getExpiringMedicines();
  const expiredMedicines = getExpiredMedicines();

  const calculateTotalValue = () => {
    return medicines.reduce((total, medicine) => {
      return total + medicine.price * medicine.stock;
    }, 0);
  };

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1>Pharmacy Management Dashboard</h1>
        <p>Monitor inventory, stock levels, and medicine expiry dates</p>
      </header>

      <AlertBanner />

      {loading ? (
        <div className={styles.loading}>Loading dashboard...</div>
      ) : (
        <>
          <section className={styles.statsSection}>
            <div className={styles.statsGrid}>
              <div className={`${styles.statCard} ${styles.total}`}>
                <div className={styles.statValue}>{medicines.length}</div>
                <div className={styles.statLabel}>Total Medicines</div>
              </div>

              <div className={`${styles.statCard} ${styles.lowStock}`}>
                <div className={styles.statValue}>{lowStockMedicines.length}</div>
                <div className={styles.statLabel}>Low Stock Items</div>
                {lowStockMedicines.length > 0 && (
                  <div className={styles.statDetails}>
                    {lowStockMedicines.map((m) => (
                      <span key={m.id} className={styles.itemTag}>
                        {m.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className={`${styles.statCard} ${styles.expiring}`}>
                <div className={styles.statValue}>{expiringMedicines.length}</div>
                <div className={styles.statLabel}>Expiring Soon (30 days)</div>
                {expiringMedicines.length > 0 && (
                  <div className={styles.statDetails}>
                    {expiringMedicines.map((m) => (
                      <span key={m.id} className={styles.itemTag}>
                        {m.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className={`${styles.statCard} ${styles.expired}`}>
                <div className={styles.statValue}>{expiredMedicines.length}</div>
                <div className={styles.statLabel}>Expired Medicines</div>
                {expiredMedicines.length > 0 && (
                  <div className={styles.statDetails}>
                    {expiredMedicines.map((m) => (
                      <span key={m.id} className={styles.itemTag}>
                        {m.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className={`${styles.statCard} ${styles.inventory}`}>
                <div className={styles.statValue}>
                  ${calculateTotalValue().toFixed(2)}
                </div>
                <div className={styles.statLabel}>Total Inventory Value</div>
              </div>

              <div className={`${styles.statCard} ${styles.stock}`}>
                <div className={styles.statValue}>
                  {medicines.reduce((total, m) => total + m.stock, 0)}
                </div>
                <div className={styles.statLabel}>Total Units in Stock</div>
              </div>
            </div>
          </section>

          <section className={styles.tableSection}>
            <h2>All Medicines Inventory</h2>
            <StockTable />
          </section>
        </>
      )}
    </div>
  );
};

export default Dashboard;
