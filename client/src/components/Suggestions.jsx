export default function Suggestions({ suggestions = [] }) {
  return (
    <div className="bg-white shadow p-5 rounded">
      <h3 className="font-semibold text-gray-900 mb-2">Suggestions</h3>
      <ul className="list-disc ml-5">
        {suggestions.length === 0
          ? <div className="text-green-700">Strong resume detected 🚀</div>
          : suggestions.map((s, i) => <li key={i}>{s}</li>)
        }
      </ul>
    </div>
  );
}