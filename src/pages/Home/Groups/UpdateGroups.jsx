import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../../../context/AuthContext";
import "react-toastify/dist/ReactToastify.css";

function UpdateGroupForm() {
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    groupName: '',
    hobbyCategory: '',
    description: '',
    meetingLocation: '',
    maxMembers: '',
    startDate: '',
    lastDateToJoin: '',
    imageUrl: '',
    userName: user?.displayName || "Anonymous",
    email: user?.email || "",
  });

  // Load existing group data
  useEffect(() => {
    fetch(`http://localhost:3000/groups/${id}`)
      .then(res => res.json())
      .then(data => {
        setFormData(prev => ({
          ...prev,
          ...data
        }));
      })
      .catch(err => {
        console.error(err);
        toast.error("❌ Failed to load group data!");
      });
  }, [id]);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Actual update logic
  const confirmUpdate = async () => {
    try {
      const response = await fetch(`http://localhost:3000/groups/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("✅ Group updated successfully!", { autoClose: 3000 });
        navigate("/my-groups");
      } else {
        toast.error("❌ Failed to update group!");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("❌ Server error occurred!");
    } finally {
      setShowModal(false);
    }
  };

  const handleSubmit = e => {
    e.preventDefault();
    setShowModal(true); // Show confirmation modal
  };

  return (
    <div className="max-w-2xl mx-auto p-4 bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Update Hobby Group</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="groupName" placeholder="Group Name" onChange={handleChange} value={formData.groupName} required className="input input-bordered w-full" />
        <select name="hobbyCategory" onChange={handleChange} value={formData.hobbyCategory} required className="select select-bordered w-full">
          <option value="">Select a Hobby</option>
          <option value="Music">Music</option>
          <option value="Painting">Painting</option>
          <option value="Photography">Photography</option>
          <option value="Gardening">Gardening</option>
          <option value="Gaming">Gaming</option>
        </select>
        <textarea name="description" placeholder="Description" onChange={handleChange} value={formData.description} required className="textarea textarea-bordered w-full" />
        <input name="meetingLocation" placeholder="Meeting Location" onChange={handleChange} value={formData.meetingLocation} required className="input input-bordered w-full" />
        <input name="maxMembers" type="number" placeholder="Max Members" onChange={handleChange} value={formData.maxMembers} required className="input input-bordered w-full" />
        <label className="block">
          <span className="text-gray-700">📅 Event Date</span>
          <input name="startDate" type="date" onChange={handleChange} value={formData.startDate} required className="input input-bordered w-full" />
        </label>
        <label className="block">
          <span className="text-gray-700">📌 Last Date to Join</span>
          <input name="lastDateToJoin" type="date" onChange={handleChange} value={formData.lastDateToJoin} required className="input input-bordered w-full" />
        </label>
        <input name="imageUrl" placeholder="Image URL" onChange={handleChange} value={formData.imageUrl} required className="input input-bordered w-full" />
        <input name="userName" value={formData.userName} readOnly className="input input-bordered w-full bg-gray-100" />
        <input name="email" value={formData.email} readOnly className="input input-bordered w-full bg-gray-100" />

        <button type="submit" className="btn btn-success w-full">
          🔄 Update Group
        </button>
      </form>

      {/* 🟡 Modal */}
      {showModal && (
        <dialog id="updateModal" className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Are you sure you want to update this group?</h3>
            <div className="modal-action">
              <form method="dialog" className="space-x-2">
                <button className="btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={confirmUpdate}>Yes, Update</button>
              </form>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}

export default UpdateGroupForm;
