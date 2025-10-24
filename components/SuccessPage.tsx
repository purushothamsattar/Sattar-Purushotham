
import React from 'react';

interface SuccessPageProps {
  name: string;
  onReset: () => void;
}

const SuccessPage: React.FC<SuccessPageProps> = ({ name, onReset }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-4">
      <div className="bg-gray-800 rounded-2xl p-8 md:p-12 shadow-2xl shadow-green-500/20 max-w-2xl w-full">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-green-400 mb-4">
          Congratulations, {name}!
        </h1>
        <p className="text-lg text-gray-300 mb-2">
          Your registration for the AI Filmmaking Master Course is confirmed!
        </p>
        <p className="text-gray-400 mb-8">
          A confirmation email with all the details has been sent to your inbox.
        </p>
        <button
          onClick={onReset}
          className="text-lg font-semibold bg-gray-700 hover:bg-gray-600 text-white rounded-lg px-8 py-3 transition-colors duration-300"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default SuccessPage;
