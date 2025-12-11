import { useEffect, useState } from "react";
import UploadForm from "./components/UploadForm";
import DocumentList from "./components/DocumentList";
import { listDocuments } from "./api";
import "./app.css";

function App() {
  const [documents, setDocuments] = useState([]);

  const loadDocuments = async () => {
    const docs = await listDocuments();
    setDocuments(docs);
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  return (
    <div className="app-container">
      <header className="header">
        <h1>Healthcare Document Portal</h1>
        <p>Upload and manage your medical reports securely</p>
      </header>

      <div className="content">
        <UploadForm refresh={loadDocuments} />
        <DocumentList documents={documents} refresh={loadDocuments} />
      </div>
    </div>
  );
}

export default App;