export default function ScoreCard({ score }) {
  return (
    <div className="bg-gray-100 p-5 rounded shadow flex flex-col items-center mb-6">
      <div className="text-3xl font-bold text-blue-800">{score ?? "--"}/100</div>
      <div className="text-gray-700 mt-1">ATS Score</div>
    </div>
  );
}