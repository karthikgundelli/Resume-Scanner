const Suggestions = ({ suggestions }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h3 className="font-semibold mb-3">Suggestions</h3>
      <ul className="list-disc pl-5 space-y-2">
        {suggestions.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
};

export default Suggestions;