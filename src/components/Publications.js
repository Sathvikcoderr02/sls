import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import { API_ENDPOINTS } from '../config/api';
import './Publications.css';

const Publications = () => {
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedYear, setSelectedYear] = useState('all');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [availableYears, setAvailableYears] = useState([]);
  const [availableDepartments, setAvailableDepartments] = useState([]);

  const fetchPublications = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedYear !== 'all') {
        params.append('year', selectedYear);
      }
      if (selectedDepartment !== 'all') {
        params.append('department', selectedDepartment);
      }

      const response = await fetch(`${API_ENDPOINTS.FACULTY.GET_ALL}/publications?${params}`);
      if (!response.ok) {
        throw new Error('Failed to fetch publications');
      }
      
      const data = await response.json();
      setPublications(data);
      
      // Extract unique years and departments for filters
      const years = [...new Set(data.map(pub => pub.year))].sort((a, b) => b - a);
      const departments = [...new Set(data.map(pub => pub.facultyDepartment))].sort();
      
      setAvailableYears(years);
      setAvailableDepartments(departments);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [selectedYear, selectedDepartment]);

  useEffect(() => {
    fetchPublications();
  }, [fetchPublications]);

  const handleYearFilter = (year) => {
    setSelectedYear(year);
  };

  const handleDepartmentFilter = (department) => {
    setSelectedDepartment(department);
  };

  if (loading) {
    return (
      <div className="publications-page">
        <Header />
        <div className="publications-container">
          <div className="loading">Loading publications...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="publications-page">
        <Header />
        <div className="publications-container">
          <div className="error">Error: {error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="publications-page">
      <Header />
      
      <div className="publications-container">
        <div className="publications-header">
          <h1>Publications</h1>
          <p>Research publications and academic work from the School of Life Sciences</p>
        </div>

        <div className="publications-content">
          <div className="publications-filters">
            <div className="filter-section">
              <h3>Filter by Year</h3>
              <div className="year-filters">
                <button 
                  className={`filter-btn ${selectedYear === 'all' ? 'active' : ''}`}
                  onClick={() => handleYearFilter('all')}
                >
                  All
                </button>
                {availableYears.map(year => (
                  <button 
                    key={year}
                    className={`filter-btn ${selectedYear === year.toString() ? 'active' : ''}`}
                    onClick={() => handleYearFilter(year.toString())}
                  >
                    {year}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="filter-section">
              <h3>Filter by Department</h3>
              <div className="department-filters">
                <button 
                  className={`filter-btn ${selectedDepartment === 'all' ? 'active' : ''}`}
                  onClick={() => handleDepartmentFilter('all')}
                >
                  All Departments
                </button>
                {availableDepartments.map(dept => (
                  <button 
                    key={dept}
                    className={`filter-btn ${selectedDepartment === dept ? 'active' : ''}`}
                    onClick={() => handleDepartmentFilter(dept)}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="publications-list">
            {publications.length === 0 ? (
              <div className="no-publications">
                <h3>No Publications Found</h3>
                <p>No publications match your current filter criteria.</p>
              </div>
            ) : (
              publications.map((publication, index) => (
                <div key={publication._id || index} className="publication-item">
                  <div className="publication-header">
                    <h3>{publication.title}</h3>
                    <span className="publication-year">{publication.year}</span>
                  </div>
                  <div className="publication-authors">
                    <strong>Authors:</strong> {publication.authors}
                  </div>
                  <div className="publication-journal">
                    <strong>Journal:</strong> {publication.journal}
                    {publication.volume && `, Volume ${publication.volume}`}
                    {publication.issue && `, Issue ${publication.issue}`}
                    {publication.pages && `, Pages ${publication.pages}`}
                  </div>
                  <div className="publication-faculty">
                    <strong>Faculty:</strong> 
                    <Link to={`/professor/${publication.facultyId}/${publication.facultyName.toLowerCase().replace(/\s+/g, '-')}`} className="faculty-link">
                      {publication.facultyName}
                    </Link>
                    <span className="faculty-department">({publication.facultyDepartment})</span>
                  </div>
                  {publication.abstract && (
                    <div className="publication-abstract">
                      <strong>Abstract:</strong> {publication.abstract}
                    </div>
                  )}
                  <div className="publication-links">
                    {publication.doi && (
                      <a href={`https://doi.org/${publication.doi}`} target="_blank" rel="noopener noreferrer" className="publication-link">
                        DOI: {publication.doi}
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Publications;
