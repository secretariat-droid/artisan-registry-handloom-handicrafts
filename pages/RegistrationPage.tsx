
import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArtisanType, Artisan } from '../types';
import { useAppContext } from '../context/AppContext';
import { STATES_DISTRICTS, HANDLOOM_CRAFTS, HANDICRAFT_CRAFTS } from '../constants';

const RegistrationPage: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();
  const { addArtisan } = useAppContext();
  
  const registrationType = type === 'handloom' ? ArtisanType.Handloom : ArtisanType.Handicraft;

  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    gender: 'Male',
    phone: '',
    email: '',
    address: '',
    state: '',
    district: '',
    aadhaarId: '',
    skillCraftType: '',
    photo: '',
    trainingCertification: ''
  });
  
  const [districts, setDistricts] = useState<string[]>([]);
  const [crafts, setCrafts] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (formData.state) {
      setDistricts(STATES_DISTRICTS[formData.state] || []);
      setFormData(f => ({ ...f, district: '' }));
    } else {
      setDistricts([]);
    }
  }, [formData.state]);
  
  useEffect(() => {
    setCrafts(registrationType === ArtisanType.Handloom ? HANDLOOM_CRAFTS : HANDICRAFT_CRAFTS);
    setFormData(f => ({...f, skillCraftType: ''}));
  }, [registrationType]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photo: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newArtisan: Artisan = {
      id: new Date().toISOString(),
      fullName: formData.fullName,
      age: parseInt(formData.age, 10),
      gender: formData.gender as 'Male' | 'Female' | 'Other',
      phone: formData.phone,
      email: formData.email,
      address: formData.address,
      state: formData.state,
      district: formData.district,
      aadhaarId: formData.aadhaarId,
      skillCraftType: formData.skillCraftType,
      photo: formData.photo,
      trainingCertification: formData.trainingCertification,
      registrationType: registrationType
    };
    addArtisan(newArtisan);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg text-center">
            <svg className="w-16 h-16 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <h2 className="text-2xl font-bold text-gray-800 mt-4">Registration Successful!</h2>
            <p className="text-gray-600 mt-2">You have successfully registered with NEHHDC.com</p>
            <button
              onClick={() => navigate('/')}
              className="mt-6 w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Back to Home
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-2">
          {registrationType} Artisan Registration
        </h1>
        <p className="text-center text-gray-500 mb-8">Please fill out the form below to register.</p>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} required />
          <InputField label="Age" name="age" type="number" value={formData.age} onChange={handleChange} required />
          <SelectField label="Gender" name="gender" value={formData.gender} onChange={handleChange} options={['Male', 'Female', 'Other']} required />
          <InputField label="Phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} required />
          <InputField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required className="md:col-span-2" />
          <InputField label="Address" name="address" value={formData.address} onChange={handleChange} required className="md:col-span-2" />
          <SelectField label="State" name="state" value={formData.state} onChange={handleChange} options={Object.keys(STATES_DISTRICTS)} required />
          <SelectField label="District" name="district" value={formData.district} onChange={handleChange} options={districts} required disabled={!formData.state} />
          <InputField label="Aadhaar/ID" name="aadhaarId" value={formData.aadhaarId} onChange={handleChange} required />
          <SelectField label="Skill/Craft Type" name="skillCraftType" value={formData.skillCraftType} onChange={handleChange} options={crafts} required />
          <InputField label="Training/Certification (optional)" name="trainingCertification" value={formData.trainingCertification} onChange={handleChange} className="md:col-span-2" />
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload Photo (optional)</label>
            <input type="file" name="photo" onChange={handleFileChange} accept="image/*" className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
          </div>
          <div className="md:col-span-2 text-right">
            <button type="submit" className="w-full md:w-auto bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300">
              Submit Registration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


// Helper components for form fields
interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, name, type = "text", value, onChange, required, className = '' }) => (
  <div className={className}>
    <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input type={type} name={name} id={name} value={value} onChange={onChange} required={required} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
  </div>
);

interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    options: string[];
}

const SelectField: React.FC<SelectFieldProps> = ({ label, name, value, onChange, options, required, disabled }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <select name={name} id={name} value={value} onChange={onChange} required={required} disabled={disabled} className="w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50">
      <option value="">Select {label}</option>
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  </div>
);

export default RegistrationPage;
