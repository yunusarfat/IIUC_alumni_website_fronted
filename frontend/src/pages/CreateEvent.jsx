import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EventAPI from '../eventapi';

const CreateEvent = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    event_date: '',
    registration_deadline: '',
    price: '',
    allowed_departments: [],
    allowed_batches: [],
    allowed_districts: [],
    allowed_upazilas: []
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  // Options for multi-selects
  const departmentOptions = ['CSE', 'EEE', 'CE', 'ME', 'IPE'];
  const batchOptions = Array.from({length: 20}, (_, i) => 55 + i);
  const districtOptions = ['Chattogram', 'Dhaka', 'Sylhet', 'Rajshahi'];
  const upazilaOptions = ['Satkania', 'Pahartali', 'Mirpur', 'Uttara'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleMultiSelect = (field, value, isChecked) => {
    setFormData(prev => ({
      ...prev,
      [field]: isChecked 
        ? [...prev[field], value]
        : prev[field].filter(item => item !== value)
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.event_date) newErrors.event_date = 'Event date is required';
    if (!formData.registration_deadline) newErrors.registration_deadline = 'Deadline is required';
    if (!formData.price || isNaN(formData.price)) newErrors.price = 'Valid price is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const eventData = {
        ...formData,
        event_date: new Date(formData.event_date).toISOString(),
        registration_deadline: new Date(formData.registration_deadline).toISOString(),
        price: Number(formData.price)
      };

      await EventAPI.createEvent(eventData);
      navigate('/admindash');
      
    } catch (err) {
      console.error('Event creation error:', err);
      if (err.response?.status === 403) {
        setApiError('Admin access denied');
      } else if (err.response?.data) {
        setApiError(JSON.stringify(err.response.data));
      } else {
        setApiError('Failed to create event');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Check if an option is selected
  const isSelected = (field, value) => {
    return formData[field].includes(value);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Create New Event</h1>
        <button style={styles.backButton} onClick={() => navigate(-1)}>
          Back
        </button>
      </div>

      <div style={styles.formContainer}>
        {apiError && <div style={styles.errorAlert}>{apiError}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Basic Info */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Event Information</h3>
            <div style={styles.formGroup}>
              <label style={styles.label}>Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                style={errors.title ? styles.inputError : styles.input}
              />
              {errors.title && <span style={styles.errorText}>{errors.title}</span>}
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                style={errors.description ? styles.textareaError : styles.textarea}
              />
              {errors.description && <span style={styles.errorText}>{errors.description}</span>}
            </div>

            <div style={styles.row}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Event Date *</label>
                <input
                  type="datetime-local"
                  name="event_date"
                  value={formData.event_date}
                  onChange={handleChange}
                  style={errors.event_date ? styles.inputError : styles.input}
                />
                {errors.event_date && <span style={styles.errorText}>{errors.event_date}</span>}
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Registration Deadline *</label>
                <input
                  type="datetime-local"
                  name="registration_deadline"
                  value={formData.registration_deadline}
                  onChange={handleChange}
                  style={errors.registration_deadline ? styles.inputError : styles.input}
                />
                {errors.registration_deadline && <span style={styles.errorText}>{errors.registration_deadline}</span>}
              </div>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Price (BDT) *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="0"
                style={errors.price ? styles.inputError : styles.input}
              />
              {errors.price && <span style={styles.errorText}>{errors.price}</span>}
            </div>
          </div>

          {/* Eligibility Criteria */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Eligibility Criteria</h3>
            
            {/* Departments */}
            <div style={styles.formGroup}>
              <label style={styles.label}>Allowed Departments</label>
              <div style={styles.checkboxGroup}>
                {departmentOptions.map(dept => (
                  <label key={dept} style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={isSelected('allowed_departments', dept)}
                      onChange={(e) => handleMultiSelect('allowed_departments', dept, e.target.checked)}
                      style={styles.checkboxInput}
                    />
                    {dept}
                  </label>
                ))}
              </div>
            </div>

            {/* Batches */}
            <div style={styles.formGroup}>
              <label style={styles.label}>Allowed Batches</label>
              <div style={styles.checkboxGroup}>
                {batchOptions.map(batch => (
                  <label key={batch} style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={isSelected('allowed_batches', batch)}
                      onChange={(e) => handleMultiSelect('allowed_batches', batch, e.target.checked)}
                      style={styles.checkboxInput}
                    />
                    Batch {batch}
                  </label>
                ))}
              </div>
            </div>

            <div style={styles.row}>
              {/* Districts */}
              <div style={styles.formGroup}>
                <label style={styles.label}>Allowed Districts</label>
                <div style={styles.checkboxGroup}>
                  {districtOptions.map(district => (
                    <label key={district} style={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        checked={isSelected('allowed_districts', district)}
                        onChange={(e) => handleMultiSelect('allowed_districts', district, e.target.checked)}
                        style={styles.checkboxInput}
                      />
                      {district}
                    </label>
                  ))}
                </div>
              </div>

              {/* Upazilas */}
              <div style={styles.formGroup}>
                <label style={styles.label}>Allowed Upazilas</label>
                <div style={styles.checkboxGroup}>
                  {upazilaOptions.map(upazila => (
                    <label key={upazila} style={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        checked={isSelected('allowed_upazilas', upazila)}
                        onChange={(e) => handleMultiSelect('allowed_upazilas', upazila, e.target.checked)}
                        style={styles.checkboxInput}
                      />
                      {upazila}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            style={isSubmitting ? styles.submitButtonDisabled : styles.submitButton}
          >
            {isSubmitting ? 'Creating...' : 'Create Event'}
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem'
  },
  title: {
    fontSize: '2rem',
    color: '#2563eb',
    margin: 0
  },
  backButton: {
    backgroundColor: '#e2e8f0',
    color: '#1e293b',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500'
  },
  formContainer: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '2rem',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem'
  },
  section: {
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    padding: '1.5rem'
  },
  sectionTitle: {
    marginTop: 0,
    marginBottom: '1rem',
    color: '#334155'
  },
  row: {
    display: 'flex',
    gap: '1rem',
    '@media (max-width: 768px)': {
      flexDirection: 'column'
    }
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    marginBottom: '1rem'
  },
  label: {
    fontWeight: '500',
    color: '#334155'
  },
  input: {
    padding: '0.75rem',
    border: '1px solid #e2e8f0',
    borderRadius: '4px',
    fontSize: '1rem'
  },
  inputError: {
    padding: '0.75rem',
    border: '1px solid #f87171',
    borderRadius: '4px',
    fontSize: '1rem',
    backgroundColor: '#fef2f2'
  },
  textarea: {
    padding: '0.75rem',
    border: '1px solid #e2e8f0',
    borderRadius: '4px',
    fontSize: '1rem',
    resize: 'vertical',
    minHeight: '100px'
  },
  textareaError: {
    padding: '0.75rem',
    border: '1px solid #f87171',
    borderRadius: '4px',
    fontSize: '1rem',
    backgroundColor: '#fef2f2',
    resize: 'vertical',
    minHeight: '100px'
  },
  checkboxGroup: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
    gap: '0.5rem',
    padding: '0.5rem',
    border: '1px solid #e2e8f0',
    borderRadius: '4px',
    backgroundColor: '#f8fafc'
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    cursor: 'pointer',
    padding: '0.25rem'
  },
  checkboxInput: {
    width: '1rem',
    height: '1rem',
    cursor: 'pointer'
  },
  errorAlert: {
    backgroundColor: '#fee2e2',
    color: '#b91c1c',
    padding: '1rem',
    borderRadius: '4px',
    marginBottom: '1.5rem'
  },
  errorText: {
    color: '#dc2626',
    fontSize: '0.875rem'
  },
  submitButton: {
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '4px',
    fontSize: '1rem',
    fontWeight: '500',
    cursor: 'pointer',
    alignSelf: 'flex-start'
  },
  submitButtonDisabled: {
    backgroundColor: '#9ca3af',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '4px',
    fontSize: '1rem',
    fontWeight: '500',
    cursor: 'not-allowed',
    alignSelf: 'flex-start'
  }
};

export default CreateEvent;