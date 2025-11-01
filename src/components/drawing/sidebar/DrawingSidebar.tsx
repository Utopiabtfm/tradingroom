import { useState, useRef } from 'react';
import { ToolMenu } from '../tools/ToolMenu';
import { DrawingToolMenu } from '../tools/DrawingToolMenu';
import { trendLineTools, fibonacciTools, shapesTools, patternsTools } from '../../../lib/toolMenuData';
import { toast } from 'sonner@2.0.3';
import * as Icons from '../../ToolIcons';

interface DrawingSidebarProps {
  activeTool: string;
  onToolChange: (tool: string) => void;
}

// 왼쪽 그리기 도구 사이드바 컴포넌트
export function DrawingSidebar({ activeTool, onToolChange }: DrawingSidebarProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 52 });
  const buttonRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  const tools = [
    { icon: 'CursorIcon', label: 'Cursor', id: 'cursor' },
    { icon: 'CrossIcon', label: 'Cross', id: 'cross' },
    { icon: 'TrendLineIcon', label: 'Trend Line', id: 'trendline', hasMenu: true },
    { icon: 'DrawIcon', label: 'Draw', id: 'draw', hasMenu: true },
    { icon: 'TextIcon', label: 'Text', id: 'text' },
    { icon: 'ShapesIcon', label: 'Shapes', id: 'shapes', hasMenu: true },
    { icon: 'ConnectIcon', label: 'Connect', id: 'connect' },
    { icon: 'PatternsIcon', label: 'Patterns', id: 'patterns', hasMenu: true },
    { icon: 'FibonacciIcon', label: 'Fibonacci', id: 'fibonacci', hasMenu: true },
    { icon: 'MeasureIcon', label: 'Measure', id: 'measure' },
    { icon: 'LockIcon', label: 'Lock', id: 'lock' }
  ];

  const handleToolClick = (toolId: string) => {
    const tool = tools.find(t => t.id === toolId);
    
    if (tool?.hasMenu) {
      const button = buttonRefs.current[toolId];
      if (button) {
        const rect = button.getBoundingClientRect();
        setMenuPosition({ top: rect.top, left: rect.right + 4 });
      }
      setOpenMenu(openMenu === toolId ? null : toolId);
    } else {
      if (toolId === 'screenshot') {
        toast.success('Screenshot captured!');
      } else if (toolId === 'lock') {
        toast.info('Drawing lock toggled');
      } else {
        onToolChange(toolId);
        setOpenMenu(null);
      }
    }
  };

  const handleMenuSelect = (toolName: string) => {
    toast.success(`${toolName} selected`);
    onToolChange(toolName.toLowerCase().replace(/\s+/g, '-'));
  };

  return (
    <>
      <div className="w-10 bg-[#1c1e22] border-r border-[#2a2e39] flex flex-col items-center py-2 gap-1 relative">
        {tools.map((tool) => {
          const IconComponent = Icons[tool.icon as keyof typeof Icons] as React.ComponentType;
          return (
            <button
              key={tool.id}
              ref={(el) => buttonRefs.current[tool.id] = el}
              onClick={() => handleToolClick(tool.id)}
              className={`w-8 h-8 flex items-center justify-center rounded transition-colors ${
                activeTool === tool.id || openMenu === tool.id
                  ? 'bg-[#2962ff] text-white'
                  : 'text-[#787b86] hover:text-white hover:bg-[#2a2e39]'
              }`}
              title={tool.label}
            >
              <IconComponent />
            </button>
          );
        })}
      </div>

      {/* Tool Menus */}
      {openMenu === 'draw' && (
        <DrawingToolMenu
          onSelect={handleMenuSelect}
          onClose={() => setOpenMenu(null)}
          position={menuPosition}
        />
      )}

      {openMenu === 'trendline' && (
        <ToolMenu
          title={trendLineTools.title}
          sections={trendLineTools.sections}
          onSelect={handleMenuSelect}
          onClose={() => setOpenMenu(null)}
          position={menuPosition}
        />
      )}

      {openMenu === 'fibonacci' && (
        <ToolMenu
          title={fibonacciTools.title}
          sections={fibonacciTools.sections}
          onSelect={handleMenuSelect}
          onClose={() => setOpenMenu(null)}
          position={menuPosition}
        />
      )}

      {openMenu === 'shapes' && (
        <ToolMenu
          title={shapesTools.title}
          sections={shapesTools.sections}
          onSelect={handleMenuSelect}
          onClose={() => setOpenMenu(null)}
          position={menuPosition}
        />
      )}

      {openMenu === 'patterns' && (
        <ToolMenu
          title={patternsTools.title}
          sections={patternsTools.sections}
          onSelect={handleMenuSelect}
          onClose={() => setOpenMenu(null)}
          position={menuPosition}
        />
      )}
    </>
  );
}

