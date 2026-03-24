import { useState } from "react";
import { analyzeResume } from "../services/api";

const useUpload = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  const uploadResume = async (file, jd) => {
    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jobDescription", jd);

    try {
      setLoading(true);
      const res = await analyzeResume(formData);
      setData(res.data);
      return res.data;
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return { uploadResume, loading, data };
};

export default useUpload;