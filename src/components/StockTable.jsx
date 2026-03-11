import React, { useState, useContext } from 'react';
import { MedicineContext } from '../context/MedicineContext';
import styles from '../styles/StockTable.module.css';

const StockTable = ({ onEdit = null, editable = false }) => {
  const { medicines, loading, deleteMedicine } = useContext(MedicineContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setcategoryFilter] = useState('All');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const calculateDaysUntilExpiry = (expiryDate) => {
    const now = new Date();
    const expiry = new Date(expiryDate);
    const timeDiff = expiry - now;
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    return daysDiff;
  };

  const getStockStatus = (stock, threshold) => {
    if (stock < threshold) {
      return 'low';
    }
    return 'normal';
  };

  const getExpiryStatus = (expiryDate) => {
    const daysLeft = calculateDaysUntilExpiry(expiryDate);
    if (daysLeft < 0) {
      return 'expired';
    }
    if (daysLeft <= 30) {
      return 'expiring';
    }
    return 'normal';
  };

  const filteredMedicines = medicines.filter((medicine) => {
    const matchesSearch =
      medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      medicine.manufacturer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      categoryFilter === 'All' || medicine.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = [
    'All',
    ...new Set(medicines.map((m) => m.category)),
  ];

  const handleDeleteClick = (id) => {
    setDeleteConfirm(id);
  };

  const confirmDelete = async (id) => {
    try {
      await deleteMedicine(id);
      setDeleteConfirm(null);
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const cancelDelete = () => {
    setDeleteConfirm(null);
  };

  if (loading) {
    return <div className={styles.loading}>Loading medicines...</div>;
  }

  return (
    <div className={styles.tableContainer}>
      <div className={styles.filters}>
        <input
          type="text"
          placeholder="Search by name or manufacturer..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.searchInput}
        />
        <select
          value={categoryFilter}
          onChange={(e) => setcategoryFilter(e.target.value)}
          className={styles.filterSelect}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {filteredMedicines.length === 0 ? (
        <div className={styles.noData}>
          {medicines.length === 0
            ? 'No medicines found. Add some medicines to get started.'
            : 'No medicines match your search criteria.'}
        </div>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Expiry Date</th>
              <th>Manufacturer</th>
              {editable && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredMedicines.map((medicine) => {
              const stockStatus = getStockStatus(medicine.stock, medicine.lowStockThreshold);
              const expiryStatus = getExpiryStatus(medicine.expiryDate);
              const daysUntilExpiry = calculateDaysUntilExpiry(medicine.expiryDate);

              return (
                <tr
                  key={medicine.id}
                  className={`${styles.row} ${styles[stockStatus]} ${styles[expiryStatus]}`}
                >
                  <td className={styles.nameCell}>
                    <strong>{medicine.name}</strong>
                  </td>
                  <td>{medicine.category}</td>
                  <td>${medicine.price.toFixed(2)}</td>
                  <td className={styles.stockCell}>
                    <span
                      className={`${styles.stockBadge} ${styles[stockStatus]}`}
                    >
                      {medicine.stock}
                      {stockStatus === 'low' && (
                        <span className={styles.lowStockLabel}>
                          {' '}(Low - Threshold: {medicine.lowStockThreshold})
                        </span>
                      )}
                    </span>
                  </td>
                  <td className={styles.expiryCell}>
                    <span className={`${styles.expiryBadge} ${styles[expiryStatus]}`}>
                      {medicine.expiryDate}
                      {expiryStatus === 'expiring' && (
                        <span className={styles.expiryDays}>
                          ({daysUntilExpiry} days)
                        </span>
                      )}
                      {expiryStatus === 'expired' && (
                        <span className={styles.expiredLabel}> (Expired)</span>
                      )}
                    </span>
                  </td>
                  <td>{medicine.manufacturer}</td>
                  {editable && (
                    <td className={styles.actionsCell}>
                      <button
                        className={styles.editBtn}
                        onClick={() => onEdit && onEdit(medicine)}
                        title="Edit"
                      >
                        ✏️
                      </button>
                      <button
                        className={styles.deleteBtn}
                        onClick={() => handleDeleteClick(medicine.id)}
                        title="Delete"
                      >
                        🗑️
                      </button>
                      {deleteConfirm === medicine.id && (
                        <div className={styles.confirmDialog}>
                          <p>Delete "{medicine.name}"?</p>
                          <button
                            className={styles.confirmBtn}
                            onClick={() => confirmDelete(medicine.id)}
                          >
                            Yes
                          </button>
                          <button
                            className={styles.cancelBtn}
                            onClick={cancelDelete}
                          >
                            No
                          </button>
                        </div>
                      )}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      )}

      <div className={styles.tableStats}>
        <span>Total Medicines: {medicines.length}</span>
        <span>
          Showing: {filteredMedicines.length} / {medicines.length}
        </span>
      </div>
    </div>
  );
};

export default StockTable;
