import React, { useState } from "react";

const EditProfile = () => {
  const [name, setName] = useState("");

  return (
    <div className="p-6">

      <div className="bg-white p-6 rounded shadow max-w-md">
        <h2 className="text-xl font-bold mb-4">Edit Profile</h2>

        <input
          placeholder="Name"
          className="border p-2 w-full mb-3"
          onChange={(e) => setName(e.target.value)}
        />

        <button className="bg-green-500 text-white px-4 py-2 rounded">
          Save Changes
        </button>
      </div>

    </div>
  );
};

export default EditProfile;