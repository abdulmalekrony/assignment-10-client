import React, { useMemo, useState } from "react";
import { useLoaderData } from "react-router";
import Groupcard from "../Group Card/Groupcard";
import Carousel from "../../Carousel/Carousel";

const Home = () => {
  const groups = useLoaderData() || [];
  const [showAll, setShowAll] = useState(false);

  const displayed = useMemo(
    () => (showAll ? groups : groups.slice(0, 4)),
    [showAll, groups]
  );

  return (
    <div>
      <div className="my-10">
        <Carousel />
      </div>

      <h2 className="text-2xl md:text-3xl font-bold  text-center mb-15">Featured Groups</h2>

      {displayed.length === 0 ? (
        <div className="text-center py-12 text-base-content/70">
          No groups found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayed.map((group) => (
            <Groupcard key={group._id} group={group} />
          ))}
        </div>
      )}

      {groups.length > 4 && (
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setShowAll((s) => !s)}
            className="btn btn-primary"
          >
            {showAll ? "Show Less" : "Show More Groups"}
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;
