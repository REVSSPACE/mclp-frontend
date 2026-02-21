import { useState, useEffect } from 'react';
import { fileService } from '../services/fileService';

function Completed() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFiles();
  }, []);

  const loadFiles = async () => {
    try {
      setLoading(true);
      const response = await fileService.getFiles({ projectStatus: 'completed' });
      setFiles(response.data || []);
    } catch (error) {
      console.error('Error loading files:', error);
      alert('Error loading files: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading completed projects...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="section-header">
        <h2>Completed Projects</h2>
      </div>

      {files.length === 0 ? (
        <div className="empty-state">
          <div className="icon">✅</div>
          <p>No completed projects yet</p>
        </div>
      ) : (
        <div className="files-grid">
          {files.map(file => (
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

              <div style={{
                background: 'rgba(40,167,69,0.1)',
                padding: '1rem',
                borderRadius: '6px',
                margin: '1rem 0',
                borderLeft: '3px solid var(--success)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <span style={{ fontSize: '1.5rem' }}>✅</span>
                <strong style={{ color: 'var(--success)' }}>Project Completed Successfully</strong>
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
                    <div className="file-info-label">Final Status</div>
                    <div className="file-info-value">
                      <span className="status-badge client">{file.fileStatus}</span>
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
                        <div style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--success)' }}>
                          {file.dwgStatus}
                        </div>
                      </div>
                    )}
                    {file.formsStatus && (
                      <div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '0.25rem' }}>
                          Forms & Affidavits
                        </div>
                        <div style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--success)' }}>
                          {file.formsStatus}
                        </div>
                      </div>
                    )}
                    {file.onlineStatus && (
                      <div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '0.25rem' }}>
                          Online Upload
                        </div>
                        <div style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--success)' }}>
                          {file.onlineStatus}
                        </div>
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
                textAlign: 'center',
                color: 'var(--text-light)',
                fontSize: '0.9rem'
              }}>
                Completed on {new Date(file.updatedAt).toLocaleDateString('en-IN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Completed;
