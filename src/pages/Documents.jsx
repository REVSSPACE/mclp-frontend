import { useState, useEffect } from 'react';
import { documentService } from '../services/documentService';

function Documents() {
  const [documents, setDocuments] = useState({
    company: [],
    'govt-gos': [],
    'govt-docs': [],
    templates: []
  });
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      setLoading(true);
      const categories = ['company', 'govt-gos', 'govt-docs', 'templates'];
      const docs = {};

      for (const category of categories) {
        const response = await documentService.getDocuments(category);
        docs[category] = response.data || [];
      }

      setDocuments(docs);
    } catch (error) {
      console.error('Error loading documents:', error);
      alert('Error loading documents: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e, category) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);

    try {
      for (const file of files) {
        await documentService.uploadDocument(file, category);
      }
      alert('Documents uploaded successfully!');
      loadDocuments();
    } catch (error) {
      console.error('Error uploading:', error);
      alert('Error uploading documents: ' + (error.response?.data?.message || error.message));
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDownload = async (docId, docName) => {
    try {
      const blob = await documentService.downloadDocument(docId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = docName;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error downloading:', error);
      alert('Error downloading document: ' + (error.response?.data?.message || error.message));
    }
  };

  const getFileIcon = (filename) => {
    const ext = filename.split('.').pop().toLowerCase();
    if (['pdf'].includes(ext)) return '📄';
    if (['jpg', 'jpeg', 'png'].includes(ext)) return '🖼️';
    if (['doc', 'docx'].includes(ext)) return '📝';
    if (['xls', 'xlsx'].includes(ext)) return '📊';
    return '📎';
  };

  const categories = [
    { key: 'company', title: 'Company Documents', icon: '🏢' },
    { key: 'govt-gos', title: 'Government G.Os', icon: '📜' },
    { key: 'govt-docs', title: 'Government Docs', icon: '🏛️' },
    { key: 'templates', title: 'Templates', icon: '📋' }
  ];

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading documents...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="section-header">
        <h2>Important Documents</h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '2rem'
      }}>
        {categories.map(cat => (
          <div key={cat.key} style={{
            background: 'var(--surface)',
            borderRadius: '12px',
            boxShadow: '0 2px 15px rgba(0,0,0,0.06)',
            overflow: 'hidden'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
              color: 'white',
              padding: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <span style={{ fontSize: '2rem' }}>{cat.icon}</span>
              <h3 style={{ color: 'white', fontSize: '1.25rem' }}>{cat.title}</h3>
            </div>

            <div style={{ padding: '1.5rem' }}>
              <div style={{
                border: '2px dashed var(--border)',
                borderRadius: '8px',
                padding: '2rem',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s',
                marginBottom: '1.5rem'
              }}
                   onClick={() => document.getElementById(`upload-${cat.key}`).click()}
                   onMouseEnter={(e) => {
                     e.currentTarget.style.borderColor = 'var(--primary)';
                     e.currentTarget.style.background = 'rgba(26,77,46,0.02)';
                   }}
                   onMouseLeave={(e) => {
                     e.currentTarget.style.borderColor = 'var(--border)';
                     e.currentTarget.style.background = 'transparent';
                   }}
              >
                <div style={{ fontSize: '3rem', color: 'var(--text-light)', marginBottom: '0.5rem' }}>
                  📤
                </div>
                <p style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>
                  Drop files or click to upload
                </p>
                <button className="btn btn-secondary btn-sm" type="button">
                  Choose Files
                </button>
                <input
                  type="file"
                  id={`upload-${cat.key}`}
                  style={{ display: 'none' }}
                  multiple
                  onChange={(e) => handleFileUpload(e, cat.key)}
                  disabled={uploading}
                />
              </div>

              <div style={{ display: 'grid', gap: '0.5rem' }}>
                {documents[cat.key].length === 0 ? (
                  <div style={{
                    textAlign: 'center',
                    padding: '1rem',
                    color: 'var(--text-light)',
                    fontSize: '0.9rem'
                  }}>
                    No documents
                  </div>
                ) : (
                  documents[cat.key].map(doc => (
                    <div
                      key={doc._id}
                      style={{
                        padding: '0.875rem 1rem',
                        background: 'var(--background)',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        borderLeft: '3px solid transparent'
                      }}
                      onClick={() => handleDownload(doc._id, doc.originalName)}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--border)';
                        e.currentTarget.style.borderLeftColor = 'var(--primary)';
                        e.currentTarget.style.transform = 'translateX(3px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'var(--background)';
                        e.currentTarget.style.borderLeftColor = 'transparent';
                        e.currentTarget.style.transform = 'translateX(0)';
                      }}
                    >
                      <span style={{ fontSize: '1.5rem' }}>
                        {getFileIcon(doc.originalName)}
                      </span>
                      <span style={{ flex: 1, fontWeight: 500 }}>{doc.originalName}</span>
                      <span style={{ color: 'var(--primary)' }}>⬇️</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {uploading && (
        <div style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
          zIndex: 9999,
          textAlign: 'center'
        }}>
          <div className="spinner"></div>
          <p style={{ marginTop: '1rem' }}>Uploading documents...</p>
        </div>
      )}
    </div>
  );
}

export default Documents;
