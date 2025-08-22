import React, { useState } from "react";

const CareerTest = () => {
  const questions = [
    [
      "Do you enjoy solving complex problems?",
      "Do you like working with data and numbers?",
      "Do you prefer working independently?",
      "Are you good at logical thinking?",
      "Do you enjoy learning new technologies?"
    ],
    [
      "Do you enjoy helping and caring for people?",
      "Do you like working in teams?",
      "Do you enjoy public speaking and communication?",
      "Are you patient and empathetic?",
      "Do you prefer structured environments?"
    ],
    [
      "Do you enjoy creating new designs and being creative?",
      "Do you like experimenting with ideas?",
      "Do you enjoy hands-on projects?",
      "Are you good at visual thinking?",
      "Do you prefer flexible work schedules?"
    ]
  ];

  const [sectionIndex, setSectionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [careerSuggestion, setCareerSuggestion] = useState("");

  const handleAnswer = (questionIndex, value) => {
    setAnswers({
      ...answers,
      [`section${sectionIndex}-q${questionIndex}`]: value
    });
  };

  const calculateCareerSuggestion = () => {
    // Count yes answers in each section
    const sectionScores = [0, 0, 0];
    
    for (let section = 0; section < questions.length; section++) {
      for (let q = 0; q < questions[section].length; q++) {
        if (answers[`section${section}-q${q}`] === "Yes") {
          sectionScores[section]++;
        }
      }
    }

    // Determine dominant section
    const maxScore = Math.max(...sectionScores);
    const dominantSection = sectionScores.indexOf(maxScore);

    // Career suggestions based on dominant section and patterns
    if (sectionScores[0] >= 4 && sectionScores[1] <= 1) {
      return {
        field: "Technology & Engineering",
        careers: ["Software Developer", "Data Scientist", "Systems Analyst", "Network Engineer"],
        description: "Your analytical thinking and problem-solving skills make you perfect for tech careers that require logical reasoning and technical expertise."
      };
    }
    else if (sectionScores[1] >= 4 && sectionScores[2] <= 1) {
      return {
        field: "Healthcare & Social Services",
        careers: ["Doctor/Nurse", "Psychologist", "Social Worker", "Teacher/Educator"],
        description: "Your empathy and desire to help others shine in caregiving and service-oriented professions where you can make a direct impact on people's lives."
      };
    }
    else if (sectionScores[2] >= 4 && sectionScores[0] <= 1) {
      return {
        field: "Creative Arts & Design",
        careers: ["Graphic Designer", "Architect", "Marketing Manager", "Content Creator"],
        description: "Your creative mindset and innovative thinking are ideal for careers that allow self-expression and visual problem-solving."
      };
    }
    else if (sectionScores[0] >= 3 && sectionScores[1] >= 3) {
      return {
        field: "Business & Management",
        careers: ["Project Manager", "Business Analyst", "HR Specialist", "Management Consultant"],
        description: "Your combination of analytical and people skills makes you well-suited for leadership and organizational roles."
      };
    }
    else if (sectionScores[1] >= 3 && sectionScores[2] >= 3) {
      return {
        field: "Education & Communication",
        careers: ["Professor", "Corporate Trainer", "Journalist", "Public Relations Specialist"],
        description: "Your ability to connect with people and creative communication style is perfect for teaching and media roles."
      };
    }
    else if (sectionScores[0] >= 3 && sectionScores[2] >= 3) {
      return {
        field: "Innovation & Research",
        careers: ["Research Scientist", "Product Designer", "UX/UI Designer", "Innovation Consultant"],
        description: "Your blend of technical skills and creativity is ideal for research-driven and innovative career paths."
      };
    }
    else {
      return {
        field: "General Professional",
        careers: ["Administrative Roles", "Customer Service", "Sales", "Operations"],
        description: "Your balanced skill set allows flexibility across various industries. Consider exploring different fields to find your passion."
      };
    }
  };

  const handleNext = () => {
    if (sectionIndex < questions.length - 1) {
      setSectionIndex(sectionIndex + 1);
    } else {
      const suggestion = calculateCareerSuggestion();
      setCareerSuggestion(suggestion);
      setShowResults(true);
    }
  };

  const restartTest = () => {
    setSectionIndex(0);
    setAnswers({});
    setShowResults(false);
    setCareerSuggestion("");
  };

  if (showResults) {
    return (
      <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Career Recommendation
        </h2>
        
        <div className="bg-blue-50 p-6 rounded-lg mb-6">
          <h3 className="text-xl font-semibold mb-2">Your Career Field:</h3>
          <p className="text-2xl font-bold text-blue-800 mb-4">{careerSuggestion.field}</p>
          
          <p className="text-gray-700 mb-4">{careerSuggestion.description}</p>
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-3">Suggested Careers:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {careerSuggestion.careers.map((career, index) => (
              <div key={index} className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                <span className="font-medium text-gray-800">{career}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-yellow-50 p-4 rounded-lg mb-6">
          <h4 className="font-semibold mb-2">Next Steps:</h4>
          <ul className="list-disc list-inside text-sm text-gray-700">
            <li>Research these career paths on our Explore Careers page</li>
            <li>Talk to professionals in these fields</li>
            <li>Consider relevant education and training programs</li>
            <li>Schedule a career counseling session for personalized guidance</li>
          </ul>
        </div>

        <div className="flex gap-4">
          <button
            onClick={restartTest}
            className="flex-1 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
          >
            Take Test Again
          </button>
          <button
            onClick={() => window.location.href = '/explore-careers'}
            className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Explore Careers
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-2 text-center text-gray-800">
        Career Assessment Test
      </h2>
      <p className="text-sm text-gray-600 text-center mb-6">
        Section {sectionIndex + 1} of {questions.length}
      </p>

      <div className="mb-6">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
            style={{ width: `${((sectionIndex + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {questions[sectionIndex].map((q, i) => (
        <div key={i} className="mb-6 p-4 bg-gray-50 rounded-lg">
          <p className="mb-3 font-medium text-gray-800">{q}</p>
          <div className="flex justify-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={`q-${sectionIndex}-${i}`}
                value="Yes"
                checked={answers[`section${sectionIndex}-q${i}`] === "Yes"}
                onChange={() => handleAnswer(i, "Yes")}
                className="hidden"
              />
              <span
                className={`px-6 py-2 rounded-full border-2 font-medium ${
                  answers[`section${sectionIndex}-q${i}`] === "Yes"
                    ? "bg-green-500 text-white border-green-500"
                    : "bg-white text-gray-700 border-gray-300 hover:border-green-400"
                }`}
              >
                Yes
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={`q-${sectionIndex}-${i}`}
                value="No"
                checked={answers[`section${sectionIndex}-q${i}`] === "No"}
                onChange={() => handleAnswer(i, "No")}
                className="hidden"
              />
              <span
                className={`px-6 py-2 rounded-full border-2 font-medium ${
                  answers[`section${sectionIndex}-q${i}`] === "No"
                    ? "bg-red-500 text-white border-red-500"
                    : "bg-white text-gray-700 border-gray-300 hover:border-red-400"
                }`}
              >
                No
              </span>
            </label>
          </div>
        </div>
      ))}

      <button
        onClick={handleNext}
        disabled={Object.keys(answers).filter(key => key.startsWith(`section${sectionIndex}`)).length < questions[sectionIndex].length}
        className="w-full py-3 mt-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {sectionIndex === questions.length - 1 ? "See Results" : "Next Section"}
      </button>
    </div>
  );
};

export default CareerTest;