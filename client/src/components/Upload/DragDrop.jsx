import { useDropzone } from "react-dropzone";

const DragDrop = ({ setFile }) => {
  const { getRootProps, getInputProps } = useDropzone({
    onDrop: (acceptedFiles) => {
      setFile(acceptedFiles[0]);
    },
  });

  return (
    <div
      {...getRootProps()}
      className="border-2 border-dashed p-6 rounded-xl text-center cursor-pointer"
    >
      <input {...getInputProps()} />
      <p>Drag & Drop Resume here</p>
    </div>
  );
};

export default DragDrop;