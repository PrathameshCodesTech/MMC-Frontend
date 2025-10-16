import { useState, useEffect, useMemo } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import styled from 'styled-components';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import toast from 'react-hot-toast';
import axios from 'axios';

// Import your custom components (you'll need to create these)
import Button from '../common/Button';
import Input from '../common/Input';
import Modal from '../common/Modal';

// Calendar icon SVG as data URL
const CalendarIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'/%3E%3C/svg%3E";

// Screen sizes for responsive design
const screenSizes = {
  S: 640,
  M: 768,
  L: 1024,
  XL: 1280,
};

// Styled Components
const FormContainer = styled.div`
  max-height: 70vh;
  overflow-y: auto;
  padding-right: 8px;
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
  }
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  
  @media (max-width: ${screenSizes.S}px) {
    grid-template-columns: 1fr;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  
  @media (max-width: ${screenSizes.S}px) {
    flex-direction: column;
  }
`;

const SelectWrapper = styled.div`
  position: relative;
  
  select {
    width: 100%;
    padding: 12px 16px;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    font-size: 16px;
    background: white;
    transition: all 0.2s ease;
    appearance: none;
    background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
    background-position: right 12px center;
    background-repeat: no-repeat;
    background-size: 16px;
    padding-right: 40px;
    
    &:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  color: #6b7280;
`;

const BackButton = styled.button`
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  color: #3b82f6;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0.75rem 1rem;
  margin-bottom: 1.5rem;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
    border-color: #3b82f6;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
  }
`;

const DateRangeContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1rem;
  
  @media (max-width: ${screenSizes.S}px) {
    grid-template-columns: 1fr;
  }
`;

const DatePickerWrapper = styled.div`
  position: relative;
  
  .react-datepicker-wrapper {
    width: 100%;
  }
  
  .react-datepicker-popper {
    z-index: 3;
  }
`;

const DateInputLabel = styled.label`
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
`;

const DateInput = styled.div`
  position: relative;
  
  input {
    width: 100%;
    padding: 12px 16px 12px 40px;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    font-size: 16px;
    background-color: white;
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }
    
    &.error {
      border-color: #ef4444;
    }
  }
  
  .calendar-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    width: 16px;
    height: 16px;
    pointer-events: none;
  }
`;

const ErrorMessage = styled.div`
  color: #ef4444;
  font-size: 12px;
  margin-top: 4px;
`;

const PricingBreakdownContainer = styled.div`
  padding: 1.5rem 0;
  max-width: 100%;
`;

const PricingItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem;
  margin-bottom: 0.75rem;
  background: ${props => props.isTotal ? 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)' : '#ffffff'};
  border: ${props => props.isTotal ? '2px solid #3b82f6' : '1px solid #e5e7eb'};
  border-radius: 1rem;
  box-shadow: ${props => props.isTotal ? '0 8px 25px -5px rgba(59, 130, 246, 0.25)' : '0 2px 8px rgba(0, 0, 0, 0.08)'};
  transition: all 0.2s ease;
  
  &:hover {
    transform: ${props => props.isTotal ? 'none' : 'translateY(-1px)'};
    box-shadow: ${props => props.isTotal ? '0 8px 25px -5px rgba(59, 130, 246, 0.25)' : '0 4px 12px rgba(0, 0, 0, 0.12)'};
  }
`;

const PricingItemLabel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const PricingItemMainLabel = styled.span`
  color: ${props => props.isTotal ? '#0369a1' : '#374151'};
  font-weight: ${props => props.isTotal ? '600' : '500'};
  font-size: ${props => props.isTotal ? '1rem' : '0.875rem'};
`;

const PricingItemSubLabel = styled.span`
  color: #6b7280;
  font-size: 0.75rem;
  font-weight: 400;
`;

const PricingItemValue = styled.span`
  color: ${props => props.isTotal ? '#0c4a6e' : '#111827'};
  font-weight: ${props => props.isTotal ? '700' : '600'};
  font-size: ${props => props.isTotal ? '1.25rem' : '1rem'};
`;

const PricingSummary = styled.div`
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 1.5rem;
  margin: 1.5rem 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
`;

const PricingSummaryTitle = styled.h4`
  font-size: 1rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &::before {
    content: '💡';
    font-size: 1.125rem;
  }
`;

const PricingSummaryText = styled.p`
  font-size: 0.875rem;
  color: #4b5563;
  margin: 0;
  line-height: 1.6;
`;

const LoadingText = styled.div`
  font-size: 0.875rem;
  font-weight: 500;
`;

const ErrorContainer = styled.div`
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 0.75rem;
  padding: 1rem;
  margin: 1rem 0;
  text-align: center;
`;

const ErrorText = styled.div`
  color: #dc2626;
  font-size: 0.875rem;
  font-weight: 500;
`;

// Validation schema
const validationSchema = Yup.object({
  fullName: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .required('Full name is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  phone: Yup.string()
    .min(10, 'Phone number must be at least 10 digits')
    .required('Phone number is required'),
  country: Yup.string()
    .required('Country is required'),
  entityName: Yup.string()
    .min(2, 'Entity name must be at least 2 characters')
    .required('Entity name is required'),
  financialYearEnd: Yup.string()
    .required('Financial year end is required'),
  migrationStartDate: Yup.date()
    .required('Migration start date is required'),
  migrationEndDate: Yup.date()
    .required('Migration end date is required')
    .min(Yup.ref('migrationStartDate'), 'End date must be after start date'),
});

// Helper function to generate user ID
const generateUserId = (email) => {
  const timestamp = Date.now();
  const emailHash = email.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return `user_${emailHash}_${timestamp}`;
};

const MigrationModal = ({ isOpen, onClose, onContinue }) => {
  const [showCostBreakdown, setShowCostBreakdown] = useState(false);
  const [pricingData, setPricingData] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [calculationError, setCalculationError] = useState(null);

  // Get saved migration data from localStorage
  const getSavedData = () => {
    const saved = localStorage.getItem('migrationData');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        return {
          fullName: data.fullName || '',
          email: data.email || '',
          phone: data.phone || '',
          country: data.country || '',
          entityName: data.entityName || '',
          financialYearEnd: data.financialYearEnd || '',
          migrationStartDate: data.migrationStartDate ? new Date(data.migrationStartDate) : null,
          migrationEndDate: data.migrationEndDate ? new Date(data.migrationEndDate) : null,
        };
      } catch (e) {
        return {};
      }
    }
    return {};
  };

  const initialValues = useMemo(() => ({
    fullName: '',
    email: '',
    phone: '',
    country: '',
    entityName: '',
    financialYearEnd: '',
    migrationStartDate: null,
    migrationEndDate: null,
    ...getSavedData(),
  }), []);

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setIsCalculating(true);
      setCalculationError(null);
      
      try {
        // Format dates for API
        const startDate = values.migrationStartDate instanceof Date 
          ? values.migrationStartDate.toISOString().split('T')[0]
          : new Date(values.migrationStartDate).toISOString().split('T')[0];
        
        const endDate = values.migrationEndDate instanceof Date 
          ? values.migrationEndDate.toISOString().split('T')[0]
          : new Date(values.migrationEndDate).toISOString().split('T')[0];
        
        // Call your Django API here
        const apiUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
        const response = await axios.post(`${apiUrl}/calculate-pricing/`, {
          country: values.country,
          start_date: startDate,
          end_date: endDate,
        });
        
        if (response.data.success) {
          setPricingData(response.data.data);
          setShowCostBreakdown(true);
        } else {
          setCalculationError('Failed to calculate pricing. Please try again.');
          toast.error('Failed to calculate pricing');
        }
      } catch (error) {
        console.error('Pricing calculation error:', error);
        setCalculationError('Failed to calculate pricing. Please try again.');
        toast.error('Failed to calculate pricing');
      } finally {
        setIsCalculating(false);
      }
    },
  });

  const handleDateChange = (field, date) => {
    formik.setFieldValue(field, date);
    if (calculationError) {
      setCalculationError(null);
    }
  };

  const handleContinue = () => {
    if (!formik.values.email) return;
    
    // Generate unique user ID
    const user_id = generateUserId(formik.values.email);
    
    // Create migration data object
    const migrationData = {
      fullName: formik.values.fullName,
      email: formik.values.email,
      phone: formik.values.phone,
      country: formik.values.country,
      entityName: formik.values.entityName,
      financialYearEnd: formik.values.financialYearEnd,
      migrationStartDate: formik.values.migrationStartDate,
      migrationEndDate: formik.values.migrationEndDate,
      user_id: user_id
    };
    
    // Save to localStorage
    localStorage.setItem('migrationData', JSON.stringify(migrationData));
    localStorage.setItem('user_id', user_id);
    localStorage.setItem('platform', 'xero');
    localStorage.setItem('email_id', formik.values.email);
    localStorage.setItem('client_name', formik.values.entityName);
    
    toast.success('Migration data saved!');
    
    // Call the onContinue callback
    onContinue(migrationData);
  };

  const handleBackToForm = () => {
    setShowCostBreakdown(false);
  };

  const handleClose = () => {
    setShowCostBreakdown(false);
    setPricingData(null);
    setIsCalculating(false);
    setCalculationError(null);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={showCostBreakdown ? 'Migration Cost Breakdown' : 'Migration Information'}
      maxWidth="600px"
    >
      {showCostBreakdown ? (
        <PricingBreakdownContainer>
          <BackButton onClick={handleBackToForm}>
            ← Back to change period duration
          </BackButton>
          
          {pricingData && (
            <>
              <div>
                {pricingData.breakdown.map((item, index) => (
                  <PricingItem key={index} isTotal={false}>
                    <PricingItemLabel>
                      <PricingItemMainLabel>
                        {item.tier === 'CurrentYear' ? '📅' : '📚'} {item.period}
                      </PricingItemMainLabel>
                      <PricingItemSubLabel>
                        {item.tier === 'CurrentYear' ? 'Current year data' : 
                         `${item.years_count || 0} historical year${(item.years_count || 0) > 1 ? 's' : ''}`}
                      </PricingItemSubLabel>
                    </PricingItemLabel>
                    <PricingItemValue>
                      {item.currency} {item.amount.toLocaleString()}
                    </PricingItemValue>
                  </PricingItem>
                ))}
                
                <PricingItem isTotal={true}>
                  <PricingItemLabel>
                    <PricingItemMainLabel isTotal={true}>💰 Total Migration Cost</PricingItemMainLabel>
                    <PricingItemSubLabel>
                      {pricingData.years_span} year{pricingData.years_span > 1 ? 's' : ''} of data
                    </PricingItemSubLabel>
                  </PricingItemLabel>
                  <PricingItemValue isTotal={true}>
                    {pricingData.currency} {pricingData.total_amount.toLocaleString()}
                  </PricingItemValue>
                </PricingItem>
              </div>

              <PricingSummary>
                <PricingSummaryTitle>Pricing Summary</PricingSummaryTitle>
                <PricingSummaryText>
                  • Current year rate: {pricingData.currency} {pricingData.pricing_details.current_year_rate.toLocaleString()} per year<br/>
                  • Historical year rate: {pricingData.currency} {pricingData.pricing_details.historical_year_rate.toLocaleString()} per year<br/>
                  • Region: {pricingData.region} • Period: {pricingData.start_date} to {pricingData.end_date}
                </PricingSummaryText>
              </PricingSummary>

              <ButtonGroup>
                <button
                  type="button"
                  onClick={handleClose}
                  style={{
                    background: '#6B7280',
                    color: 'white',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    border: 'none',
                    width: '100%',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '600'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleContinue}
                  style={{
                    background: '#2ba9ec',
                    color: 'white',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    border: 'none',
                    width: '100%',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '600'
                  }}
                >
                  Continue to Xero
                </button>
              </ButtonGroup>
            </>
          )}
        </PricingBreakdownContainer>
      ) : (
        <FormContainer>
          <form onSubmit={formik.handleSubmit}>
            <Input
              label="Full Name *"
              name="fullName"
              placeholder="Enter your full name"
              value={formik.values.fullName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.fullName && formik.errors.fullName}
            />

            <Input
              label="Email Address *"
              name="email"
              type="email"
              placeholder="Enter your email address"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && formik.errors.email}
            />

            <FormRow>
              <Input
                label="Phone Number *"
                name="phone"
                type="tel"
                placeholder="Enter phone number"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.phone && formik.errors.phone}
              />
              <SelectWrapper>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>
                  Country *
                </label>
                <select
                  name="country"
                  value={formik.values.country}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  style={{ 
                    borderColor: formik.touched.country && formik.errors.country ? '#ef4444' : '#d1d5db' 
                  }}
                >
                  <option value="">Select Country</option>
                  <option value="AU">Australia (AUD)</option>
                  <option value="GB">United Kingdom (GBP)</option>
                  <option value="US">United States (USD)</option>
                  <option value="Other">Other</option>
                </select>
                {formik.touched.country && formik.errors.country && (
                  <ErrorMessage>{formik.errors.country}</ErrorMessage>
                )}
              </SelectWrapper>
            </FormRow>

            <FormRow>
              <Input
                label="Name of Entity to be Migrated *"
                name="entityName"
                placeholder="Enter your business/entity name"
                value={formik.values.entityName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.entityName && formik.errors.entityName}
              />
              <SelectWrapper>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>
                  Financial Year End Month *
                </label>
                <select
                  name="financialYearEnd"
                  value={formik.values.financialYearEnd}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  style={{ 
                    borderColor: formik.touched.financialYearEnd && formik.errors.financialYearEnd ? '#ef4444' : '#d1d5db' 
                  }}
                >
                  <option value="">Select Month</option>
                  <option value="January">January</option>
                  <option value="February">February</option>
                  <option value="March">March</option>
                  <option value="April">April</option>
                  <option value="May">May</option>
                  <option value="June">June</option>
                  <option value="July">July</option>
                  <option value="August">August</option>
                  <option value="September">September</option>
                  <option value="October">October</option>
                  <option value="November">November</option>
                  <option value="December">December</option>
                </select>
                {formik.touched.financialYearEnd && formik.errors.financialYearEnd && (
                  <ErrorMessage>{formik.errors.financialYearEnd}</ErrorMessage>
                )}
              </SelectWrapper>
            </FormRow>

            <DateRangeContainer>
              <DatePickerWrapper>
                <DateInputLabel>Migration Start Date *</DateInputLabel>
                <DateInput>
                  <img src={CalendarIcon} alt="Calendar" className="calendar-icon" />
                  <DatePicker
                    selected={formik.values.migrationStartDate}
                    onChange={(date) => handleDateChange('migrationStartDate', date)}
                    onBlur={formik.handleBlur}
                    name="migrationStartDate"
                    dateFormat="dd/MM/yyyy"
                    placeholderText="Select start date"
                    className={formik.touched.migrationStartDate && formik.errors.migrationStartDate ? 'error' : ''}
                    maxDate={new Date()}
                    showYearDropdown
                    showMonthDropdown
                    dropdownMode="select"
                  />
                </DateInput>
                {formik.touched.migrationStartDate && formik.errors.migrationStartDate && (
                  <ErrorMessage>{formik.errors.migrationStartDate}</ErrorMessage>
                )}
              </DatePickerWrapper>

              <DatePickerWrapper>
                <DateInputLabel>Migration End Date *</DateInputLabel>
                <DateInput>
                  <img src={CalendarIcon} alt="Calendar" className="calendar-icon" />
                  <DatePicker
                    selected={formik.values.migrationEndDate}
                    onChange={(date) => handleDateChange('migrationEndDate', date)}
                    onBlur={formik.handleBlur}
                    name="migrationEndDate"
                    dateFormat="dd/MM/yyyy"
                    placeholderText="Select end date"
                    className={formik.touched.migrationEndDate && formik.errors.migrationEndDate ? 'error' : ''}
                    minDate={formik.values.migrationStartDate || new Date()}
                    showYearDropdown
                    showMonthDropdown
                    dropdownMode="select"
                  />
                </DateInput>
                {formik.touched.migrationEndDate && formik.errors.migrationEndDate && (
                  <ErrorMessage>{formik.errors.migrationEndDate}</ErrorMessage>
                )}
              </DatePickerWrapper>
            </DateRangeContainer>

            {calculationError && (
              <ErrorContainer>
                <ErrorText>{calculationError}</ErrorText>
              </ErrorContainer>
            )}

            <ButtonGroup>
              <button
                type="button"
                onClick={handleClose}
                disabled={isCalculating}
                style={{
                  background: '#6B7280',
                  color: 'white',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  border: 'none',
                  width: '100%',
                  cursor: isCalculating ? 'not-allowed' : 'pointer',
                  fontSize: '16px',
                  fontWeight: '600',
                  opacity: isCalculating ? 0.6 : 1
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!formik.isValid || isCalculating}
                style={{
                  background: '#3B82F6',
                  color: 'white',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  border: 'none',
                  width: '100%',
                  cursor: (!formik.isValid || isCalculating) ? 'not-allowed' : 'pointer',
                  fontSize: '16px',
                  fontWeight: '600',
                  opacity: (!formik.isValid || isCalculating) ? 0.6 : 1
                }}
              >
                {isCalculating ? (
                  <LoadingContainer>
                    <LoadingText>Calculating...</LoadingText>
                  </LoadingContainer>
                ) : (
                  'Calculate Cost'
                )}
              </button>
            </ButtonGroup>
          </form>
        </FormContainer>
      )}
    </Modal>
  );
};

export default MigrationModal;