
import React from 'react';
import FountainBackground from './components/FountainBackground';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full bg-[#010409] overflow-hidden">
      {/* Enhanced Data Fountain Layer */}
      <FountainBackground />
      
      {/* Cinematic Ambient Overlays */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-cyan-500/[0.02] blur-[150px]"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] bg-cyan-600/[0.05] rounded-full blur-[120px]"></div>
      </div>
    </div>
  );
};

export default App;
