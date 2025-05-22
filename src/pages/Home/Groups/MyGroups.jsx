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

    fetch(`https://hobby-hub-server.vercel.app/groups?email=${user.email}`)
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
      const res = await fetch(`https://hobby-hub-server.vercel.app/groups/${id}`, {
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
    return <p className="text-center text-red-500 mt-10 px-4">Please log in to view your groups.</p>;
  }

  if (loading) {
    return <p className="text-center mt-10 px-4">Loading your groups...</p>;
  }

  if (groups.length === 0) {
    return <p className="text-center mt-10 px-4">No groups found created by you.</p>;
  }

  return (
    <div className="max-w-5xl mx-auto p-4 mt-8 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">🧑‍💻 Update & delete Groups</h2>

      {/* Responsive scroll wrapper */}
      <div className="overflow-x-auto">
        <table className="table w-full border border-collapse border-gray-200 min-w-[600px]">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-3 py-2 text-left text-sm sm:text-base">#</th>
              <th className="px-3 py-2 text-left text-sm sm:text-base">Group Name</th>
              <th className="px-3 py-2 text-left text-sm sm:text-base">Category</th>
              <th className="px-3 py-2 text-left text-sm sm:text-base">Date</th>
              <th className="px-3 py-2 text-left text-sm sm:text-base">Actions</th>
            </tr>
          </thead>
          <tbody>
            {groups.map((group, index) => (
              <tr key={group._id} className="hover:bg-gray-50">
                <td className="px-3 py-2 text-sm sm:text-base">{index + 1}</td>
                <td className="px-3 py-2 text-sm sm:text-base">{group.groupName}</td>
                <td className="px-3 py-2 text-sm sm:text-base">{group.hobbyCategory}</td>
                <td className="px-3 py-2 text-sm sm:text-base">
                  {new Date(group.startDate).toLocaleDateString()}
                </td>
                <td className="px-3 py-2 space-x-2 text-sm sm:text-base whitespace-nowrap">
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

      {/* Optional: On very small screens, you might want to add a card/list fallback below */}
    </div>
  );
};

export default MyGroups;
