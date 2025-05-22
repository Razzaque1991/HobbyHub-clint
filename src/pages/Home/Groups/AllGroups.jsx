import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const AllGroups = () => {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    fetch("https://hobby-hub-server.vercel.app/groups")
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
            {group.imageUrl && (
              <img
                src={group.imageUrl}
                alt={group.groupName}
                className="w-full h-48 object-cover rounded mb-3"
              />
            )}
            <h3 className="text-xl font-semibold">{group.groupName}</h3>
            <p><strong>Category:</strong> {group.hobbyCategory}</p>
            <p><strong>Location:</strong> {group.meetingLocation}</p>
            <p><strong>Event Date:</strong> {new Date(group.startDate).toLocaleDateString()}</p>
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
