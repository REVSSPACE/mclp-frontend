import { useState, useEffect } from 'react';
import { fileService } from '../services/fileService';
import { accountService } from '../services/accountService';

function Dashboard() {
  const [stats, setStats] = useState({
    totalFiles: 0,
    newProjects: 0,
    handlingProjects: 0,
    completedProjects: 0,
    accountBalance: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Get file stats
      const filesData = await fileService.getDashboardStats();
      
      // Get account summary
      const accountsData = await accountService.getSummary();
      
      setStats({
        totalFiles: filesData.data.totalFiles || 0,
        newProjects: filesData.data.newProjects || 0,
        handlingProjects: filesData.data.handlingProjects || 0,
        completedProjects: filesData.data.completedProjects || 0,
        accountBalance: accountsData.data.balance || 0
      });
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Total Files</div>
          <div className="value">{stats.totalFiles}</div>
          <div className="description">Land entries in system</div>
        </div>
        
        <div className="stat-card secondary">
          <div className="label">Active Projects</div>
          <div className="value">{stats.handlingProjects}</div>
          <div className="description">Projects in progress</div>
        </div>
        
        <div className="stat-card success">
          <div className="label">Completed</div>
          <div className="value">{stats.completedProjects}</div>
          <div className="description">Successfully delivered</div>
        </div>
        
        <div className="stat-card">
          <div className="label">Account Balance</div>
          <div className="value">₹{stats.accountBalance.toLocaleString('en-IN')}</div>
          <div className="description">Net financial position</div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
