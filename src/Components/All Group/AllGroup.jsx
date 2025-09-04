

import React, { useEffect, useState, useCallback } from "react";
import Groupcard from "../Group Card/Groupcard";

const AllGroup = () => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchGroups = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/groups");
      const data = await res.json();
      setGroups(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch groups error:", err);
      setGroups([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGroups();
    const handler = () => fetchGroups();
    window.addEventListener("groups:changed", handler);
    return () => window.removeEventListener("groups:changed", handler);
  }, [fetchGroups]);

  return (
    <div>
      <div >
        <h2 className="text-2xl font-bold my-15 text-center">All Groups</h2>
      </div>

      {loading ? (
        <div>Loadingy...</div>
      ) : groups.length === 0 ? (
        <div className="text-center py-12 text-base-content/70">No groups found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {groups.map((group) => (
            <Groupcard key={group._id || group.id} group={group} onJoined={() => fetchGroups()} />
          ))}
        </div>
      )}
    </div>
  );
};

export default AllGroup;

