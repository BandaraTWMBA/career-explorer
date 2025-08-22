import { useEffect, useState } from 'react';
import { FiEdit2, FiTrash2, FiX } from 'react-icons/fi';

const API_BASE = 'http://localhost:5000/api/careers';

const INDUSTRIES = [
  'All', 'Technology', 'Healthcare', 'Finance', 'Education',
  'Engineering', 'Arts', 'Business', 'Science', 'Other'
];


const careersData = [
    {
        id: 1,
        title: "Software Engineer",
        description: "Designs and develops software applications.",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        salary: "$80,000 - $120,000",
        growth: "22% (Much faster than average)",
        education: "Bachelor",
        link: "https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm"
    },
    {
        id: 2,
        title: "Registered Nurse",
        description: "Provides patient care and educates about health conditions.",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
        salary: "$60,000 - $90,000",
        growth: "9% (Faster than average)",
        education: "Associate",
        link: "https://www.bls.gov/ooh/healthcare/registered-nurses.htm"
    },
    {
        id: 3,
        title: "Financial Analyst",
        description: "Analyzes financial data and trends for businesses.",
        image: "https://randomuser.me/api/portraits/men/65.jpg",
        salary: "$55,000 - $100,000",
        growth: "6% (Average)",
        education: "Bachelor",
        link: "https://www.bls.gov/ooh/business-and-financial/financial-analysts.htm"
    },
    {
        id: 4,
        title: "Mechanical Engineer",
        description: "Designs mechanical devices and systems.",
        image: "https://randomuser.me/api/portraits/men/12.jpg",
        salary: "$70,000 - $110,000",
        growth: "4% (Slower than average)",
        education: "Bachelor",
        link: "https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm"
    },
    {
        id: 5,
        title: "Graphic Designer",
        description: "Creates visual concepts for communication.",
        image: "https://randomuser.me/api/portraits/women/68.jpg",
        salary: "$40,000 - $75,000",
        growth: "3% (Slower than average)",
        education: "Bachelor",
        link: "https://www.bls.gov/ooh/arts-and-design/graphic-designers.htm"
    }
];

const initialForm = {
  title: '',
  description: '',
  salaryRange: '',
  educationRequired: '',
  jobGrowth: '',
  skillsRequired: '',
  industry: '',
  imageUrl: ''
};

const ManageCareers = () => {
  const [careers, setCareers] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [mode, setMode] = useState('create'); 
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  // Fetch careers from backend
  const loadCareers = async () => {
    try {
      const res = await fetch(API_BASE);
      if (!res.ok) throw new Error('Failed to fetch careers');
      const data = await res.json();
      setCareers(data.careers);
    } catch (err) {
      console.error(err);
      setMsg(err.message || 'Could not load careers');
    }
  };

  useEffect(() => {
    loadCareers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setMode('create');
    setEditingId(null);
    setMsg('');
  };

  const handleEdit = (c) => {
    setForm({
      title: c.title,
      description: c.description,
      salaryRange: c.salaryRange,
      educationRequired: c.educationRequired,
      jobGrowth: c.jobGrowth,
      skillsRequired: c.skillsRequired || '',
      industry: c.industry,
      imageUrl: c.imageUrl || ''
    });
    setMode('edit');
    setEditingId(c._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this career?')) return;
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Delete failed');
      setMsg('Career deleted successfully');
      loadCareers();
    } catch (err) {
      console.error(err);
      setMsg(err.message || 'Delete failed');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');

    try {
      const method = mode === 'edit' ? 'PUT' : 'POST';
      const url = mode === 'edit' ? `${API_BASE}/${editingId}` : API_BASE;

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Operation failed');

      setMsg(mode === 'edit' ? 'Career updated successfully' : 'Career added successfully');
      resetForm();
      loadCareers();
    } catch (err) {
      console.error(err);
      setMsg(err.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Manage Careers</h1>
          <p className="text-gray-600">Browse and manage all careers from one place.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT: Careers List */}
          <div>
            <div className="grid gap-6 sm:grid-cols-2">
              {careers.map(c => (
                <div key={c._id} className="relative bg-white rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col">
                  {/* Edit/Delete icons */}
                  <div className="absolute right-3 top-3 flex gap-2">
                    <button
                      className="p-2 rounded-full bg-white shadow hover:bg-gray-50"
                      title="Edit"
                      onClick={() => handleEdit(c)}
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      className="p-2 rounded-full bg-white shadow hover:bg-red-50"
                      title="Delete"
                      onClick={() => handleDelete(c._id)}
                    >
                      <FiTrash2 />
                    </button>
                  </div>

                  {c.imageUrl ? (
                    <img src={c.imageUrl} alt={c.title}
                         className="h-40 w-full object-cover rounded-md mb-4" />
                  ) : (
                    <div className="h-40 w-full bg-gray-100 rounded-md mb-4 flex items-center justify-center text-gray-400">
                      No Image
                    </div>
                  )}

                  <span className="inline-block px-3 py-1 text-sm bg-gray-100 rounded-full mb-2">
                    {c.industry}
                  </span>

                  <h2 className="text-lg font-bold mb-2">{c.title}</h2>
                  <p className="text-gray-600 flex-1 line-clamp-3">{c.description}</p>
                </div>
              ))}
              {careers.length === 0 && (
                <div className="text-gray-500 text-center py-12 bg-white rounded-lg shadow">
                  {msg ? msg : 'No careers found.'}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Form */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">
                {mode === 'edit' ? 'Edit Career' : 'Add New Career'}
              </h2>
              {mode === 'edit' && (
                <button
                  onClick={resetForm}
                  className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
                  title="Cancel editing"
                >
                  <FiX /> Cancel
                </button>
              )}
            </div>

            {msg && (
              <div className={`mb-4 p-3 rounded-md ${
                msg.toLowerCase().includes('success')
                  ? 'bg-green-50 border-l-4 border-green-500 text-green-700'
                  : 'bg-blue-50 border-l-4 border-blue-500 text-blue-700'
              }`}>
                {msg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Career Title *</label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Software Engineer"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Industry *</label>
                  <select
                    name="industry"
                    value={form.industry}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select Industry</option>
                    {INDUSTRIES.filter(i => i !== 'All').map(i => (
                      <option value={i} key={i}>{i}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Salary Range *</label>
                  <input
                    name="salaryRange"
                    value={form.salaryRange}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., $60,000 - $120,000"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Education Required *</label>
                  <select
                    name="educationRequired"
                    value={form.educationRequired}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select Education Level</option>
                    <option value="High School">High School</option>
                    <option value="Associate">Associate</option>
                    <option value="Bachelor">Bachelor</option>
                    <option value="Master">Master</option>
                    <option value="Doctorate">Doctorate/PhD</option>
                    <option value="Certificate">Professional Certificate</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Job Growth *</label>
                  <input
                    name="jobGrowth"
                    value={form.jobGrowth}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., 15% (Faster than average)"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <input
                  name="imageUrl"
                  value={form.imageUrl}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Skills Required *</label>
                <textarea
                  name="skillsRequired"
                  rows={3}
                  value={form.skillsRequired}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Programming, Problem-solving, Communication"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea
                  name="description"
                  rows={5}
                  value={form.description}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Describe the career, daily tasks, work environment..."
                />
              </div>

              <div className="flex justify-end gap-3">
                {mode === 'edit' && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-5 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                >
                  {loading ? (mode === 'edit' ? 'Updating...' : 'Adding...') : (mode === 'edit' ? 'Update Career' : 'Add Career')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageCareers;
