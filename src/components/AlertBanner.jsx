import React, { useContext } from 'react';
import { MedicineContext } from '../context/MedicineContext';
import styles from '../styles/AlertBanner.module.css';

const AlertBanner = () => {
  const { notification, clearNotification, getLowStockMedicines, getExpiringMedicines, getExpiredMedicines } = useContext(MedicineContext);

  const lowStockMedicines = getLowStockMedicines();
  const expiringMedicines = getExpiringMedicines();
  const expiredMedicines = getExpiredMedicines();

  const calculateDaysUntilExpiry = (expiryDate) => {
    const now = new Date();
    const expiry = new Date(expiryDate);
    const timeDiff = expiry - now;
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    return daysDiff;
  };

  return (
    <div className={styles.alertContainer}>
      {/* Notification Toast */}
      {notification && (
        <div className={`${styles.notification} ${styles[notification.type]}`}>
          <div className={styles.notificationContent}>
            <span>{notification.message}</span>
            <button
              className={styles.closeBtn}
              onClick={clearNotification}
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Low Stock Alert */}
      {lowStockMedicines.length > 0 && (
        <div className={`${styles.alert} ${styles.lowStock}`}>
          <div className={styles.alertIcon}>⚠️</div>
          <div className={styles.alertContent}>
            <h3>Low Stock Alert</h3>
            <p>
              {lowStockMedicines.length} medicine(s) running low on stock:
              {lowStockMedicines.map((med) => (
                <span key={med.id} className={styles.medicineTag}>
                  {med.name} ({med.stock} left)
                </span>
              ))}
            </p>
          </div>
        </div>
      )}

      {/* Expiry Alert */}
      {expiringMedicines.length > 0 && (
        <div className={`${styles.alert} ${styles.expiring}`}>
          <div className={styles.alertIcon}>⏰</div>
          <div className={styles.alertContent}>
            <h3>Expiring Soon</h3>
            <p>
              {expiringMedicines.length} medicine(s) expiring within 30 days:
              {expiringMedicines.map((med) => (
                <span key={med.id} className={styles.medicineTag}>
                  {med.name} (expires in {calculateDaysUntilExpiry(med.expiryDate)} days)
                </span>
              ))}
            </p>
          </div>
        </div>
      )}

      {/* Expired Alert */}
      {expiredMedicines.length > 0 && (
        <div className={`${styles.alert} ${styles.expired}`}>
          <div className={styles.alertIcon}>❌</div>
          <div className={styles.alertContent}>
            <h3>Expired Medicines</h3>
            <p>
              {expiredMedicines.length} medicine(s) have expired:
              {expiredMedicines.map((med) => (
                <span key={med.id} className={styles.medicineTag}>
                  {med.name}
                </span>
              ))}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlertBanner;
