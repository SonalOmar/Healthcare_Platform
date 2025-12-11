import { useState } from "react";
import { uploadPDF } from "../api";
import Toast from "./Toast";
import "./uploadForm.css";

function UploadForm({ refresh }) {
  const [file, setFile] = useState(null);
  const [toast, setToast] = useState(null);

  
 const handleUpload = async () => {
   if (!file) {
     setToast({ type: "error", message: "Please select a PDF file" });
     return;
   }

   try {
     await uploadPDF(file);
     setToast({ type: "success", message: "Document uploaded successfully" });
     setFile(null);
     refresh();
   } catch (err) {
     // Check if backend sent a response
     if (err.response && err.response.data && err.response.data.detail) {
       setToast({
         type: "error",
         message: err.response.data.detail, // use backend message directly
       });
     } else {
       setToast({ type: "error", message: "Upload failed, try again" });
     }
   }
 };


  return (
    <div className="upload-box">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <h3>Upload PDF Report</h3>

      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => {
          setFile(e.target.files[0]);
        }}
      />

      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}

export default UploadForm;
