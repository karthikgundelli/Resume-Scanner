import axios from "axios";

export const analyzeResume = async (formData) => {
  return axios.post('https://resume-scanner-tdmk.onrender.com/api/analyze', formData, {
    headers: {'Content-Type': 'multipart/form-data'}
  }).then(res => res.data);
};
