import React from "react";
import { BiDotsVertical, BiShareAlt, BiTrash } from "react-icons/bi";
import { FcDocument } from "react-icons/fc";
import { useDispatch } from "react-redux";
import { NavLink } from "react-router-dom";
import { deleteDocument } from "../../../redux/Slices/documentSlice";

export default function RecentCard({ doc }) {
  const dispatch = useDispatch();
  return (
    <div className="flex w-full shadow-md border items-center border-gray-50 px-2 py-1 gap-2 bg-white">
      <FcDocument className="text-3xl" />
      <div className="w-8/12 whitespace-nowrap text-ellipsis">
        <NavLink to={`/Document/${doc.id}`}>{doc.title}</NavLink>
      </div>
      <div className="w-1/3 flex items-center justify-end pr-4">
        <p>
          <strong>Last Opened: </strong>
          {new Date().toLocaleDateString()}
        </p>
      </div>
      <div className="w-1/3 text-2xl flex items-center gap-4 justify-end cursor-pointer">
        <BiTrash onClick={()=>dispatch(deleteDocument(doc.id))} color="red" />
      
      </div>
    </div>
  );
}
