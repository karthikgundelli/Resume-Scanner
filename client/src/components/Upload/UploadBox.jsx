const UploadBox = ({ file, setFile }) => {
  return (
    <div className="border-2 border-dashed p-6 rounded-xl text-center">
      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => setFile(e.target.files[0])}
      />
      {file && <p className="mt-2 text-green-600">{file.name}</p>}
    </div>
  );
};

export default UploadBox;