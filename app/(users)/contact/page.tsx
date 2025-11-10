'use client';

import { useState } from 'react';
export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    projectType: '',
    mobile: '',
    projectDetails: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.projectType.trim()) newErrors.projectType = 'Project Type is required';
    if (!formData.mobile.trim()) newErrors.mobile = 'Mobile is required';
    if (!formData.projectDetails.trim()) newErrors.projectDetails = 'Project Details are required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      // 👇 Replace this with your actual API call
      await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate network delay
      console.log('Form submitted:', formData);
      setSubmitSuccess(true);
      setFormData({
        fullName: '',
        email: '',
        projectType: '',
        mobile: '',
        projectDetails: '',
      });
    } catch (err) {
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Column - Info */}
        <div className="space-y-8">
          <h2 className="text-sm font-medium text-gray-300">Getting Touch</h2>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
            Do you have a project in your mind?
          </h1>

          <div className="mt-8 space-y-6 text-gray-300">
            <div className="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502.95l-1.73 1.21a1 1 0 01-.87.224L2.71 13.37A1 1 0 012 14v2a1 1 0 011 1v2a1 1 0 011 1h2a1 1 0 011-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 011 1h2a1 1 0 011-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 011 1H22a1 1 0 011-1v-2a1 1 0 011-1h-2a1 1 0 01-1-1v-2a1 1 0 011-1h2a1 1 0 011-1v-2a1 1 0 01-1-1h-2a1 1 0 01-1-1v-2a1 1 0 011-1H22a1 1 0 011-1v-2a1 1 0 01-1-1H2a1 1 0 01-1-1V5a1 1 0 011-1z" />
              </svg>
              <span>03441313133</span>
            </div>

            <div className="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14v2H5v-2z" />
              </svg>
              <span>markonify@gmail.com</span>
            </div>

            <div className="flex items-start gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>Sarwar market, lane 22 wafaqi colony, johar town, lahore</span>
            </div>
          </div>
        </div>

        {/* Right Column - Form */}
        <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-xl shadow-lg">
          {submitSuccess && (
            <div className="mb-6 p-3 bg-green-600 text-white rounded-md text-center">
              🎉 Thank you! Your message has been sent.
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium mb-2">
                Full Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className={`w-full px-4 py-2 bg-slate-700 border ${errors.fullName ? 'border-red-500' : 'border-slate-600'} rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500`}
                placeholder="Enter your full name"
              />
              {errors.fullName && <p className="mt-1 text-sm text-red-400">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email <span className="text-red-400">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-2 bg-slate-700 border ${errors.email ? 'border-red-500' : 'border-slate-600'} rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500`}
                placeholder="your@email.com"
              />
              {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="projectType" className="block text-sm font-medium mb-2">
                Project Type<span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                id="projectType"
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className={`w-full px-4 py-2 bg-slate-700 border ${errors.projectType ? 'border-red-500' : 'border-slate-600'} rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500`}
                placeholder="e.g., Website, Mobile App"
              />
              {errors.projectType && <p className="mt-1 text-sm text-red-400">{errors.projectType}</p>}
            </div>

            <div>
              <label htmlFor="mobile" className="block text-sm font-medium mb-2">
                Mobile<span className="text-red-400">*</span>
              </label>
              <input
                type="tel"
                id="mobile"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                className={`w-full px-4 py-2 bg-slate-700 border ${errors.mobile ? 'border-red-500' : 'border-slate-600'} rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500`}
                placeholder="+92 3XX XXXXXXX"
              />
              {errors.mobile && <p className="mt-1 text-sm text-red-400">{errors.mobile}</p>}
            </div>
          </div>

          <div className="mb-6">
            <label htmlFor="projectDetails" className="block text-sm font-medium mb-2">
              Write Project Details<span className="text-red-400">*</span>
            </label>
            <textarea
              id="projectDetails"
              name="projectDetails"
              rows={6}
              value={formData.projectDetails}
              onChange={handleChange}
              className={`w-full px-4 py-2 bg-slate-700 border ${errors.projectDetails ? 'border-red-500' : 'border-slate-600'} rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none`}
              placeholder="Tell us about your project, goals, timeline, etc."
            />
            {errors.projectDetails && <p className="mt-1 text-sm text-red-400">{errors.projectDetails}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-3 px-6 rounded-lg font-medium transition-all ${
              isSubmitting
                ? 'bg-purple-400 cursor-not-allowed'
                : 'bg-purple-600 hover:bg-purple-700'
            } text-white flex items-center justify-center gap-2`}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.644z"></path>
                </svg>
                Sending...
              </>
            ) : (
              <>
                Send Message
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}