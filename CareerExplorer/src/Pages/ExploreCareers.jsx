import React, { useState } from "react";
import { FiSearch, FiFilter } from "react-icons/fi";

const careersData = [
  {
    id: 1,
    category: "Technology",
    title: "Software Developer",
    description: "Design, develop, and maintain software applications and systems.",
    salary: "$75,000 - $120,000",
    growth: "22% (Much faster than average)",
    education: "Bachelor's degree in Computer Science or related field",
    image: "public/images/software.jpg",
    link: "https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm"
  },
  {
    id: 2,
    category: "Healthcare",
    title: "Registered Nurse",
    description: "Provide and coordinate patient care, educate patients about health conditions.",
    salary: "$65,000 - $95,000",
    growth: "9% (Faster than average)",
    education: "Bachelor's degree in Nursing and RN licensure",
    image: "public/images/nurse.jpg",
    link: "https://www.bls.gov/ooh/healthcare/registered-nurses.htm"
  },
  {
    id: 3,
    category: "Business",
    title: "Financial Analyst",
    description: "Analyze financial data, prepare reports, and make investment recommendations.",
    salary: "$65,000 - $100,000",
    growth: "6% (As fast as average)",
    education: "Bachelor's degree in Finance, Economics, or related field",
    image: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=800",
    link: "https://www.bls.gov/ooh/business-and-financial/financial-analysts.htm"
  },
  {
    id: 4,
    category: "Education",
    title: "Elementary School Teacher",
    description: "Educate young students in basic subjects and social skills.",
    salary: "$45,000 - $70,000",
    growth: "4% (As fast as average)",
    education: "Bachelor's degree in Education and state certification",
    image: "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?w=800",
    link: "https://www.bls.gov/ooh/education-training-and-library/kindergarten-and-elementary-school-teachers.htm"
  },
  {
    id: 5,
    category: "Creative",
    title: "Graphic Designer",
    description: "Create visual concepts to communicate ideas that inspire and inform consumers.",
    salary: "$45,000 - $85,000",
    growth: "3% (Slower than average)",
    education: "Bachelor's degree in Graphic Design or related field",
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=800",
    link: "https://www.bls.gov/ooh/arts-and-design/graphic-designers.htm"
  },
  {
    id: 6,
    category: "Technology",
    title: "Data Scientist",
    description: "Analyze and interpret complex data to help organizations make better decisions.",
    salary: "$85,000 - $140,000",
    growth: "31% (Much faster than average)",
    education: "Master's or Ph.D. in Computer Science, Statistics, or related field",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=800",
    link: "https://www.bls.gov/ooh/math/data-scientists.htm"
  },
  {
    id: 7,
    category: "Science",
    title: "Environmental Scientist",
    description: "Study environmental problems and develop solutions to protect the environment.",
    salary: "$60,000 - $95,000",
    growth: "8% (Faster than average)",
    education: "Bachelor's degree in Environmental Science or related field",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
    link: "https://www.bls.gov/ooh/life-physical-and-social-science/environmental-scientists-and-specialists.htm"
  },
  {
    id: 8,
    category: "Business",
    title: "Marketing Manager",
    description: "Plan and direct marketing strategies and campaigns for organizations.",
    salary: "$65,000 - $120,000",
    growth: "10% (Faster than average)",
    education: "Bachelor's degree in Marketing, Business, or related field",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800",
    link: "https://www.bls.gov/ooh/management/advertising-promotions-and-marketing-managers.htm"
  }
];

const categories = ["All", "Technology", "Healthcare", "Business", "Education", "Creative", "Science"];

const ExploreCareers = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCareers = careersData.filter(career => {
    const matchesCategory = selectedCategory === "All" || career.category === selectedCategory;
    const matchesSearch = career.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gray-900 text-white py-12 text-center">
        <h1 className="text-4xl font-bold">Explore Careers</h1>
        <p className="mt-3 text-lg">Browse through a variety of career paths and find detailed information about each profession</p>
      </div>

      {/* Search & Filter */}
      <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search careers..."
            className="pl-10 pr-4 py-2 w-full border rounded-md focus:outline-none focus:ring focus:ring-blue-200"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-2">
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
        {filteredCareers.map((career) => (
          <div key={career.id} className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col">
            <img src={career.image} alt={career.title} className="h-40 w-full object-cover rounded-md mb-4" />
            <span className="inline-block px-3 py-1 text-sm bg-gray-100 rounded-full mb-2">{career.category}</span>
            <h2 className="text-lg font-bold mb-2">{career.title}</h2>
            <p className="text-gray-600 flex-1">{career.description}</p>
            <div className="mt-4 text-sm text-gray-500">
              <p><strong>Salary Range:</strong> {career.salary}</p>
              <p><strong>Job Growth:</strong> {career.growth}</p>
              <p><strong>Education:</strong> {career.education}</p>
            </div>
            <a
              href={career.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 bg-gray-900 text-white py-2 px-4 rounded hover:bg-gray-800 text-center"
            >
              View Details
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreCareers;
