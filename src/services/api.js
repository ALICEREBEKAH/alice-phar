// API Service for handling all HTTP requests
const API_BASE_URL = import.meta.env.DEV ? 'http://localhost:5000' : '/api';

// Fetch all medicines
export const fetchMedicines = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/medicines`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching medicines:', error);
    throw error;
  }
};

// Add new medicine
export const addMedicine = async (medicine) => {
  try {
    const response = await fetch(`${API_BASE_URL}/medicines`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(medicine),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error adding medicine:', error);
    throw error;
  }
};

// Update medicine
export const updateMedicine = async (id, medicine) => {
  try {
    const response = await fetch(`${API_BASE_URL}/medicines/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(medicine),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error updating medicine:', error);
    throw error;
  }
};

// Delete medicine
export const deleteMedicine = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/medicines/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return { success: true };
  } catch (error) {
    console.error('Error deleting medicine:', error);
    throw error;
  }
};

// Get medicine by ID
export const getMedicineById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/medicines/${id}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching medicine:', error);
    throw error;
  }
};
