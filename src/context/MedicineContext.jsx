import React, { createContext, useState, useEffect, useCallback } from 'react';
import * as api from '../services/api';

export const MedicineContext = createContext();

export const MedicineProvider = ({ children }) => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState(null);

  // Fetch all medicines
  const fetchMedicines = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.fetchMedicines();
      setMedicines(data);
    } catch (err) {
      setError(err.message);
      showNotification('Failed to fetch medicines', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  // Add medicine
  const addMedicine = useCallback(async (medicine) => {
    try {
      const newMedicine = await api.addMedicine(medicine);
      setMedicines([...medicines, newMedicine]);
      showNotification('Medicine added successfully', 'success');
      return newMedicine;
    } catch (err) {
      setError(err.message);
      showNotification('Failed to add medicine', 'error');
      throw err;
    }
  }, [medicines]);

  // Update medicine
  const updateMedicine = useCallback(async (id, medicine) => {
    try {
      const updatedMedicine = await api.updateMedicine(id, medicine);
      setMedicines(medicines.map(m => m.id === id ? updatedMedicine : m));
      showNotification('Medicine updated successfully', 'success');
      return updatedMedicine;
    } catch (err) {
      setError(err.message);
      showNotification('Failed to update medicine', 'error');
      throw err;
    }
  }, [medicines]);

  // Delete medicine
  const deleteMedicine = useCallback(async (id) => {
    try {
      await api.deleteMedicine(id);
      setMedicines(medicines.filter(m => m.id !== id));
      showNotification('Medicine deleted successfully', 'success');
    } catch (err) {
      setError(err.message);
      showNotification('Failed to delete medicine', 'error');
      throw err;
    }
  }, [medicines]);

  // Update stock
  const updateStock = useCallback(async (id, quantity) => {
    try {
      const medicine = medicines.find(m => m.id === id);
      if (!medicine) throw new Error('Medicine not found');
      
      const updatedMedicine = {
        ...medicine,
        stock: Math.max(0, medicine.stock - quantity),
      };
      
      await api.updateMedicine(id, updatedMedicine);
      setMedicines(medicines.map(m => m.id === id ? updatedMedicine : m));
      return updatedMedicine;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [medicines]);

  // Show notification
  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Clear notification
  const clearNotification = () => {
    setNotification(null);
  };

  // Initial fetch
  useEffect(() => {
    fetchMedicines();
  }, [fetchMedicines]);

  // Get low stock medicines
  const getLowStockMedicines = useCallback(() => {
    return medicines.filter(m => m.stock < m.lowStockThreshold);
  }, [medicines]);

  // Get expiring soon medicines (within 30 days)
  const getExpiringMedicines = useCallback(() => {
    const now = new Date();
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    
    return medicines.filter(m => {
      const expiryDate = new Date(m.expiryDate);
      return expiryDate <= thirtyDaysFromNow && expiryDate > now;
    });
  }, [medicines]);

  // Get expired medicines
  const getExpiredMedicines = useCallback(() => {
    const now = new Date();
    return medicines.filter(m => new Date(m.expiryDate) <= now);
  }, [medicines]);

  const value = {
    medicines,
    loading,
    error,
    notification,
    fetchMedicines,
    addMedicine,
    updateMedicine,
    deleteMedicine,
    updateStock,
    showNotification,
    clearNotification,
    getLowStockMedicines,
    getExpiringMedicines,
    getExpiredMedicines,
  };

  return (
    <MedicineContext.Provider value={value}>
      {children}
    </MedicineContext.Provider>
  );
};
