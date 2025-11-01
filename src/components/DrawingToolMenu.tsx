import { useState } from 'react';
import { ToolMenu } from './ToolMenu';

interface DrawingToolMenuProps {
  onSelect: (tool: string) => void;
  onClose: () => void;
  position?: { top: number; left: number };
}

export function DrawingToolMenu({ onSelect, onClose, position }: DrawingToolMenuProps) {
  const [valuesOnLongPress, setValuesOnLongPress] = useState(false);

  const sections = [
    {
      items: [
        { name: 'Cross', icon: '✕' },
        { name: 'Dot', icon: '•' },
        { name: 'Arrow', icon: '➜' },
        { name: 'Demonstration', icon: '▶' },
        { name: 'Magic', icon: '🪄' },
        { name: 'Eraser', icon: '⌫' },
      ]
    }
  ];

  return (
    <div 
      className="absolute bg-[#1c1e22] border border-[#2a2e39] rounded shadow-lg min-w-[240px] z-50 text-white"
      style={{ top: position?.top || 0, left: position?.left || 52 }}
    >
      <div className="py-1">
        {sections[0].items.map((item, idx) => (
          <button
            key={idx}
            onClick={() => {
              onSelect(item.name);
              onClose();
            }}
            className="w-full flex items-center gap-3 px-3 py-2 hover:bg-[#2a2e39] text-left text-sm"
          >
            <span className="text-[#787b86]">{item.icon}</span>
            <span>{item.name}</span>
          </button>
        ))}
        
        <div className="h-px bg-[#2a2e39] my-1" />
        
        {/* Values tooltip toggle */}
        <div className="flex items-center justify-between px-3 py-2 hover:bg-[#2a2e39]">
          <span className="text-sm">Values tooltip on long press</span>
          <button
            onClick={() => setValuesOnLongPress(!valuesOnLongPress)}
            className={`relative w-10 h-5 rounded-full transition-colors ${
              valuesOnLongPress ? 'bg-[#2962ff]' : 'bg-[#2a2e39]'
            }`}
          >
            <div
              className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform ${
                valuesOnLongPress ? 'translate-x-5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
