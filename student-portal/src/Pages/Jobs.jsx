import React, { useEffect, useState } from "react";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-10">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-4xl font-bold text-gray-800 tracking-wide">
          🚀 Available Jobs
        </h2>

        <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold shadow-sm">
          {jobs.length} Open Positions
        </span>
      </div>

      {/* Job Grid */}
      {jobs.length === 0 ? (
        <div className="bg-white p-10 rounded-2xl shadow-lg text-center">
          <h3 className="text-xl font-semibold text-gray-600">
            😔 No Jobs Available Right Now
          </h3>
          <p className="text-gray-400 mt-2">
            Please check back later.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="bg-white rounded-3xl shadow-lg p-6 transition transform hover:-translate-y-2 hover:shadow-2xl duration-300"
            >
              {/* Top Section */}
              <div className="flex justify-between items-center mb-5">
                <h3 className="text-xl font-bold text-gray-800">
                  {job.title}
                </h3>

                <span className="bg-green-100 text-green-600 px-3 py-1 text-xs rounded-full font-semibold">
                  {job.type}
                </span>
              </div>

              {/* Details */}
              <div className="space-y-2 text-gray-600 text-sm">
                <p>🏢 <span className="font-medium">Company:</span> {job.company}</p>
                <p>📍 <span className="font-medium">Location:</span> {job.location}</p>
                <p>💰 <span className="font-medium">Package:</span> {job.package}</p>
              </div>

              {/* Buttons */}
              <div className="flex justify-between mt-6">
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition font-medium">
                  View Details
                </button>

                <button
                  className="px-5 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:opacity-90 transition font-semibold shadow-md"
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Jobs;