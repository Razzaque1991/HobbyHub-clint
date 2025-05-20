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
        console.log("Fetched group:", data);  // ডিবাগ লগ
        setGroup(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading group:", err);  // ডিবাগ লগ
        toast.error("Failed to load group");
        setLoading(false);
      });
  }, [id]);

  const isGroupActive = () => {
    if (!group?.eventDate) return false;

    const today = new Date();
    const eventDate = new Date(group.eventDate);

    console.log("Event Date:", eventDate);  // ডিবাগ লগ
    console.log("Today:", today);
    console.log("Is event date valid?", !isNaN(eventDate.getTime()));  // ডিবাগ লগ

    if (isNaN(eventDate.getTime())) {
      // Invalid date
      return false;
    }

    return eventDate >= today;
  };

  const handleJoin = () => {
    if (!user) {
      toast.error("You must be logged in to join a group");
      return;
    }

    fetch(`http://localhost:3000/groups/${id}/join`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`, // তোমার টোকেন যদি থাকে
      },
      body: JSON.stringify({ userId: user.uid }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to join group");
        }
        return res.json();
      })
      .then(() => {
        toast.success("You have joined the group!");
      })
      .catch(() => {
        toast.error("Failed to join the group");
      });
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
