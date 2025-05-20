import { useEffect, useState, useContext } from "react";
import { toast } from "react-toastify";
import { AuthContext } from "../../../context/AuthContext";
import { Link } from "react-router-dom";

const MyGroups = () => {
  const { user } = useContext(AuthContext);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    fetch(`http://localhost:3000/groups?email=${user.email}`)
      .then(res => res.json())
      .then(data => {
        setGroups(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Failed to fetch groups", error);
        toast.error("❌ Failed to load groups");
        setLoading(false);
      });
  }, [user]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this group?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:3000/groups/${id}`, {
        method: "DELETE"
      });

      if (res.ok) {
        toast.success("✅ Group deleted successfully!");
        setGroups(prev => prev.filter(group => group._id !== id));
      } else {
        toast.error("❌ Failed to delete group!");
      }
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("❌ Server error occurred!");
    }
  };

  if (!user) {
    return <p className="text-center text-red-500 mt-10">Please log in to view your groups.</p>;
  }

  if (loading) {
    return <p className="text-center mt-10">Loading your groups...</p>;
  }

  if (groups.length === 0) {
    return <p className="text-center mt-10">No groups found created by you.</p>;
  }

  return (
    <div className="max-w-5xl mx-auto p-4 mt-8 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">🧑‍💻 My Created Groups</h2>
      <div className="overflow-x-auto">
        <table className="table w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th>#</th>
              <th>Group Name</th>
              <th>Category</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {groups.map((group, index) => (
              <tr key={group._id} className="hover">
                <td>{index + 1}</td>
                <td>{group.groupName}</td>
                <td>{group.hobbyCategory}</td>
                <td>{new Date(group.startDate).toLocaleDateString()}</td>
                <td className="space-x-2">
                  <Link to={`/update-group/${group._id}`}>
                    <button className="btn btn-sm btn-info">✏️ Update</button>
                  </Link>
                  <button
                    onClick={() => handleDelete(group._id)}
                    className="btn btn-sm btn-error"
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyGroups;
