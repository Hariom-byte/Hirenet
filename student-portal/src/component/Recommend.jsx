import React, { useState } from "react";

const Recommend = () => {
  const studentSkills = ["React", "JavaScript", "Node"];

  const [jobs] = useState([
    {
      id: 1,
      title: "Frontend Developer",
      company: "Wipro",
      location: "Bangalore",
      package: 6,
      skills: ["React", "HTML", "CSS"],
      logo: "https://via.placeholder.com/50",
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "Infosys",
      location: "Hyderabad",
      package: 8,
      skills: ["Node", "MongoDB"],
      logo: "https://via.placeholder.com/50",
    },
  ]);

  const [savedJobs, setSavedJobs] = useState([]);

  // Match Score Logic
  const calculateMatch = (jobSkills) => {
    const matched = jobSkills.filter((skill) =>
      studentSkills.includes(skill)
    );
    return Math.round((matched.length / jobSkills.length) * 100);
  };

  const toggleSave = (id) => {
    setSavedJobs((prev) =>
      prev.includes(id)
        ? prev.filter((jobId) => jobId !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">
        Recommended For You 🎯
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {jobs.map((job) => {
          const match = calculateMatch(job.skills);

          return (
            <div
              key={job.id}
              className={`bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:scale-105 transition duration-300 ${
                match > 80 ? "border-2 border-green-500" : ""
              }`}
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={job.logo}
                    alt="logo"
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <h3 className="text-lg font-semibold">
                      {job.title}
                    </h3>
                    <p className="text-gray-500 text-sm">
                      {job.company}
                    </p>
                  </div>
                </div>

                {/* Save Button */}
                <button
                  onClick={() => toggleSave(job.id)}
                  className="text-xl"
                >
                  {savedJobs.includes(job.id) ? "❤️" : "🤍"}
                </button>
              </div>

              {/* Details */}
              <div className="space-y-2 text-gray-600">
                <p>📍 {job.location}</p>
                <p>💰 {job.package} LPA</p>
              </div>

              {/* Match Score */}
              <div className="mt-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>Match Score</span>
                  <span className="font-bold">{match}%</span>
                </div>

                <div className="w-full bg-gray-200 h-2 rounded-full">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${match}%` }}
                  ></div>
                </div>
              </div>

              {/* Button */}
              <button className="mt-6 w-full bg-orange-500 text-white py-2 rounded-xl hover:bg-orange-600 transition shadow-md">
                Apply Now
              </button>

              {match > 80 && (
                <p className="mt-3 text-green-600 text-sm font-semibold">
                  ⭐ Best Match for You
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Recommend;