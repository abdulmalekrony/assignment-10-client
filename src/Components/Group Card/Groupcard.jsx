import React, { useContext, useMemo, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../../context/AuthContext";

function getIdString(id) {
  if (!id) return null;
  if (typeof id === "string") return id;
  if (id.$oid) return id.$oid;
  try {
    return id.toString?.() || String(id);
  } catch {
    return null;
  }
}

const Groupcard = ({ group, onJoined }) => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const groupId = useMemo(() => getIdString(group?._id || group?.id), [group]);

  const initialIsMember =
    !!(user?.email && Array.isArray(group?.members) && group.members.includes(user.email));

  const initialCount =
    typeof group?.membersCount === "number"
      ? group.membersCount
      : Array.isArray(group?.members)
      ? group.members.length
      : 0;

  const [isMember, setIsMember] = useState(initialIsMember);
  const [membersCount, setMembersCount] = useState(initialCount);
  const [joining, setJoining] = useState(false);

  const handleJoin = async () => {
    if (!user?.email) {
      navigate("/login", { state: { from: location }, replace: true });
      return;
    }
    if (!groupId) {
      Swal.fire("Error", "Missing group id — cannot join.", "error");
      return;
    }
    if (isMember) {
      Swal.fire("Info", "You already joined this group.", "info");
      return;
    }

    setJoining(true);
    try {
      const res = await fetch(`http://localhost:3000/groups/${groupId}/join`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ memberEmail: user.email }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        Swal.fire("Error", data?.error || `Failed to join (status ${res.status})`, "error");
        return;
      }

      if (data?.alreadyMember) {
        setIsMember(true);
        Swal.fire("Info", "You already joined this group.", "info");
        return;
      }

      setIsMember(true);
      setMembersCount((c) => (typeof c === "number" ? c + 1 : 1));
      Swal.fire("Joined!", "You joined the group.", "success");

      if (typeof onJoined === "function") onJoined(groupId);

      window.dispatchEvent(
        new CustomEvent("groups:changed", {
          detail: { type: "joined", groupId, memberEmail: user.email },
        })
      );
    } catch (err) {
      console.error("Join error:", err);
      Swal.fire("Network", "Could not reach server", "error");
    } finally {
      setJoining(false);
    }
  };

  return (
    <div className="card card-side bg-base-100 shadow-sm border rounded-xl overflow-hidden">
      <figure className="w-40 h-40 shrink-0">
        <img
          src={group?.image || "https://via.placeholder.com/600x400?text=No+Image"}
          alt={group?.name || "Group"}
          className="w-full h-full object-cover"
        />
      </figure>

      <div className="flex w-full justify-between p-4">
        <div className="pr-4">
          <h2 className="card-title">{group?.name}</h2>
          <p className="text-sm text-base-content/70 line-clamp-2">{group?.description}</p>

          <div className="my-5 text-xs text-base-content/60 flex flex-wrap gap-1">
            {group?.category && <span className="badge bg-red-300">{group.category}</span>}
            {group?.location && <span className="badge bg-blue-300">{group.location}</span>}
            <span className="badge bg-amber-600 ">{membersCount} members</span>
          </div>
        </div>

        <div className="card-actions items-end">
          <div className="flex flex-col gap-2">
            <button
              onClick={handleJoin}
              className={`btn ${isMember ? "btn-ghost bg-blue-200 text-black" : "btn-primary"}`}
              disabled={joining || isMember}
            >
              {joining ? "Joining..." : isMember ? "Joined" : "Join"}
            </button>

            <Link to={`/groups/${groupId}`} className="btn bg-amber-600">
              Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Groupcard;

