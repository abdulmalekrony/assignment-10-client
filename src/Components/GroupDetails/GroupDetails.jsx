import React from "react";
import { useLoaderData, useNavigate } from "react-router-dom";

const GroupDetails = () => {
  const group = useLoaderData(); // comes from route loader
  const navigate = useNavigate();

  if (!group) {
    return <div className="py-16 text-center">Group not found.</div>;
  }

  const {
    name,
    image,
    description,
    category,
    location,
    ownerName,
    ownerEmail,
    members = [],
    membersCount,
    maxMembers,
    frequency,
    startDate,
  } = group;

  const handleBack = () => navigate(-1);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mt-20">
      <div className="lg:col-span-3">
        <div className="w-full h-72 rounded-2xl overflow-hidden">
          <img src={image} alt={name} className="w-full h-full object-cover" />
        </div>

        <h1 className="mt-4 text-3xl font-bold">{name}</h1>
        <p className="mt-2 text-base-content/80">{description}</p>
      </div>

      <aside className="lg:col-span-2">
        <div className="card bg-base-100 shadow-md">
          <div className="card-body">
            <h2 className="card-title">Group Info</h2>

            <ul className="text-sm space-y-2">
              {category && (
                <li>
                  <span className="opacity-70">Category:</span> {category}
                </li>
              )}
              {location && (
                <li>
                  <span className="opacity-70">Location:</span> {location}
                </li>
              )}
              {frequency && (
                <li>
                  <span className="opacity-70">Frequency:</span> {frequency}
                </li>
              )}
              {startDate && (
                <li>
                  <span className="opacity-70">Start:</span>{" "}
                  {new Date(startDate).toLocaleDateString()}
                </li>
              )}
              <li>
                <span className="opacity-70">Owner:</span>{" "}
                {ownerName || ownerEmail || "Unknown"}
              </li>
              <li>
                <span className="opacity-70">Members:</span>{" "}
                {typeof membersCount === "number" ? membersCount : members?.length || 0}
                {maxMembers ? ` / ${maxMembers}` : ""}
              </li>
            </ul>

            <div className="mt-4 flex gap-2">
              
              <button onClick={handleBack} className="btn btn-ghost bg-amber-600">
                Back
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default GroupDetails;
