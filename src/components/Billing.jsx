import React, { useState, useContext } from 'react';
import { MedicineContext } from '../context/MedicineContext';
import styles from '../styles/Billing.module.css';

const Billing = () => {
  const { medicines, updateStock, loading } = useContext(MedicineContext);
  const [cart, setCart] = useState([]);
  const [selectedMedicine, setSelectedMedicine] = useState('');
  const [quantity, setQuantity] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  const handleAddToCart = (e) => {
    e.preventDefault();

    if (!selectedMedicine || !quantity) {
      alert('Please select a medicine and quantity');
      return;
    }

    const medicine = medicines.find((m) => m.id === parseInt(selectedMedicine));
    if (!medicine) {
      alert('Medicine not found');
      return;
    }

    const qty = parseInt(quantity);
    if (qty <= 0) {
      alert('Quantity must be greater than 0');
      return;
    }

    if (qty > medicine.stock) {
      alert(`Only ${medicine.stock} units available in stock`);
      return;
    }

    // Check if medicine already in cart
    const existingItem = cart.find((item) => item.id === medicine.id);
    if (existingItem) {
      const newQty = existingItem.quantity + qty;
      if (newQty > medicine.stock) {
        alert(`Only ${medicine.stock} units available in stock`);
        return;
      }
      setCart(
        cart.map((item) =>
          item.id === medicine.id
            ? { ...item, quantity: newQty }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          id: medicine.id,
          name: medicine.name,
          price: medicine.price,
          quantity: qty,
        },
      ]);
    }

    setSelectedMedicine('');
    setQuantity('');
  };

  const handleRemoveFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const handleUpdateQuantity = (id, newQty) => {
    const medicine = medicines.find((m) => m.id === id);
    if (newQty > medicine.stock) {
      alert(`Only ${medicine.stock} units available in stock`);
      return;
    }

    if (newQty <= 0) {
      handleRemoveFromCart(id);
      return;
    }

    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: newQty } : item
      )
    );
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const calculateTax = (amount) => {
    return amount * 0.05; // 5% tax
  };

  const calculateGrandTotal = () => {
    const subtotal = calculateTotal();
    return subtotal + calculateTax(subtotal);
  };

  const handleGenerateBill = async () => {
    if (cart.length === 0) {
      alert('Cart is empty');
      return;
    }

    if (!customerName) {
      alert('Please enter customer name');
      return;
    }

    try {
      // Update stock for each medicine in cart
      for (const item of cart) {
        await updateStock(item.id, item.quantity);
      }

      // Generate bill
      generatePDF();
      setCart([]);
      setCustomerName('');
      setCustomerPhone('');
    } catch (error) {
      console.error('Error generating bill:', error);
      alert('Error processing bill');
    }
  };

  const generatePDF = () => {
    const now = new Date();
    const billDate = now.toLocaleDateString();
    const billTime = now.toLocaleTimeString();

    let billContent = `
========================================
     PHARMACY MANAGEMENT SYSTEM
              BILLING INVOICE
========================================

Bill Date: ${billDate}
Bill Time: ${billTime}

Customer Details:
Name: ${customerName}
Phone: ${customerPhone || 'N/A'}

----------------------------------------
Item Details:
----------------------------------------
`;

    cart.forEach((item) => {
      billContent += `
${item.name}
Qty: ${item.quantity} x $${item.price.toFixed(2)} = $${(item.quantity * item.price).toFixed(2)}`;
    });

    const subtotal = calculateTotal();
    const tax = calculateTax(subtotal);
    const grandTotal = calculateGrandTotal();

    billContent += `

----------------------------------------
Subtotal: $${subtotal.toFixed(2)}
Tax (5%): $${tax.toFixed(2)}
----------------------------------------
GRAND TOTAL: $${grandTotal.toFixed(2)}
----------------------------------------

Thank you for your purchase!

========================================
    Please visit again!
========================================
    `;

    // Print to console (in real app, would use a PDF library)
    console.log(billContent);
    alert('Bill generated successfully!\n\n' + billContent);

    // Optional: Open print dialog
    const printWindow = window.open('', '', 'height=400,width=600');
    printWindow.document.write('<pre>' + billContent + '</pre>');
    printWindow.document.close();
    printWindow.print();
  };

  const subtotal = calculateTotal();
  const tax = calculateTax(subtotal);
  const grandTotal = calculateGrandTotal();

  return (
    <div className={styles.billingContainer}>
      <div className={styles.billingForm}>
        <h2>Add Items to Bill</h2>

        <div className={styles.customerInfo}>
          <h3>Customer Information</h3>
          <input
            type="text"
            placeholder="Customer Name *"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className={styles.input}
          />
          <input
            type="tel"
            placeholder="Customer Phone"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            className={styles.input}
          />
        </div>

        <form onSubmit={handleAddToCart} className={styles.addItemForm}>
          <h3>Add Items</h3>
          <select
            value={selectedMedicine}
            onChange={(e) => setSelectedMedicine(e.target.value)}
            className={styles.select}
          >
            <option value="">Select Medicine</option>
            {medicines.map((medicine) => (
              <option key={medicine.id} value={medicine.id}>
                {medicine.name} (${medicine.price.toFixed(2)}) - Stock: {medicine.stock}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            min="1"
            className={styles.input}
          />

          <button type="submit" className={styles.addBtn} disabled={loading}>
            Add to Cart
          </button>
        </form>
      </div>

      <div className={styles.billingSummary}>
        <h2>Bill Summary</h2>

        <div className={styles.cartItems}>
          {cart.length === 0 ? (
            <p className={styles.emptyCart}>Cart is empty</p>
          ) : (
            <>
              <table className={styles.cartTable}>
                <thead>
                  <tr>
                    <th>Medicine</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Amount</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>${item.price.toFixed(2)}</td>
                      <td>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) =>
                            handleUpdateQuantity(item.id, parseInt(e.target.value))
                          }
                          className={styles.qtyInput}
                        />
                      </td>
                      <td>${(item.price * item.quantity).toFixed(2)}</td>
                      <td>
                        <button
                          className={styles.removeBtn}
                          onClick={() => handleRemoveFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className={styles.billCalculations}>
                <div className={styles.billRow}>
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className={styles.billRow}>
                  <span>Tax (5%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className={`${styles.billRow} ${styles.total}`}>
                  <span>Grand Total:</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                className={styles.generateBillBtn}
                onClick={handleGenerateBill}
                disabled={loading || cart.length === 0 || !customerName}
              >
                {loading ? 'Processing...' : 'Generate Bill & Print'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Billing;
