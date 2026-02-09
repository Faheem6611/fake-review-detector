import React, { useState } from 'react';
import { Header } from './components/Header';
import { ReviewInput } from './components/ReviewInput';
import { Dashboard } from './components/Dashboard';
import { analyzeReview } from './services/reviewService';
import { AnalysisState, ConnectionMode } from './types';
import { Wifi, WifiOff } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AnalysisState>({
    loading: false,
    result: null,
    error: null,
  });

  const [mode, setMode] = useState<ConnectionMode>(ConnectionMode.REAL);

  const handleAnalyze = async (text: string) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      const result = await analyzeReview(text, mode === ConnectionMode.MOCK);
      setState({ loading: false, result, error: null });
    } catch (err) {
      // If real mode fails, suggest mock mode or auto-switch
      if (mode === ConnectionMode.REAL) {
         setState({ 
           loading: false, 
           result: null, 
           error: "Failed to connect to Flask backend. Ensure server is running on localhost:5000." 
         });
      } else {
        setState({ loading: false, result: null, error: "Analysis failed." });
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col font-sans selection:bg-indigo-500/30">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 flex flex-col">
        
        {/* Connection Toggle */}
        <div className="flex justify-end mb-6">
           <button
             onClick={() => setMode(prev => prev === ConnectionMode.REAL ? ConnectionMode.MOCK : ConnectionMode.REAL)}
             className={`
               flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border transition-all
               ${mode === ConnectionMode.REAL 
                 ? 'bg-slate-800 border-indigo-500/30 text-indigo-400 hover:border-indigo-500' 
                 : 'bg-indigo-500/10 border-indigo-500 text-indigo-300'}
             `}
           >
             {mode === ConnectionMode.REAL ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
             {mode === ConnectionMode.REAL ? 'Backend Connected (Mode: Real)' : 'Backend Disconnected (Mode: Demo)'}
           </button>
        </div>

        {/* Error Alert */}
        {state.error && (
          <div className="mb-6 bg-red-500/10 border border-red-500/20 text-red-200 p-4 rounded-xl flex items-center justify-between animate-in fade-in slide-in-from-top-2">
            <span>{state.error}</span>
            <button 
              onClick={() => {
                setMode(ConnectionMode.MOCK);
                setState(prev => ({...prev, error: null}));
              }}
              className="text-xs bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg transition-colors font-medium"
            >
              Switch to Demo Mode
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
          <div className="lg:col-span-5 h-full min-h-[400px]">
            <ReviewInput onAnalyze={handleAnalyze} isLoading={state.loading} />
          </div>
          <div className="lg:col-span-7 h-full min-h-[400px]">
            <Dashboard data={state.result} />
          </div>
        </div>

        <footer className="mt-12 text-center text-slate-500 text-sm py-6">
           <p>Powered by Flask, Scikit-Learn, and React</p>
        </footer>
      </main>
    </div>
  );
};

export default App;