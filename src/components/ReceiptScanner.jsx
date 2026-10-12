import {useState} from "react";
import {apiFetch} from "../services/api";
import "./ReceiptScanner.css";

function ReceiptScanner({ setTitle, setAmount, setCategory, setDate }) {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("🤖 Uploading Receipt...");

  function handleImage(e) {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  async function scanReceipt() {
    if (!image) {
      alert("Please select a receipt.");
      return;
    }

    try {
      setLoading(true);
      setLoadingText("🤖 Uploading Receipt...");

      setTimeout(() => {
        setLoadingText("🔍 Detecting Merchant...");
      }, 800);

      setTimeout(() => {
        setLoadingText("💰 Finding Total Amount...");
      }, 1800);

      setTimeout(() => {
        setLoadingText("📅 Reading Purchase Date...");
      }, 2800);

      setTimeout(() => {
        setLoadingText("🛒 Detecting Category...");
      }, 3800);

      const formData = new FormData();

      formData.append("receipt", image);

    const res=await apiFetch("/api/receipt/scan",{
method:"POST",
body:formData,
});

      const data = await res.json();

      console.log(data);

      setTitle(data.title || "");
      setAmount(data.amount || "");
      setCategory(data.category || "Other");
      setDate(data.date || "");

      setLoadingText("✅ Receipt Scanned Successfully");
    } catch (error) {
      console.log(error);

      alert("Failed to scan receipt.");
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 800);
    }
  }
  return (
    <div className="receipt-card">
      <h2>🤖 AI Receipt Scanner</h2>

      <p>
        Upload a receipt and let AI automatically extract the expense details.
      </p>

      <div className="upload-area">
        {preview ? (
          <img
            src={preview}
            alt="Receipt Preview"
            className="receipt-preview"
          />
        ) : (
          <div className="upload-placeholder">
            📷
            <p>Choose Receipt Image</p>
          </div>
        )}

        <input type="file" accept="image/*" onChange={handleImage} />
      </div>

      <button className="scan-btn" onClick={scanReceipt} disabled={loading}>
        {loading ? loadingText : "✨ Scan Receipt"}
      </button>
      {loading && (
        <div className="ai-loader">
          <div className="ai-spinner"></div>

          <p>{loadingText}</p>
        </div>
      )}

      {preview && !loading && (
        <div className="scan-success">
          <p>✅ Receipt Ready For Scan</p>
        </div>
      )}
    </div>
  );
}

export default ReceiptScanner;
