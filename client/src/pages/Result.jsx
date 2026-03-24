import { useLocation } from "react-router-dom";
import ScoreCard from "../components/Dashboard/ScoreCard";
import KeywordMatch from "../components/Dashboard/KeywordMatch";
import MissingKeywords from "../components/Dashboard/MissingKeywords";
import Suggestions from "../components/Dashboard/Suggestions";

const Result = () => {
  const { state } = useLocation();

  if (!state) return <p className="text-center mt-10">No Data</p>;

  return (
    <div className="p-4 md:p-10 grid lg:grid-cols-3 gap-6">
      <ScoreCard score={state.score} />

      <div className="lg:col-span-2 space-y-6">
        <KeywordMatch keywords={state.matchedKeywords} />
        <MissingKeywords keywords={state.missingKeywords} />
        <Suggestions suggestions={state.suggestions} />
      </div>
    </div>
  );
};

export default Result;