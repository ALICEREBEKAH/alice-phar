import React, { useState, useContext } from 'react';
import { MedicineContext } from '../context/MedicineContext';
import MedicineForm from '../components/MedicineForm';
import StockTable from '../components/StockTable';
import styles from '../styles/Inventory.module.css';

const Inventory = () => {
  const { medicines } = useContext(MedicineContext);
  const [showForm, setShowForm] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState(null);

  const handleEdit = (medicine) => {
    setEditingMedicine(medicine);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingMedicine(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingMedicine(null);
  };

  const handleExportCSV = () => {
    if (medicines.length === 0) {
      alert('No medicines to export');
      return;
    }

    // Prepare CSV data
    const headers = [
      'ID',
      'Name',
      'Category',
      'Price',
      'Stock',
      'Expiry Date',
      'Manufacturer',
      'Low Stock Threshold',
    ];

    const rows = medicines.map((m) => [
      m.id,
      m.name,
      m.category,
      m.price,
      m.stock,
      m.expiryDate,
      m.manufacturer,
      m.lowStockThreshold,
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.join(',')),
    ].join('\n');

    // Create and download CSV file
    const element = document.createElement('a');
    element.setAttribute(
      'href',
      'data:text/csv;charset=utf-8,' + encodeURIComponent(csvContent)
    );
    element.setAttribute('download', 'pharmacy-inventory.csv');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className={styles.inventory}>
      <header className={styles.header}>
        <h1>Inventory Management</h1>
        <p>Manage your medicine inventory - Add, Edit, or Delete medicines</p>
      </header>

      {showForm && (
        <section className={styles.formSection}>
          <div className={styles.formCard}>
            <div className={styles.formHeader}>
              <h2>{editingMedicine ? 'Edit Medicine' : 'Add New Medicine'}</h2>
              <button
                className={styles.closeBtn}
                onClick={handleCancel}
                title="Close form"
              >
                ✕
              </button>
            </div>
            <MedicineForm
              initialData={editingMedicine}
              onSuccess={handleFormSuccess}
            />
          </div>
        </section>
      )}

      <section className={styles.actionBar}>
        <button
          className={styles.addBtn}
          onClick={() => {
            setEditingMedicine(null);
            setShowForm(true);
          }}
        >
          + Add New Medicine
        </button>
        <button className={styles.exportBtn} onClick={handleExportCSV}>
          📥 Export as CSV
        </button>
      </section>

      <section className={styles.tableSection}>
        <h2>All Medicines ({medicines.length})</h2>
        <StockTable onEdit={handleEdit} editable={true} />
      </section>
    </div>
  );
};

export default Inventory;
