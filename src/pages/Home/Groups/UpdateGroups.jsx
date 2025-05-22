import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthContext } from "../../../context/AuthContext";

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

  useEffect(() => {
    fetch(`https://hobby-hub-server.vercel.app/groups/${id}`)
      .then(res => res.json())
      .then(data => {
        setFormData(prev => ({ ...prev, ...data }));
      })
      .catch(() => toast.error("❌ Failed to load group data!"));
  }, [id]);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const confirmUpdate = async () => {
    try {
      const { _id, ...updatePayload } = formData;
      const res = await fetch(`https://hobby-hub-server.vercel.app/groups/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatePayload),
      });
      const result = await res.json();
      console.log("Update result:", result);
      if (result.success) {
        toast.success("✅ Group updated successfully!");
        navigate("/my-groups");
      } else {
        toast.error("❌ Update failed!");
      }
    } catch (err) {
      toast.error("❌ Server error!");
    } finally {
      setShowModal(false);
    }
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log("Submitting update:", formData);
    setShowModal(true);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Update Hobby Group</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="groupName" value={formData.groupName} onChange={handleChange} required className="input input-bordered w-full" />
        <select name="hobbyCategory" value={formData.hobbyCategory} onChange={handleChange} required className="select select-bordered w-full">
          <option value="">Select a Hobby</option>
          <option value="Music">Music</option>
          <option value="Photography">Photography</option>
          <option value="Painting">Painting</option>
          <option value="Gardening">Gardening</option>
          <option value="Gaming">Gaming</option>
        </select>
        <textarea name="description" value={formData.description} onChange={handleChange} required className="textarea textarea-bordered w-full" />
        <input name="meetingLocation" value={formData.meetingLocation} onChange={handleChange} required className="input input-bordered w-full" />
        <input name="maxMembers" type="number" value={formData.maxMembers} onChange={handleChange} required className="input input-bordered w-full" />
        <input name="startDate" type="date" value={formData.startDate} onChange={handleChange} required className="input input-bordered w-full" />
        <input name="lastDateToJoin" type="date" value={formData.lastDateToJoin} onChange={handleChange} required className="input input-bordered w-full" />
        <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} required className="input input-bordered w-full" />
        <input name="userName" value={formData.userName} readOnly className="input input-bordered bg-gray-100 w-full" />
        <input name="email" value={formData.email} readOnly className="input input-bordered bg-gray-100 w-full" />
        <button type="submit" className="btn btn-success w-full">Update Group</button>
      </form>

      {showModal && (
        <dialog id="updateModal" className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Confirm update?</h3>
            <div className="modal-action">
              <div className="space-x-2">
                <button className="btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={confirmUpdate}>Yes, Update</button>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}

export default UpdateGroupForm;
