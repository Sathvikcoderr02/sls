import React, { useState, useEffect } from 'react';
import './PageManagement.css';

const PageManagement = () => {
  const [pages, setPages] = useState([]);
  const [editingPage, setEditingPage] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    slug: '',
    metaDescription: '',
    isPublished: false
  });

  // Load pages data (in real app, this would come from API)
  useEffect(() => {
    setPages([
      {
        id: 1,
        title: 'About SOLS',
        slug: 'about',
        content: 'The School of Life Sciences (SOLS) is a premier institution dedicated to advancing research and education in life sciences.',
        metaDescription: 'Learn about the School of Life Sciences at University of Hyderabad',
        isPublished: true,
        lastUpdated: '2024-01-15'
      },
      {
        id: 2,
        title: 'Research Programs',
        slug: 'research',
        content: 'Our research programs focus on cutting-edge areas of life sciences including computational biology, genomics, and biotechnology.',
        metaDescription: 'Explore our research programs and initiatives',
        isPublished: true,
        lastUpdated: '2024-01-10'
      },
      {
        id: 3,
        title: 'Admissions',
        slug: 'admissions',
        content: 'Information about admission requirements, application process, and important dates for various programs.',
        metaDescription: 'Admission information for SOLS programs',
        isPublished: false,
        lastUpdated: '2024-01-05'
      }
    ]);
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingPage) {
      // Update existing page
      setPages(prev => prev.map(p => 
        p.id === editingPage.id 
          ? { ...p, ...formData, lastUpdated: new Date().toISOString().split('T')[0] }
          : p
      ));
    } else {
      // Add new page
      const newPage = {
        ...formData,
        id: Date.now(),
        lastUpdated: new Date().toISOString().split('T')[0]
      };
      setPages(prev => [...prev, newPage]);
    }
    
    // Reset form
    setFormData({
      title: '',
      content: '',
      slug: '',
      metaDescription: '',
      isPublished: false
    });
    setEditingPage(null);
  };

  const handleEdit = (page) => {
    setFormData(page);
    setEditingPage(page);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this page?')) {
      setPages(prev => prev.filter(p => p.id !== id));
    }
  };

  const togglePublish = (id) => {
    setPages(prev => prev.map(p => 
      p.id === id 
        ? { ...p, isPublished: !p.isPublished, lastUpdated: new Date().toISOString().split('T')[0] }
        : p
    ));
  };

  const cancelEdit = () => {
    setEditingPage(null);
    setFormData({
      title: '',
      content: '',
      slug: '',
      metaDescription: '',
      isPublished: false
    });
  };

  return (
    <div className="page-management">
      <div className="page-header">
        <h2>Page Management</h2>
        <button 
          className="add-page-btn"
          onClick={() => setEditingPage({})}
        >
          Add New Page
        </button>
      </div>

      {/* Add/Edit Form */}
      {editingPage && (
        <div className="page-form-container">
          <div className="page-form">
            <h3>{editingPage.id ? 'Edit Page' : 'Add New Page'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Page Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>URL Slug *</label>
                  <input
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g., about-sols"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Meta Description</label>
                <input
                  type="text"
                  name="metaDescription"
                  value={formData.metaDescription}
                  onChange={handleInputChange}
                  placeholder="Brief description for search engines"
                />
              </div>

              <div className="form-group">
                <label>Page Content *</label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  rows="10"
                  required
                  placeholder="Enter the page content here..."
                />
              </div>

              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="isPublished"
                    checked={formData.isPublished}
                    onChange={handleInputChange}
                  />
                  <span className="checkmark"></span>
                  Publish this page
                </label>
              </div>

              <div className="form-actions">
                <button type="submit" className="save-btn">
                  {editingPage.id ? 'Update' : 'Create'} Page
                </button>
                <button type="button" onClick={cancelEdit} className="cancel-btn">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pages List */}
      <div className="pages-list">
        {pages.map(page => (
          <div key={page.id} className="page-card">
            <div className="page-info">
              <div className="page-header-info">
                <h3>{page.title}</h3>
                <div className="page-status">
                  <span className={`status-badge ${page.isPublished ? 'published' : 'draft'}`}>
                    {page.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>
              </div>
              <p className="page-slug">/{page.slug}</p>
              <p className="page-content-preview">{page.content.substring(0, 150)}...</p>
              <p className="page-meta">{page.metaDescription}</p>
              <p className="page-date">Last updated: {page.lastUpdated}</p>
            </div>
            <div className="page-actions">
              <button 
                onClick={() => handleEdit(page)}
                className="edit-btn"
              >
                Edit
              </button>
              <button 
                onClick={() => togglePublish(page.id)}
                className={`publish-btn ${page.isPublished ? 'unpublish' : 'publish'}`}
              >
                {page.isPublished ? 'Unpublish' : 'Publish'}
              </button>
              <button 
                onClick={() => handleDelete(page.id)}
                className="delete-btn"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PageManagement;
