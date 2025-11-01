interface PanelTabsProps {
  activePanel: 'none' | 'pine' | 'trading';
  onPanelChange: (panel: 'none' | 'pine' | 'trading') => void;
}

// 하단 패널 탭 컴포넌트
export function PanelTabs({ activePanel, onPanelChange }: PanelTabsProps) {
  return (
    <div className="h-10 border-t border-[#2a2e39] flex items-center px-3 text-xs text-[#787b86]">
      <button 
        onClick={() => onPanelChange(activePanel === 'pine' ? 'none' : 'pine')}
        className={`px-3 py-2 hover:text-white border-b-2 transition-colors ${
          activePanel === 'pine' 
            ? 'border-white text-white' 
            : 'border-transparent'
        }`}
      >
        Pine Editor
      </button>
      <button 
        onClick={() => onPanelChange(activePanel === 'trading' ? 'none' : 'trading')}
        className={`px-3 py-2 hover:text-white border-b-2 transition-colors ${
          activePanel === 'trading' 
            ? 'border-white text-white' 
            : 'border-transparent'
        }`}
      >
        Trading Panel
      </button>
    </div>
  );
}

