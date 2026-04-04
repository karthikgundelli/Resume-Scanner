export default function Keywords({ missing = [] }) {
  return (
    <div className="bg-white shadow p-5 rounded mb-4">
      <h3 className="font-semibold text-gray-900 mb-2">Missing Keywords</h3>
      {missing.length === 0
        ? <div className="text-green-700">Your resume matches all JD keywords 🎉</div>
        : (<div className="flex flex-wrap gap-2">
          {missing.map(k => (
            <span key={k} className="bg-red-100 text-red-700 px-2 rounded text-sm">{k}</span>
          ))}
        </div>)
      }
    </div>
  );
}