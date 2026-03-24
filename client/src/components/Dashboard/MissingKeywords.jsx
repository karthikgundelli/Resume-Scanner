const MissingKeywords = ({ keywords }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h3 className="font-semibold mb-3">Missing Keywords</h3>
      <div className="flex flex-wrap gap-2">
        {keywords.map((k, i) => (
          <span
            key={i}
            className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm"
          >
            {k}
          </span>
        ))}
      </div>
    </div>
  );
};

export default MissingKeywords;