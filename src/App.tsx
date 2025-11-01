import { useState } from 'react';
import { Toaster } from 'sonner@2.0.3';
import { TopBar } from './components/toolbar/TopBar';
import { DrawingSidebar } from './components/drawing/sidebar/DrawingSidebar';
import { ChartArea } from './components/chart/ChartArea';
import { WatchlistSidebar } from './components/watchlist/WatchlistSidebar';
import { PineEditor } from './components/pine/PineEditor';
import { TradingPanel } from './components/trading/TradingPanel';

export default function App() {
  const [activeTool, setActiveTool] = useState('cursor');
  const [bottomPanel, setBottomPanel] = useState<'none' | 'pine' | 'trading'>('none');

  return (
    <div className="h-screen w-screen flex flex-col bg-[#131722] overflow-hidden">
      <Toaster position="top-right" theme="dark" />
      <TopBar />
      <div className="flex-1 flex overflow-hidden">
        <DrawingSidebar activeTool={activeTool} onToolChange={setActiveTool} />
        <ChartArea 
          activeTool={activeTool} 
          bottomPanel={bottomPanel}
          onBottomPanelChange={setBottomPanel}
        />
        {bottomPanel === 'pine' && <PineEditor onClose={() => setBottomPanel('none')} />}
        {bottomPanel === 'trading' && <TradingPanel />}
        <WatchlistSidebar />
      </div>
    </div>
  );
}
