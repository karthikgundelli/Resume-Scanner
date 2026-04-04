import { useState } from 'react';
import Upload from '../components/Upload';
import ScoreCard from '../components/ScoreCard';
import Suggestions from '../components/Suggestions';
import Keywords from '../components/Keywords';

export default function Home() {
  const [result, setResult] = useState(null);

  return (
    <div>
      <Upload setResult={setResult} />
      {result &&
        <div className="w-full max-w-2xl mx-auto mt-8">
          <ScoreCard score={result.atsScore} />
          <Keywords missing={result.missingKeywords} />
          <Suggestions suggestions={result.suggestions} />
        </div>
      }
    </div>
  );
}