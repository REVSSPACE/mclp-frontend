import { useState, useEffect } from 'react';
import { fileService } from '../services/fileService';

function TempHold() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFiles();
  }, []);

  const loadFiles = async () => {
    try {
      setLoading(true);
      const response = await fileService.getFiles({ projectStatus: 'hold' });
      setFiles(response.data || []);
    } catch (error) {
      console.error('Error loading files:', error);
      alert('Error loading files: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const moveBackToHandling = async (fileId) => {
    if (window.confirm('Move this file back to Handling Projects?')) {
      try {
        await fileService.updateProjectStatus(fileId, 'handling');
        alert('Project moved back to Handling!');
        loadFiles();
      } catch (error) {
        console.error('Error:', error);
        alert('Error: ' + (error.response?.data?.message || error.message));
      }
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading hold projects...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="section-header">
        <h2>Temporarily Hold</h2>
      </div>

      {files.length === 0 ? (
        <div className="empty-state">
          <div className="icon">⏸️</div>
          <p>No projects on hold</p>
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
                    <div className="file-info-label">Last Status</div>
                    <div className="file-info-value">
                      <span className="status-badge progress">{file.fileStatus}</span>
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
                borderTop: '1px solid var(--border)'
              }}>
                <button
                  className="btn btn-accent"
                  style={{ width: '100%' }}
                  onClick={() => moveBackToHandling(file._id)}
                >
                  Move Back to Handling →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TempHold;
