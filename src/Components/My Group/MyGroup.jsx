import React, { useContext, useEffect, useState, useCallback } from "react";
import { AuthContext } from "../../context/AuthContext";
import Groupcard from "../Group Card/Groupcard";

const MyGroup = () => {
  const { user } = useContext(AuthContext);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyGroups = useCallback(async () => {
    if (!user?.email) {
      setGroups([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:3000/groups?participant=${encodeURIComponent(user.email)}`);
      const data = await res.json();
      setGroups(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch my groups error:", err);
      setGroups([]);
    } finally {
      setLoading(false);
    }
  }, [user?.email]);

  useEffect(() => {
    fetchMyGroups();
    const handler = () => fetchMyGroups();
    window.addEventListener("groups:changed", handler);
    return () => window.removeEventListener("groups:changed", handler);
  }, [fetchMyGroups]);

  return (
    <div>
      <h2 className="text-2xl font-bold my-15 text-center">My Groups</h2>

      {loading ? (
        <div>Loading your groups...</div>
      ) : groups.length === 0 ? (
        <div className="p-8 bg-base-100 rounded-md text-center">You haven't created or joined any groups yet.</div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {groups.map((g) => (
            <Groupcard key={g._id || g.id} group={g} onJoined={() => fetchMyGroups()} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyGroup;
