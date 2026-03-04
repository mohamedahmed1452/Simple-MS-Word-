import { IoIosAdd } from "react-icons/io";
import { useSelector } from "react-redux";
import React, { useState } from "react";
import CreateModal from "../Common/CreateModal";
import RecentCard from "./Recent/RecentCard";

const Recent = () => {
  const documents = useSelector((state) => state.document);
  const [showModal, setShowModal] = useState(false);

  const sortedDocuments = [...documents].sort((a, b) => {
    const dateA = a.updated_at ? new Date(a.updated_at) : new Date(a.id);
    const dateB = b.updated_at ? new Date(b.updated_at) : new Date(b.id);
    return dateB - dateA;
  });

  return (
    <section className="w-full mt-10">
      <h2 className="text-xl font-semibold border-b text-gray-800">Recent</h2>
      <div className="flex items-center my-2 gap-2">
        <button
          onClick={() => setShowModal(true)}
          type="button"
          className="rounded-md cursor-pointer hover:bg-blue-900 bg-blue-700 text-white text-sm flex items-center px-2 py-1"
        >
          Add new <IoIosAdd className="text-xl mt-1" />
        </button>
      </div>
      <div className="flex flex-col w-full gap-2 items-top">
        {sortedDocuments.map((doc) => (
          <RecentCard key={doc.id} doc={doc} />
        ))}
      </div>
      {showModal && <CreateModal setShowModal={setShowModal} />}
    </section>
  );
};

export default Recent;
