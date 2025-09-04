
import React, { useContext } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const CreateGroup = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const createGroup = async (e) => {
    e.preventDefault();
    const form = e.target;
    const newGroup = Object.fromEntries(new FormData(form).entries());

    // normalize/convert
    if (newGroup.maxMembers) newGroup.maxMembers = Number(newGroup.maxMembers);
    if (newGroup.startDate) newGroup.startDate = new Date(newGroup.startDate).toISOString();

    // attach owner as member
    if (user?.email) {
      newGroup.ownerEmail = user.email;
      newGroup.ownerName = user.displayName || newGroup.userName || "";
      newGroup.members = [user.email];
      newGroup.membersCount = 1;
    } else {
      newGroup.members = Array.isArray(newGroup.members) ? newGroup.members : [];
      newGroup.membersCount = newGroup.members.length || 0;
    }

    newGroup.createdAt = new Date().toISOString();

    try {
      const res = await fetch("http://localhost:3000/groups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newGroup),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && (data.insertedId || data.id)) {
        Swal.fire({
          title: "HURRAH! Group created successfully",
          icon: "success",
          draggable: true,
        });

        // notify others (Home/AllGroup) if they’re listening
        window.dispatchEvent(
          new CustomEvent("groups:changed", {
            detail: { type: "created", groupId: data.insertedId || data.id },
          })
        );

        form.reset();
        navigate("/my-groups", { replace: true });
      } else {
        Swal.fire("Error", data?.error || "Could not create group", "error");
      }
    } catch (err) {
      console.error("Create group error:", err);
      Swal.fire("Server Error", "Could not reach server", "error");
    }
  };

  return (
    <div className="p-2 space-y-4">
      <div>
        <h2 className="text-6xl p-12 text-center">Create new groups</h2>
      </div>

      <form onSubmit={createGroup}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Group Name */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Group Name</label>
            <input required type="text" name="name" className="input w-full" placeholder="Group name" />
          </fieldset>

          {/* Hobby Category */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Hobby Category</label>
            <select required name="category" className="select w-full" defaultValue="">
              <option disabled value="">
                -- Select a category --
              </option>
              <option value="drawing">Drawing & Painting</option>
              <option value="photography">Photography</option>
              <option value="gaming">Video Gaming</option>
              <option value="fishing">Fishing</option>
              <option value="running">Running</option>
              <option value="cooking">Cooking</option>
              <option value="reading">Reading</option>
              <option value="writing">Writing</option>
            </select>
          </fieldset>

          {/* Description */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Description</label>
            <input required type="text" name="description" className="input w-full" placeholder="Add description" />
          </fieldset>

          {/* Meeting Location */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Meeting Location</label>
            <input required type="text" name="location" className="input w-full" placeholder="Enter meeting location" />
          </fieldset>

          {/* Max Members */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Max Members</label>
            <input type="number" name="maxMembers" className="input w-full" placeholder="Max members" min="1" />
          </fieldset>

          {/* Start Date */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Start Date</label>
            <input type="date" name="startDate" className="input w-full" />
          </fieldset>

          {/* Image URL */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Image URL</label>
            <input type="url" name="image" className="input w-full" placeholder="Image URL" />
          </fieldset>

          {/* User Name */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">User Name</label>
            <input type="text" name="userName" defaultValue={user?.displayName || ""} className="input w-full" placeholder="User name" />
          </fieldset>

          {/* User Email */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">User Email</label>
            <input type="email" name="userEmail" defaultValue={user?.email || ""} className="input w-full" placeholder="User email" />
          </fieldset>

          {/* Frequency */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Meeting Frequency</label>
            <select name="frequency" className="select w-full" defaultValue="">
              <option disabled value="">
                -- Select frequency --
              </option>
              <option value="weekly">Weekly</option>
              <option value="biweekly">Bi-weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </fieldset>
        </div>

        <input type="submit" className="btn w-full space-y-5 mt-5 btn-primary" value="Create Group" />
      </form>
    </div>
  );
};

export default CreateGroup;


