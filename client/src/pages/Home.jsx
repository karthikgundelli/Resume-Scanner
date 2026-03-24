import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UploadBox from "../components/Upload/UploadBox";
import DragDrop from "../components/Upload/DragDrop";
import useUpload from "../hooks/useUpload";
import Loader from "../components/common/Loader";

const Home = () => {
  const [file, setFile] = useState(null);
  const [jd, setJd] = useState("");
  const { uploadResume, loading } = useUpload();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!file || !jd) return alert("Fill all fields");

    const data = await uploadResume(file, jd);
    navigate("/result", { state: data });
  };

  return (
    <div className="p-4 md:p-10 max-w-4xl mx-auto">
      <h1 className="text-2xl md:text-4xl font-bold text-center mb-6">
        Analyze Your Resume
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        <UploadBox file={file} setFile={setFile} />
        <DragDrop setFile={setFile} />
      </div>

      <textarea
        placeholder="Paste Job Description"
        className="w-full mt-6 p-4 border rounded-xl"
        value={jd}
        onChange={(e) => setJd(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="w-full mt-6 bg-blue-600 text-white py-3 rounded-xl"
      >
        Analyze
      </button>

      {loading && <Loader />}
    </div>
  );
};

export default Home;