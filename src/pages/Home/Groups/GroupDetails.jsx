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
    fetch(`https://hobby-hub-server.vercel.app/groups/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setGroup(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading group:", err);
        toast.error("Failed to load group");
        setLoading(false);
      });
  }, [id]);

  const isGroupActive = () => {
    if (!group?.startDate) return false;
    const today = new Date();
    const eventDate = new Date(group.startDate);
    return !isNaN(eventDate.getTime()) && eventDate >= today;
  };

  const canStillJoin = () => {
    if (!group?.lastDateToJoin) return false;
    const today = new Date();
    const lastDate = new Date(group.lastDateToJoin);
    return today <= lastDate;
  };

  const handleJoin = () => {
    if (!user) {
      toast.error("You must be logged in to join a group");
      return;
    }

    fetch(`https://hobby-hub-server.vercel.app/groups/${id}/join`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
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
        toast.success("🎉 You have joined the group!");
      })
      .catch(() => {
        toast.error("❌ Failed to join the group");
      });
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (!group) return <div className="text-center mt-10">Group not found</div>;

  return (
    <div className="max-w-3xl mx-auto p-4 mt-10 border rounded shadow bg-white">
      {group.imageUrl && (
        <img
          src={group.imageUrl}
          alt={group.groupName}
          className="w-full h-64 object-cover rounded mb-5"
        />
      )}
      <h2 className="text-3xl font-bold mb-2">{group.groupName}</h2>
      <p className="text-gray-600 mb-1">
        <span className="font-semibold">Category:</span> {group.hobbyCategory}
      </p>
      <p className="text-gray-600 mb-1">
        <span className="font-semibold">Location:</span> {group.meetingLocation}
      </p>
      <p className="text-gray-600 mb-1">
        <span className="font-semibold">Event Date:</span>{" "}
        {new Date(group.startDate).toLocaleDateString()}
      </p>
      <p className="text-gray-600 mb-1">
        <span className="font-semibold">Last Date to Join:</span>{" "}
        {new Date(group.lastDateToJoin).toLocaleDateString()}
      </p>
      <p className="text-gray-600 mb-1">
        <span className="font-semibold">Max Members:</span> {group.maxMembers}
      </p>
      <p className="mt-4 text-gray-700 whitespace-pre-line">{group.description}</p>

      <div className="mt-6">
        {isGroupActive() ? (
          canStillJoin() ? (
            <button onClick={handleJoin} className="btn btn-primary">
              ✅ Join Group
            </button>
          ) : (
            <p className="text-red-500 font-semibold">
              ❌ Joining is closed for this group
            </p>
          )
        ) : (
          <p className="text-red-500 font-semibold">
            ⚠️ This group is no longer active
          </p>
        )}
      </div>
    </div>
  );
};

export default GroupDetails;
