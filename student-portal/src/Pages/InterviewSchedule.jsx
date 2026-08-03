import React, { useEffect, useState } from "react";
import axios from "axios";

const InterviewSchedule = () => {
  const [interviews, setInterviews] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/interviews")
      .then((res) => setInterviews(res.data))
      .catch((err) => console.log(err));
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "Upcoming":
        return "bg-blue-100 text-blue-600";
      case "Scheduled":
        return "bg-green-100 text-green-600";
      case "Completed":
        return "bg-gray-200 text-gray-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h2 className="text-4xl font-bold text-gray-800 mb-10">
        Interview Schedule
      </h2>

      {interviews.length === 0 ? (
        <div className="text-center text-gray-500 text-lg">
          🚫 No Interviews Scheduled
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          {interviews.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-semibold text-gray-800">
                  {item.company}
                </h3>

                <span
                  className={`px-4 py-1 text-sm font-medium rounded-full ${getStatusColor(
                    item.status
                  )}`}
                >
                  {item.status}
                </span>
              </div>

              {/* Details */}
              <div className="space-y-3 text-gray-600 text-lg">
                <p>
                  📅 <span className="font-medium">Date:</span>{" "}
                  {new Date(item.date).toDateString()}
                </p>
                <p>
                  💻 <span className="font-medium">Mode:</span> {item.mode}
                </p>
              </div>

              {/* Button */}
              <button className="mt-6 w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-2xl font-semibold hover:scale-105 transition duration-300 shadow-md">
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default InterviewSchedule;