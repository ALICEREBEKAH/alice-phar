import React, { useState, useContext } from 'react';
import { MedicineContext } from '../context/MedicineContext';
import styles from '../styles/MedicineForm.module.css';

const MedicineForm = ({ initialData = null, onSuccess }) => {
  const { addMedicine, updateMedicine, loading } = useContext(MedicineContext);
  const [formData, setFormData] = useState(
    initialData || {
      name: '',
      category: '',
      price: '',
      stock: '',
      expiryDate: '',
      manufacturer: '',
      lowStockThreshold: '20',
    }
  );
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    'Pain Relief',
    'Antibiotics',
    'Vitamins',
    'Cold & Flu',
    'Digestive',
    'Allergy',
    'Blood Pressure',
    'Diabetes',
    'Heart Care',
    'Other',
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Medicine name is required';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Price must be greater than 0';
    }

    if (formData.stock === '' || parseInt(formData.stock) < 0) {
      newErrors.stock = 'Stock must be 0 or greater';
    }

    if (!formData.expiryDate) {
      newErrors.expiryDate = 'Expiry date is required';
    } else {
      const expiryDate = new Date(formData.expiryDate);
      const today = new Date();
      if (expiryDate < today) {
        newErrors.expiryDate = 'Expiry date cannot be in the past';
      }
    }

    if (!formData.manufacturer.trim()) {
      newErrors.manufacturer = 'Manufacturer is required';
    }

    if (formData.lowStockThreshold === '' || parseInt(formData.lowStockThreshold) < 0) {
      newErrors.lowStockThreshold = 'Low stock threshold must be 0 or greater';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (!validateForm()) {
      return;
    }

    try {
      const medicineData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        lowStockThreshold: parseInt(formData.lowStockThreshold),
      };

      if (initialData) {
        await updateMedicine(initialData.id, medicineData);
      } else {
        await addMedicine(medicineData);
      }

      // Reset form
      setFormData({
        name: '',
        category: '',
        price: '',
        stock: '',
        expiryDate: '',
        manufacturer: '',
        lowStockThreshold: '20',
      });
      setSubmitted(false);
      setErrors({});

      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGroup}>
        <label htmlFor="name">Medicine Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter medicine name"
          className={errors.name ? styles.inputError : ''}
        />
        {errors.name && <span className={styles.error}>{errors.name}</span>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="category">Category *</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          className={errors.category ? styles.inputError : ''}
        >
          <option value="">Select a category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.category && <span className={styles.error}>{errors.category}</span>}
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="price">Price ($) *</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            min="0"
            className={errors.price ? styles.inputError : ''}
          />
          {errors.price && <span className={styles.error}>{errors.price}</span>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="stock">Stock Quantity *</label>
          <input
            type="number"
            id="stock"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            placeholder="0"
            min="0"
            className={errors.stock ? styles.inputError : ''}
          />
          {errors.stock && <span className={styles.error}>{errors.stock}</span>}
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="expiryDate">Expiry Date *</label>
          <input
            type="date"
            id="expiryDate"
            name="expiryDate"
            value={formData.expiryDate}
            onChange={handleChange}
            className={errors.expiryDate ? styles.inputError : ''}
          />
          {errors.expiryDate && <span className={styles.error}>{errors.expiryDate}</span>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="lowStockThreshold">Low Stock Threshold *</label>
          <input
            type="number"
            id="lowStockThreshold"
            name="lowStockThreshold"
            value={formData.lowStockThreshold}
            onChange={handleChange}
            placeholder="20"
            min="0"
            className={errors.lowStockThreshold ? styles.inputError : ''}
          />
          {errors.lowStockThreshold && <span className={styles.error}>{errors.lowStockThreshold}</span>}
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="manufacturer">Manufacturer *</label>
        <input
          type="text"
          id="manufacturer"
          name="manufacturer"
          value={formData.manufacturer}
          onChange={handleChange}
          placeholder="Enter manufacturer name"
          className={errors.manufacturer ? styles.inputError : ''}
        />
        {errors.manufacturer && <span className={styles.error}>{errors.manufacturer}</span>}
      </div>

      <button
        type="submit"
        className={styles.submitBtn}
        disabled={loading}
      >
        {loading ? 'Saving...' : initialData ? 'Update Medicine' : 'Add Medicine'}
      </button>
    </form>
  );
};

export default MedicineForm;
