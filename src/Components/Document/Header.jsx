import { BiSolidGrid } from "react-icons/bi";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { updateDocumentTitle } from "../../redux/Slices/documentSlice";

export default function Header({ defaultName }) {
    const params = useParams();
    const dispact = useDispatch();
  return (
    <header className="w-full bg-blue-800 text-white flex items-center justify-between px-4 py-2">
      <div className="flex items-center">
        <span className="text-3xl mr-2">
          <BiSolidGrid />
        </span>
        <input
                  onChange={(e) =>
            dispact(
              updateDocumentTitle({
                id: params.id,
                title: e.target.value,
              }),
            )
          }
          type="text"
          defaultValue={defaultName}
          className="focus:outline-none"
        />
      </div>
      {console.log(defaultName)}
    </header>
  );
}
