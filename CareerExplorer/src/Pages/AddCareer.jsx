import React, { useState } from 'react';

const AddCareer = () => {
  const [careerData, setCareerData] = useState({
    title: '',
    description: '',
    salaryRange: '',
    educationRequired: '',
    jobGrowth: '',
    skillsRequired: '',
    industry: '',
    imageUrl: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCareerData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      // Replace with your actual API endpoint
      const response = await fetch('/api/careers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        body: JSON.stringify(careerData)
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to add career');
      }

      setMessage('Career added successfully!');
      // Reset form
      setCareerData({
        title: '',
        description: '',
        salaryRange: '',
        educationRequired: '',
        jobGrowth: '',
        skillsRequired: '',
        industry: '',
        imageUrl: ''
      });
    } catch (err) {
      setMessage(err.message || 'Error adding career');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Add New Career</h1>
          
          {message && (
            <div className={`mb-6 p-4 rounded-md ${
              message.includes('successfully') 
                ? 'bg-green-50 border-l-4 border-green-500 text-green-700' 
                : 'bg-red-50 border-l-4 border-red-500 text-red-700'
            }`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Career Title */}
              <div className="col-span-2">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  Career Title *
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  required
                  value={careerData.title}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Software Engineer"
                />
              </div>

              {/* Industry */}
              <div>
                <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-2">
                  Industry *
                </label>
                <select
                  id="industry"
                  name="industry"
                  required
                  value={careerData.industry}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Industry</option>
                  <option value="Technology">Technology</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Finance">Finance</option>
                  <option value="Education">Education</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Arts">Arts & Media</option>
                  <option value="Business">Business</option>
                  <option value="Science">Science</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Salary Range */}
              <div>
                <label htmlFor="salaryRange" className="block text-sm font-medium text-gray-700 mb-2">
                  Salary Range *
                </label>
                <input
                  type="text"
                  id="salaryRange"
                  name="salaryRange"
                  required
                  value={careerData.salaryRange}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., $60,000 - $120,000"
                />
              </div>

              {/* Education Required */}
              <div>
                <label htmlFor="educationRequired" className="block text-sm font-medium text-gray-700 mb-2">
                  Education Required *
                </label>
                <select
                  id="educationRequired"
                  name="educationRequired"
                  required
                  value={careerData.educationRequired}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Education Level</option>
                  <option value="High School">High School Diploma</option>
                  <option value="Associate">Associate Degree</option>
                  <option value="Bachelor">Bachelor's Degree</option>
                  <option value="Master">Master's Degree</option>
                  <option value="Doctorate">Doctorate/PhD</option>
                  <option value="Certificate">Professional Certificate</option>
                </select>
              </div>

              {/* Job Growth */}
              <div>
                <label htmlFor="jobGrowth" className="block text-sm font-medium text-gray-700 mb-2">
                  Job Growth *
                </label>
                <input
                  type="text"
                  id="jobGrowth"
                  name="jobGrowth"
                  required
                  value={careerData.jobGrowth}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., 15% (Faster than average)"
                />
              </div>

              {/* Image URL */}
              <div className="col-span-2">
                <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 mb-2">
                  Image URL
                </label>
                <input
                  type="url"
                  id="imageUrl"
                  name="imageUrl"
                  value={careerData.imageUrl}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              {/* Skills Required */}
              <div className="col-span-2">
                <label htmlFor="skillsRequired" className="block text-sm font-medium text-gray-700 mb-2">
                  Skills Required *
                </label>
                <textarea
                  id="skillsRequired"
                  name="skillsRequired"
                  required
                  rows={3}
                  value={careerData.skillsRequired}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Programming, Problem-solving, Communication, Teamwork..."
                />
              </div>

              {/* Description */}
              <div className="col-span-2">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Career Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  required
                  rows={5}
                  value={careerData.description}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Describe the career, daily tasks, work environment, opportunities for advancement..."
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => window.history.back()}
                className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Adding Career...' : 'Add Career'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddCareer;