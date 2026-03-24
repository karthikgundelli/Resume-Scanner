const ScoreCard = ({ score }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow text-center">
      <h2 className="text-lg font-semibold">ATS Score</h2>
      <p className="text-5xl font-bold text-green-500">{score}%</p>
    </div>
  );
};

export default ScoreCard;