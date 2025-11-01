import { X } from 'lucide-react';

interface ToolMenuItem {
  name: string;
  shortcut?: string;
  icon?: string;
}

interface ToolMenuSection {
  title?: string;
  items: ToolMenuItem[];
}

interface ToolMenuProps {
  title: string;
  sections: ToolMenuSection[];
  onSelect: (toolName: string) => void;
  onClose: () => void;
  position?: { top: number; left: number };
}

// 도구 메뉴 컴포넌트
export function ToolMenu({ title, sections, onSelect, onClose, position }: ToolMenuProps) {
  return (
    <div 
      className="absolute bg-[#1c1e22] border border-[#2a2e39] rounded shadow-lg min-w-[240px] z-50 text-white"
      style={{ top: position?.top || 0, left: position?.left || 52 }}
    >
      {/* 헤더 */}
      <div className="flex items-center justify-between p-2 border-b border-[#2a2e39]">
        <span className="text-sm">{title}</span>
        <button 
          onClick={onClose}
          className="p-1 hover:bg-[#2a2e39] rounded"
        >
          <X className="w-3 h-3" />
        </button>
      </div>

      {/* 메뉴 아이템들 */}
      <div className="py-1">
        {sections.map((section, sectionIdx) => (
          <div key={sectionIdx}>
            {section.title && (
              <div className="px-3 py-1 text-[10px] text-[#787b86] uppercase tracking-wide">
                {section.title}
              </div>
            )}
            {section.items.map((item, itemIdx) => (
              <button
                key={itemIdx}
                onClick={() => {
                  onSelect(item.name);
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2 hover:bg-[#2a2e39] text-left text-sm"
              >
                <div className="flex items-center gap-2">
                  {item.icon && (
                    <span className="text-[#787b86]">{item.icon}</span>
                  )}
                  <span>{item.name}</span>
                </div>
                {item.shortcut && (
                  <span className="text-xs text-[#787b86]">{item.shortcut}</span>
                )}
              </button>
            ))}
            {sectionIdx < sections.length - 1 && (
              <div className="h-px bg-[#2a2e39] my-1" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

