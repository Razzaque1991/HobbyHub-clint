import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import { AuthContext } from "../../../context/AuthContext";

const GroupDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [group, setGroup] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:3000/groups/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setGroup(data);
        setLoading(false);
      })
      .catch((err) => {
        toast.error("Failed to load group");
        setLoading(false);
      });
  }, [id]);

  const isGroupActive = () => {
    if (!group?.eventDate) return false;
    const today = new Date();
    const eventDate = new Date(group.eventDate);
    return eventDate >= today;
  };

  const handleJoin = () => {
    // Optional: send join request to backend here
    toast.success("You have joined the group!");
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (!group) return <div className="text-center mt-10">Group not found</div>;

  return (
    <div className="max-w-3xl mx-auto p-4 mt-10 border rounded shadow">
      <h2 className="text-3xl font-bold mb-2">{group.title}</h2>
      <p className="text-gray-600 mb-1">
        <span className="font-semibold">Category:</span> {group.category}
      </p>
      <p className="text-gray-600 mb-1">
        <span className="font-semibold">Location:</span> {group.location}
      </p>
      <p className="text-gray-600 mb-1">
        <span className="font-semibold">Event Date:</span>{" "}
        {new Date(group.eventDate).toLocaleDateString()}
      </p>
      <p className="mt-4 text-gray-700">{group.description}</p>

      <div className="mt-6">
        {isGroupActive() ? (
          <button onClick={handleJoin} className="btn btn-primary">
            Join Group
          </button>
        ) : (
          <p className="text-red-500 font-semibold">
            This group is no longer active
          </p>
        )}
      </div>
    </div>
  );
};

export default GroupDetails;
