import { useQuill } from "react-quilljs";
import "quill/dist/quill.snow.css";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../Components/Document/Header";
import MenuBar from "../../Components/Document/MenuBar";
import { updateDocument } from "../../redux/Slices/documentSlice";

const formats = [
  "bold",
  "italic",
  "underline",
  "strike",
  "align",
  "list",
  "indent",
  "size",
  "header",
  "link",
  "image",
  "video",
  "color",
  "background",
  "font",
  "script",
  "divider",
  "customTable",
  "customShape",
  "customChart",
  "lineHeight",
];

const Document = () => {
  const { quill, quillRef } = useQuill({
    modules: { toolbar: false },
    formats,
  });
  const params = useParams();
  const dispatch = useDispatch();
  const documents = useSelector((state) => state.document);
  const [currentDocument, setCurrentDocument] = useState(null);

  useEffect(() => {
    const foundDoc = documents.find((doc) => doc.id === parseInt(params.id));
    if (foundDoc) setCurrentDocument(foundDoc);
  }, [documents, params.id]);

  useEffect(() => {
    if (quill && currentDocument) {
      if (quill.getText().trim().length === 0) {
        quill.clipboard.dangerouslyPasteHTML(0, currentDocument.content || "");
      }
      quill.on("text-change", () => {
        const html = quill.getSemanticHTML
          ? quill.getSemanticHTML()
          : quill.root.innerHTML;
        dispatch(
          updateDocument({
            id: parseInt(params.id),
            title: currentDocument.title,
            content: html,
            updated_at: new Date().toISOString(),
          }),
        );
      });
    }
  }, [quill, currentDocument, params.id, dispatch]);

  return (
    <main className="bg-gray-200">
      <style>{`
        .ql-font-arial { font-family: Arial, Helvetica, sans-serif; }
        .ql-font-times-new-roman { font-family: 'Times New Roman', Times, serif; }
        .ql-font-courier-new { font-family: 'Courier New', Courier, monospace; }
        .ql-font-georgia { font-family: Georgia, serif; }
        .ql-font-tahoma { font-family: Tahoma, Geneva, sans-serif; }
        .ql-font-verdana { font-family: Verdana, Geneva, sans-serif; }
        .page-break { display: flex; align-items: center; justify-content: center; margin: 20px 0; page-break-after: always; user-select: none; }
        .page-break-line { flex: 1; height: 0; border-top: 1px dotted #9CA3AF; }
        .page-break-label { padding: 0 12px; font-size: 11px; color: #6B7280; font-family: 'Segoe UI', Tahoma, sans-serif; white-space: nowrap; }
        @media print { .page-break { visibility: hidden; height: 0; margin: 0; page-break-after: always; } }
        .ql-custom-table { margin: 16px 0; display: block; }
        .ql-custom-table table { border-collapse: collapse; width: 100%; }
        .ql-custom-table td { border: 1px solid #d1d5db; padding: 8px 12px; min-width: 60px; vertical-align: top; }
        .ql-custom-table td:focus { background-color: #EFF6FF; outline: 2px solid #3B82F6; outline-offset: -2px; }
        .ql-custom-table tr:first-child td { background-color: #F9FAFB; font-weight: 600; }
        .ql-custom-shape { display: inline-block; margin: 8px; cursor: pointer; transition: transform 0.2s; }
        .ql-custom-shape:hover { transform: scale(1.05); }
        .ql-custom-shape svg { display: block; }
        .ql-custom-chart { display: block; margin: 16px auto; text-align: center; }
        .ql-custom-chart svg { display: inline-block; max-width: 100%; }
      `}</style>
      <Header defaultName={currentDocument ? currentDocument.title : ""} />
      <MenuBar quill={quill} />
      <section className="w-full bg-white max-w-6xl mx-auto h-auto min-h-screen mt-10 shadow-sm border border-gray-300 pb-20">
        <div ref={quillRef} />
      </section>
    </main>
  );
};

export default Document;
