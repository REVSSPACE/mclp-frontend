import { useState, useEffect } from 'react';
import { fileService } from '../services/fileService';

function NewProjects() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    category: '',
    surveyNumber: '',
    mapLink: '',
    district: '',
    taluk: '',
    village: '',
    extent: '',
    extentUnit: 'Acres',
    owners: [{ name: '', mobile: '' }],
    contactName: '',
    contactMobile: '',
    notes: ''
  });

  useEffect(() => {
    loadFiles();
  }, []);

  const loadFiles = async () => {
    try {
      setLoading(true);
      const response = await fileService.getFiles({ projectStatus: 'new' });
      setFiles(response.data || []);
    } catch (error) {
      console.error('Error loading files:', error);
      alert('Error loading files: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleOwnerChange = (index, field, value) => {
    const newOwners = [...formData.owners];
    newOwners[index][field] = value;
    setFormData(prev => ({ ...prev, owners: newOwners }));
  };

  const addOwner = () => {
    setFormData(prev => ({
      ...prev,
      owners: [...prev.owners, { name: '', mobile: '' }]
    }));
  };

  const removeOwner = (index) => {
    if (formData.owners.length > 1) {
      const newOwners = formData.owners.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, owners: newOwners }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fileService.createFile(formData);
      alert('Project created successfully!');
      setShowModal(false);
      resetForm();
      loadFiles();
    } catch (error) {
      console.error('Error creating file:', error);
      alert('Error creating project: ' + (error.response?.data?.message || error.message));
    }
  };

  const resetForm = () => {
    setFormData({
      category: '',
      surveyNumber: '',
      mapLink: '',
      district: '',
      taluk: '',
      village: '',
      extent: '',
      extentUnit: 'Acres',
      owners: [{ name: '', mobile: '' }],
      contactName: '',
      contactMobile: '',
      notes: ''
    });
  };

  const moveToHandling = async (fileId) => {
    if (window.confirm('Move this project to Handling?')) {
      try {
        await fileService.updateProjectStatus(fileId, 'handling');
        alert('Project moved to Handling!');
        loadFiles();
      } catch (error) {
        console.error('Error:', error);
        alert('Error moving project: ' + (error.response?.data?.message || error.message));
      }
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading new projects...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="section-header">
        <h2>New Projects</h2>
        <button className="btn btn-accent" onClick={() => setShowModal(true)}>
          + Create New Project
        </button>
      </div>

      {files.length === 0 ? (
        <div className="empty-state">
          <div className="icon">🆕</div>
          <p>No new projects. Create your first land file entry.</p>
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

              {file.notes && (
                <div style={{
                  background: 'rgba(197,165,114,0.1)',
                  padding: '1rem',
                  borderRadius: '6px',
                  margin: '1rem 0',
                  borderLeft: '3px solid var(--secondary)'
                }}>
                  <strong>Notes:</strong> {file.notes}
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
              </div>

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
                  onClick={() => moveToHandling(file._id)}
                >
                  Move to Handling Projects →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Project Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>New File Entry</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>

            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>File Category *</label>
                  <select name="category" value={formData.category} onChange={handleInputChange} required>
                    <option value="">Select Category</option>
                    <option value="Regular">Regular</option>
                    <option value="Unapproved">Unapproved</option>
                    <option value="Land Use">Land Use</option>
                    <option value="Misc">Misc</option>
                    <option value="Single Plot">Single Plot</option>
                    <option value="RERA">RERA</option>
                  </select>
                </div>

                <h4 style={{ margin: '2rem 0 1rem', color: 'var(--primary)', fontSize: '1.3rem' }}>
                  Survey Details
                </h4>
                <div className="form-group">
                  <label>Survey Number *</label>
                  <input
                    type="text"
                    name="surveyNumber"
                    value={formData.surveyNumber}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter survey number"
                  />
                </div>

                <h4 style={{ margin: '2rem 0 1rem', color: 'var(--primary)', fontSize: '1.3rem' }}>
                  Location
                </h4>
                <div className="form-group">
                  <label>Google Map Link</label>
                  <input
                    type="url"
                    name="mapLink"
                    value={formData.mapLink}
                    onChange={handleInputChange}
                    placeholder="https://maps.google.com/..."
                  />
                </div>
                <div className="form-row-3">
                  <div className="form-group">
                    <label>District *</label>
                    <input
                      type="text"
                      name="district"
                      value={formData.district}
                      onChange={handleInputChange}
                      required
                      placeholder="District"
                    />
                  </div>
                  <div className="form-group">
                    <label>Taluk *</label>
                    <input
                      type="text"
                      name="taluk"
                      value={formData.taluk}
                      onChange={handleInputChange}
                      required
                      placeholder="Taluk"
                    />
                  </div>
                  <div className="form-group">
                    <label>Village *</label>
                    <input
                      type="text"
                      name="village"
                      value={formData.village}
                      onChange={handleInputChange}
                      required
                      placeholder="Village"
                    />
                  </div>
                </div>

                <h4 style={{ margin: '2rem 0 1rem', color: 'var(--primary)', fontSize: '1.3rem' }}>
                  Land Information
                </h4>
                <div className="form-row">
                  <div className="form-group">
                    <label>Extent (Area) *</label>
                    <input
                      type="number"
                      name="extent"
                      value={formData.extent}
                      onChange={handleInputChange}
                      required
                      placeholder="0.00"
                      step="0.01"
                    />
                  </div>
                  <div className="form-group">
                    <label>Unit *</label>
                    <select
                      name="extentUnit"
                      value={formData.extentUnit}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="Acres">Acres</option>
                      <option value="Hectares">Hectares</option>
                      <option value="Sq.Ft">Sq.Ft</option>
                      <option value="Sq.Yards">Sq.Yards</option>
                      <option value="Cents">Cents</option>
                    </select>
                  </div>
                </div>

                <h4 style={{ margin: '2rem 0 1rem', color: 'var(--primary)', fontSize: '1.3rem' }}>
                  Ownership Details
                </h4>
                {formData.owners.map((owner, index) => (
                  <div key={index} style={{
                    background: 'var(--background)',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    marginBottom: '1rem',
                    borderLeft: '4px solid var(--secondary)'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '1rem'
                    }}>
                      <div style={{ fontWeight: 600, color: 'var(--primary)' }}>
                        Owner {index + 1}
                      </div>
                      {formData.owners.length > 1 && (
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => removeOwner(index)}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Owner Name *</label>
                        <input
                          type="text"
                          value={owner.name}
                          onChange={(e) => handleOwnerChange(index, 'name', e.target.value)}
                          required
                          placeholder="Full name"
                        />
                      </div>
                      <div className="form-group">
                        <label>Mobile Number *</label>
                        <input
                          type="tel"
                          value={owner.mobile}
                          onChange={(e) => handleOwnerChange(index, 'mobile', e.target.value)}
                          required
                          placeholder="10-digit mobile"
                          pattern="[0-9]{10}"
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={addOwner}
                  style={{ width: '100%', marginBottom: '1.5rem' }}
                >
                  + Add Another Owner
                </button>

                <h4 style={{ margin: '2rem 0 1rem', color: 'var(--primary)', fontSize: '1.3rem' }}>
                  Contact Person
                </h4>
                <div className="form-row">
                  <div className="form-group">
                    <label>Contact Person Name *</label>
                    <input
                      type="text"
                      name="contactName"
                      value={formData.contactName}
                      onChange={handleInputChange}
                      required
                      placeholder="Name"
                    />
                  </div>
                  <div className="form-group">
                    <label>Contact Mobile *</label>
                    <input
                      type="tel"
                      name="contactMobile"
                      value={formData.contactMobile}
                      onChange={handleInputChange}
                      required
                      placeholder="10-digit mobile"
                      pattern="[0-9]{10}"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Additional Notes</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Any additional information..."
                  />
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-accent">
                    Create Project
                  </button>
                </div>
                                      // At the end of NewProjects component, before closing div
                      <button 
                        className="fab"
                          onClick={() => setShowModal(true)}
                          aria-label="Add new project"
                      >
                          +
                     </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default NewProjects;
