import { useState, useContext } from "react";
import { toast } from "react-toastify";
import { AuthContext } from "../../../context/AuthContext";
import "react-toastify/dist/ReactToastify.css";

function CreateGroupForm() {
  const { user } = useContext(AuthContext);

  if (!user) {
    return (
      <p className="text-center text-red-500 mt-4">
        🔒 Please login first to create a group.
      </p>
    );
  }

  const [formData, setFormData] = useState({
    groupName: '',
    hobbyCategory: '',
    description: '',
    meetingLocation: '',
    maxMembers: '',
    startDate: '',
    lastDateToJoin: '',
    imageUrl: '',
    userName: user.displayName || "Anonymous",
    email: user.email
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      const response = await fetch("https://hobby-hub-server.vercel.app/groups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("✅ Group created successfully!", { autoClose: 3000 });
        setFormData({
          groupName: '',
          hobbyCategory: '',
          description: '',
          meetingLocation: '',
          maxMembers: '',
          startDate: '',
          lastDateToJoin: '',
          imageUrl: '',
          userName: user.displayName || "Anonymous",
          email: user.email
        });
      } else {
        toast.error("❌ Failed to create group!");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("❌ Server error occurred!");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Create a New Hobby Group</h2>
      <form onSubmit={handleSubmit} className="space-y-3">

        <input
          name="groupName"
          placeholder="Group Name"
          onChange={handleChange}
          value={formData.groupName}
          required
          className="input input-bordered w-full"
        />

        <select
          name="hobbyCategory"
          onChange={handleChange}
          value={formData.hobbyCategory}
          required
          className="select select-bordered w-full"
        >
          <option value="">Select a Hobby</option>
          <option value="Music">Music</option>
          <option value="Painting">Painting</option>
          <option value="Photography">Photography</option>
          <option value="Gardening">Gardening</option>
          <option value="Gaming">Gaming</option>
        </select>

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
          value={formData.description}
          required
          className="textarea textarea-bordered w-full"
        />

        <input
          name="meetingLocation"
          placeholder="Meeting Location"
          onChange={handleChange}
          value={formData.meetingLocation}
          required
          className="input input-bordered w-full"
        />

        <input
          name="maxMembers"
          type="number"
          placeholder="Max Members"
          onChange={handleChange}
          value={formData.maxMembers}
          required
          className="input input-bordered w-full"
        />

        {/* 📅 Event Date */}
        <label className="block">
          <span className="text-gray-700">📅 Event Date</span>
          <input
            name="startDate"
            type="date"
            onChange={handleChange}
            value={formData.startDate}
            required
            className="input input-bordered w-full"
          />
        </label>

        {/* 📌 Last Date to Join */}
        <label className="block">
          <span className="text-gray-700">📌 Last Date to Join</span>
          <input
            name="lastDateToJoin"
            type="date"
            onChange={handleChange}
            value={formData.lastDateToJoin}
            required
            className="input input-bordered w-full"
          />
        </label>

        <input
          name="imageUrl"
          placeholder="Image URL"
          onChange={handleChange}
          value={formData.imageUrl}
          required
          className="input input-bordered w-full"
        />

        <input
          name="userName"
          value={formData.userName}
          readOnly
          className="input input-bordered w-full bg-gray-100"
        />

        <input
          name="email"
          value={formData.email}
          readOnly
          className="input input-bordered w-full bg-gray-100"
        />

        <button type="submit" className="btn btn-primary w-full">
          ✔️ Create Group
        </button>
      </form>
    </div>
  );
}

export default CreateGroupForm;
