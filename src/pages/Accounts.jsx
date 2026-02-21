import { useState, useEffect } from 'react';
import { accountService } from '../services/accountService';

function Accounts() {
  const [accounts, setAccounts] = useState([]);
  const [summary, setSummary] = useState({
    totalCredit: 0,
    totalDebit: 0,
    balance: 0
  });
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    itemName: '',
    category: '',
    type: '',
    transactionType: '',
    credit: 0,
    debit: 0
  });

  useEffect(() => {
    loadAccounts();
  }, []);

  const loadAccounts = async () => {
    try {
      setLoading(true);
      const response = await accountService.getAccounts();
      setAccounts(response.data || []);
      setSummary(response.summary || { totalCredit: 0, totalDebit: 0, balance: 0 });
    } catch (error) {
      console.error('Error loading accounts:', error);
      alert('Error loading accounts: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTransactionTypeChange = (e) => {
    const type = e.target.value;
    setFormData(prev => ({
      ...prev,
      transactionType: type,
      credit: type === 'credit' ? prev.credit : 0,
      debit: type === 'debit' ? prev.debit : 0
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        date: formData.date,
        itemName: formData.itemName,
        category: formData.category,
        type: formData.type,
        credit: formData.transactionType === 'credit' ? parseFloat(formData.credit) : 0,
        debit: formData.transactionType === 'debit' ? parseFloat(formData.debit) : 0
      };

      await accountService.createAccount(submitData);
      alert('Account entry created successfully!');
      setShowModal(false);
      resetForm();
      loadAccounts();
    } catch (error) {
      console.error('Error creating account:', error);
      alert('Error creating account entry: ' + (error.response?.data?.message || error.message));
    }
  };

  const resetForm = () => {
    setFormData({
      date: new Date().toISOString().split('T')[0],
      itemName: '',
      category: '',
      type: '',
      transactionType: '',
      credit: 0,
      debit: 0
    });
  };

  const calculateRunningBalance = () => {
    let balance = 0;
    return accounts.map(acc => {
      balance += (acc.credit - acc.debit);
      return { ...acc, runningBalance: balance };
    });
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading accounts...</p>
      </div>
    );
  }

  const accountsWithBalance = calculateRunningBalance();

  return (
    <div>
      <div className="section-header">
        <h2>Accounts</h2>
        <button className="btn btn-accent" onClick={() => setShowModal(true)}>
          + Add Entry
        </button>
      </div>

      <div className="card">
        <table className="accounts-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Item Name</th>
              <th>Category</th>
              <th>Type</th>
              <th style={{ textAlign: 'right' }}>Credit</th>
              <th style={{ textAlign: 'right' }}>Debit</th>
              <th style={{ textAlign: 'right' }}>Balance</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {accountsWithBalance.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-light)' }}>
                  No entries yet. Add your first account entry.
                </td>
              </tr>
            ) : (
              accountsWithBalance.map(acc => (
                <tr key={acc._id}>
                  <td>{new Date(acc.date).toLocaleDateString('en-IN')}</td>
                  <td>{acc.itemName}</td>
                  <td>
                    <span style={{
                      background: 'rgba(26,77,46,0.1)',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '12px',
                      fontSize: '0.85rem'
                    }}>
                      {acc.category}
                    </span>
                  </td>
                  <td>{acc.type}</td>
                  <td className="credit" style={{ textAlign: 'right' }}>
                    {acc.credit > 0 ? '₹' + acc.credit.toLocaleString('en-IN', {
                      minimumFractionDigits: 2
                    }) : '-'}
                  </td>
                  <td className="debit" style={{ textAlign: 'right' }}>
                    {acc.debit > 0 ? '₹' + acc.debit.toLocaleString('en-IN', {
                      minimumFractionDigits: 2
                    }) : '-'}
                  </td>
                  <td className="balance" style={{ textAlign: 'right' }}>
                    ₹{acc.runningBalance.toLocaleString('en-IN', {
                      minimumFractionDigits: 2
                    })}
                  </td>
                  <td>
                    <button className="btn btn-edit" onClick={() => handleEdit(acc)}>Edit</button>
                    <button className="btn btn-delete" onClick={() => handleDelete(acc._id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="card">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem'
        }}>
          <div>
            <div style={{
              fontSize: '0.85rem',
              color: 'var(--text-light)',
              marginBottom: '0.5rem',
              fontWeight: 600
            }}>
              TOTAL CREDIT
            </div>
            <div className="credit" style={{ fontSize: '2rem' }}>
              ₹{summary.totalCredit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </div>
          </div>
          <div>
            <div style={{
              fontSize: '0.85rem',
              color: 'var(--text-light)',
              marginBottom: '0.5rem',
              fontWeight: 600
            }}>
              TOTAL DEBIT
            </div>
            <div className="debit" style={{ fontSize: '2rem' }}>
              ₹{summary.totalDebit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </div>
          </div>
          <div>
            <div style={{
              fontSize: '0.85rem',
              color: 'var(--text-light)',
              marginBottom: '0.5rem',
              fontWeight: 600
            }}>
              NET BALANCE
            </div>
            <div className="balance" style={{ fontSize: '2rem' }}>
              ₹{summary.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </div>
          </div>
        </div>
      </div>

      {/* Add Account Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add Account Entry</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>

            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Item Name *</label>
                  <input
                    type="text"
                    name="itemName"
                    value={formData.itemName}
                    onChange={handleInputChange}
                    required
                    placeholder="Transaction description"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Category *</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Category</option>
                      <option value="Revenue">Revenue</option>
                      <option value="Expenses">Expenses</option>
                      <option value="Assets">Assets</option>
                      <option value="Liabilities">Liabilities</option>
                      <option value="Capital">Capital</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Type *</label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Type</option>
                      <option value="Cash">Cash</option>
                      <option value="Bank Transfer">Bank Transfer</option>
                      <option value="Cheque">Cheque</option>
                      <option value="Online Payment">Online Payment</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Transaction Type *</label>
                  <select
                    name="transactionType"
                    value={formData.transactionType}
                    onChange={handleTransactionTypeChange}
                    required
                  >
                    <option value="">Select Type</option>
                    <option value="credit">Credit (Money In)</option>
                    <option value="debit">Debit (Money Out)</option>
                  </select>
                </div>

                {formData.transactionType === 'credit' && (
                  <div className="form-group">
                    <label>Credit Amount *</label>
                    <input
                      type="number"
                      name="credit"
                      value={formData.credit}
                      onChange={handleInputChange}
                      required
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                    />
                  </div>
                )}

                {formData.transactionType === 'debit' && (
                  <div className="form-group">
                    <label>Debit Amount *</label>
                    <input
                      type="number"
                      name="debit"
                      value={formData.debit}
                      onChange={handleInputChange}
                      required
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                    />
                  </div>
                )}

                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-accent">
                    Save Entry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Accounts;
