import React, { useEffect, useState } from "react";
import { FiSearch, FiFilter } from "react-icons/fi";

const API_BASE = "http://localhost:5000/api/careers"; // same API as ManageCareers

const categories = [
  "All",
  "Technology",
  "Healthcare",
  "Business",
  "Education",
  "Creative",
  "Science",
  "Finance",
  "Engineering",
  "Arts",
  "Other"
];

const ExploreCareers = () => {
  const [careers, setCareers] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  // Fetch data from backend
  const loadCareers = async () => {
    try {
      const res = await fetch(API_BASE);
      if (!res.ok) throw new Error("Failed to fetch careers");
      const data = await res.json();
      setCareers(data.careers); // Make sure backend sends { careers: [...] }
    } catch (err) {
      console.error(err);
      setMsg(err.message || "Could not load careers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCareers();
  }, []);

  // Apply filters
  const filteredCareers = careers.filter((career) => {
    const matchesCategory =
      selectedCategory === "All" || career.industry === selectedCategory;
    const matchesSearch = career.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gray-900 text-white py-12 text-center">
        <h1 className="text-4xl font-bold">Explore Careers</h1>
        <p className="mt-3 text-lg">
          Browse through a variety of career paths and find detailed information
          about each profession
        </p>
      </div>

      
        <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 max-w-7xl">
          <div className="relative flex-1 min-w-[300px]">
            <FiSearch className="absolute left-3 top-3 text-gray-400 " />
            <input
          type="text"
          placeholder="Search careers..."
          className="pl-10 pr-4 py-2 w-full border rounded-md focus:outline-none focus:ring focus:ring-blue-200"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-2 flex-wrap">
            <FiFilter className="text-gray-500" />
            <span className="text-gray-600">Filter by:</span>
            {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1 rounded-full border ${
              selectedCategory === cat
            ? "bg-gray-800 text-white border-gray-800"
            : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
            ))}
          </div>
        </div>

        {/* Careers Grid */}
      <div className="container mx-auto px-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <div className="text-center text-gray-600 py-12 col-span-full">
            Loading careers...
          </div>
        ) : filteredCareers.length > 0 ? (
          filteredCareers.map((career) => (
            <div
              key={career._id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col"
            >
              {career.imageUrl ? (
                <img
                  src={career.imageUrl}
                  alt={career.title}
                  className="h-40 w-full object-cover rounded-md mb-4"
                />
              ) : (
                <div className="h-40 w-full bg-gray-100 rounded-md mb-4 flex items-center justify-center text-gray-400">
                  No Image
                </div>
              )}

              <span className="inline-block px-3 py-1 text-sm bg-gray-100 rounded-full mb-2">
                {career.industry}
              </span>
              <h2 className="text-lg font-bold mb-2">{career.title}</h2>
              <p className="text-gray-600 flex-1">{career.description}</p>
              <div className="mt-4 text-sm text-gray-500">
                <p>
                  <strong>Salary Range:</strong> {career.salaryRange}
                </p>
                <p>
                  <strong>Job Growth:</strong> {career.jobGrowth}
                </p>
                <p>
                  <strong>Education:</strong> {career.educationRequired}
                </p>
              </div>
            <a
              href={career.description}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 bg-gray-900 text-white py-2 px-4 rounded hover:bg-gray-800 text-center"
            >
              View Details
            </a>
          </div>

          ))
        ) : (
          <div className="text-center text-gray-500 py-12 col-span-full">
            {msg || "No careers found."}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExploreCareers;
