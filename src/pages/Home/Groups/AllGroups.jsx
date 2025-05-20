import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const AllGroups = () => {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/groups")
      .then((res) => res.json())
      .then((data) => setGroups(data))
      .catch((err) => console.error("Error loading groups:", err));
  }, []);

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-4">📚 All Hobby Groups</h2>
      <div className="grid md:grid-cols-3 gap-5">
        {groups.map((group) => (
          <div key={group._id} className="border p-4 rounded-lg shadow">
            <h3 className="text-xl font-semibold">{group.groupName}</h3>
            <p><strong>Category:</strong> {group.category}</p>
            <p><strong>Location:</strong> {group.location}</p>
            <p><strong>Date:</strong> {group.date}</p>
            <Link to={`/groups/${group._id}`}>
              <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                See More
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllGroups;
