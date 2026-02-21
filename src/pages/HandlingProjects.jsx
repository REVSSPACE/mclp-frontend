import { useState, useEffect } from 'react';
import { fileService } from '../services/fileService';

function HandlingProjects() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [statusData, setStatusData] = useState({
    fileStatus: '',
    remarks: '',
    dwgStatus: '',
    formsStatus: '',
    onlineStatus: ''
  });

  useEffect(() => {
    loadFiles();
  }, []);

  const loadFiles = async () => {
    try {
      setLoading(true);
      const response = await fileService.getFiles({ projectStatus: 'handling' });
      setFiles(response.data || []);
    } catch (error) {
      console.error('Error loading files:', error);
      alert('Error loading files: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const openStatusModal = (file) => {
    setSelectedFile(file);
    setStatusData({
      fileStatus: file.fileStatus || '',
      remarks: file.remarks || '',
      dwgStatus: file.dwgStatus || '',
      formsStatus: file.formsStatus || '',
      onlineStatus: file.onlineStatus || ''
    });
    setShowStatusModal(true);
  };

  const handleStatusChange = (e) => {
    const { name, value } = e.target;
    setStatusData(prev => ({ ...prev, [name]: value }));
  };

  const handleStatusSubmit = async (e) => {
    e.preventDefault();
    try {
      await fileService.updateHandlingStatus(selectedFile._id, statusData);
      alert('Status updated successfully!');
      setShowStatusModal(false);
      loadFiles();
    } catch (error) {
      console.error('Error:', error);
      alert('Error updating status: ' + (error.response?.data?.message || error.message));
    }
  };

  const moveToCompleted = async (fileId) => {
    if (window.confirm('Mark this project as completed?')) {
      try {
        await fileService.updateProjectStatus(fileId, 'completed');
        alert('Project marked as completed!');
        loadFiles();
      } catch (error) {
        console.error('Error:', error);
        alert('Error: ' + (error.response?.data?.message || error.message));
      }
    }
  };

  const moveToHold = async (fileId) => {
    if (window.confirm('Move this project to hold?')) {
      try {
        await fileService.updateProjectStatus(fileId, 'hold');
        alert('Project moved to hold!');
        loadFiles();
      } catch (error) {
        console.error('Error:', error);
        alert('Error: ' + (error.response?.data?.message || error.message));
      }
    }
  };

  const renderFileCard = (file) => {
    const statusBadges = {
      'In Progress': 'progress',
      'DTCP In Progress': 'dtcp',
      'Client In Progress': 'client',
      'Documentation': 'progress',
      'Approval Pending': 'dtcp'
    };

    return (
      <div key={file._id} className="file-card">
        <div className="file-card-header">
          <div>
            <h3 className="file-title">Survey No: {file.surveyNumber}</h3>
            <p style={{ color: 'var(--text-light)' }}>
              {file.village}, {file.taluk}, {file.district}
            </p>
          </div>
          <span className="file-category">{file.category}</span>
        </div>

        {file.remarks && (
          <div style={{
            background: 'rgba(197,165,114,0.1)',
            padding: '1rem',
            borderRadius: '6px',
            margin: '1rem 0',
            borderLeft: '3px solid var(--secondary)'
          }}>
            <strong>Remarks:</strong> {file.remarks}
          </div>
        )}

        <div className="file-info-grid">
          <div className="file-info-item">
            <div className="file-info-label">Extent</div>
            <div className="file-info-value">{file.extent} {file.extentUnit}</div>
          </div>
          <div className="file-info-item">
            <div className="file-info-label">Owners</div>
            <div className="file-info-value">{file.owners.length} Owner(s)</div>
          </div>
          <div className="file-info-item">
            <div className="file-info-label">Contact</div>
            <div className="file-info-value">{file.contactName}</div>
          </div>
          {file.fileStatus && (
            <div className="file-info-item">
              <div className="file-info-label">File Status</div>
              <div className="file-info-value">
                <span className={`status-badge ${statusBadges[file.fileStatus] || 'progress'}`}>
                  {file.fileStatus}
                </span>
              </div>
            </div>
          )}
        </div>

        {(file.dwgStatus || file.formsStatus || file.onlineStatus) && (
          <div style={{
            marginTop: '1.5rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border)'
          }}>
            <div style={{ fontWeight: 600, marginBottom: '1rem', color: 'var(--primary)' }}>
              Documentation Status
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '1rem'
            }}>
              {file.dwgStatus && (
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '0.25rem' }}>
                    DWG
                  </div>
                  <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{file.dwgStatus}</div>
                </div>
              )}
              {file.formsStatus && (
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '0.25rem' }}>
                    Forms & Affidavits
                  </div>
                  <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{file.formsStatus}</div>
                </div>
              )}
              {file.onlineStatus && (
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '0.25rem' }}>
                    Online Upload
                  </div>
                  <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{file.onlineStatus}</div>
                </div>
              )}
            </div>
          </div>
        )}

        {file.mapLink && (
          <div style={{ marginTop: '1rem' }}>
            <a href={file.mapLink} target="_blank" rel="noopener noreferrer"
               style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>
              📍 View on Google Maps →
            </a>
          </div>
        )}

        <div style={{
          marginTop: '1.5rem',
          paddingTop: '1.5rem',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          gap: '1rem'
        }}>
          <button
            className="btn btn-accent btn-sm"
            style={{ flex: 1 }}
            onClick={() => openStatusModal(file)}
          >
            Update Status
          </button>
          <button
            className="btn btn-primary btn-sm"
            style={{ flex: 1 }}
            onClick={() => moveToCompleted(file._id)}
          >
            Move to Completed
          </button>
          <button
            className="btn btn-secondary btn-sm"
            style={{ flex: 1 }}
            onClick={() => moveToHold(file._id)}
          >
            Move to Hold
          </button>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading handling projects...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="section-header">
        <h2>Handling Projects</h2>
      </div>

      {files.length === 0 ? (
        <div className="empty-state">
          <div className="icon">⚡</div>
          <p>No files in handling. Move files from New Projects to start working.</p>
        </div>
      ) : (
        <div className="files-grid">
          {files.map(file => renderFileCard(file))}
        </div>
      )}

      {/* Status Update Modal */}
      {showStatusModal && selectedFile && (
        <div className="modal-overlay" onClick={() => setShowStatusModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Update Project Status</h3>
              <button className="modal-close" onClick={() => setShowStatusModal(false)}>×</button>
            </div>

            <div className="modal-body">
              <div style={{
                background: 'var(--background)',
                padding: '1.5rem',
                borderRadius: '8px',
                marginBottom: '2rem',
                borderLeft: '4px solid var(--primary)'
              }}>
                <div style={{ fontWeight: 600, color: 'var(--primary)', marginBottom: '0.5rem' }}>
                  File Details
                </div>
                <div style={{ fontWeight: 600, color: 'var(--primary)' }}>
                  Survey No: {selectedFile.surveyNumber}
                </div>
                <div style={{ color: 'var(--text-light)', marginTop: '0.25rem' }}>
                  {selectedFile.village}, {selectedFile.taluk}
                </div>
              </div>

              <form onSubmit={handleStatusSubmit}>
                <div className="form-group">
                  <label>File Status *</label>
                  <select
                    name="fileStatus"
                    value={statusData.fileStatus}
                    onChange={handleStatusChange}
                    required
                  >
                    <option value="">Select Status</option>
                    <option value="In Progress">In Progress</option>
                    <option value="DTCP In Progress">DTCP In Progress</option>
                    <option value="Client In Progress">Client In Progress</option>
                    <option value="Documentation">Documentation</option>
                    <option value="Approval Pending">Approval Pending</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Remarks</label>
                  <textarea
                    name="remarks"
                    value={statusData.remarks}
                    onChange={handleStatusChange}
                    placeholder="Add any remarks or notes about this file..."
                    rows="3"
                  />
                </div>

                <h4 style={{ margin: '2rem 0 1rem', color: 'var(--primary)', fontSize: '1.3rem' }}>
                  Documentation Status
                </h4>

                <div className="form-group">
                  <label>DWG Status *</label>
                  <select
                    name="dwgStatus"
                    value={statusData.dwgStatus}
                    onChange={handleStatusChange}
                    required
                  >
                    <option value="">Select DWG Status</option>
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Approved">Approved</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Forms & Affidavits Status *</label>
                  <select
                    name="formsStatus"
                    value={statusData.formsStatus}
                    onChange={handleStatusChange}
                    required
                  >
                    <option value="">Select Forms Status</option>
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Partially Completed">Partially Completed</option>
                    <option value="Completed">Completed</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Approved">Approved</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Online Upload Status *</label>
                  <select
                    name="onlineStatus"
                    value={statusData.onlineStatus}
                    onChange={handleStatusChange}
                    required
                  >
                    <option value="">Select Upload Status</option>
                    <option value="Not Started">Not Started</option>
                    <option value="Preparing Documents">Preparing Documents</option>
                    <option value="Ready to Upload">Ready to Upload</option>
                    <option value="Uploading">Uploading</option>
                    <option value="Uploaded">Uploaded</option>
                    <option value="Under Verification">Under Verification</option>
                    <option value="Verified">Verified</option>
                  </select>
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowStatusModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-accent">
                    Update Status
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

export default HandlingProjects;
