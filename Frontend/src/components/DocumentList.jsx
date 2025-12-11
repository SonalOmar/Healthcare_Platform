import { downloadDocument, deleteDocument } from "../api";
import "./documentList.css";

function DocumentList({ documents, refresh }) {
  return (
    <div className="document-card">
      <h3>Your Uploaded Documents</h3>

      {documents.length === 0 ? (
        <p className="no-docs">No documents uploaded yet</p>
      ) : (
        <ul className="doc-list">
          {documents.map((doc) => (
            <li className="doc-item" key={doc.id}>
              <div className="doc-info">
                <span className="doc-name">{doc.filename}</span>
                <span className="doc-size">
                  {(doc.filesize / 1024).toFixed(1)} KB
                </span>
              </div>

              <div className="doc-actions">
                <button
                  className="download-btn"
                  onClick={() => downloadDocument(doc.id)}
                >
                  Download
                </button>

                <button
                  className="delete-btn"
                  onClick={async () => {
                    await deleteDocument(doc.id);
                    refresh();
                  }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DocumentList;
