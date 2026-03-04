import React, { useState } from "react";
import { RxCross1 } from "react-icons/rx";
import { useDispatch } from "react-redux";
import { addDocument } from "../../redux/Slices/documentSlice";

const CreateModal = ({ setShowModal }) => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(
      addDocument({
        id: Date.now(),
        title: title,
        content: "",
      }),
    );
    setShowModal(false);
  };

  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-[#00000022] flex items-center justify-center z-50">
      <div className="w-full max-w-sm bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between border-b pb-2 border-gray-200">
          <h2 className="text-xl font-semibold">Create New Document</h2>
          <button
            onClick={() => setShowModal(false)}
            type="button"
            className="text-sm text-gray-600 hover:text-gray-800 cursor-pointer"
          >
            <RxCross1 />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="my-4">
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Document Title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full p-2 rounded-lg bg-blue-700 text-sm font-semibold text-white hover:bg-blue-900 cursor-pointer transition-colors"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateModal;
