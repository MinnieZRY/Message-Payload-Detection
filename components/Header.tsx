import React from 'react';
import { Search, RotateCcw, Calendar } from 'lucide-react';

interface HeaderProps {
  onSearch: () => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSearch,
  onReset,
}) => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm sticky top-0 z-20">
      {/* Left: Title & Date Filter */}
      <div className="flex flex-col items-start gap-3 w-full md:w-auto">
        <h1 className="text-xl font-bold text-gray-800 whitespace-nowrap">消息负载监测</h1>
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-md px-3 py-1.5">
            <Calendar className="w-4 h-4 text-gray-400" />
            <input 
                type="datetime-local" 
                className="bg-transparent border-none text-sm text-gray-600 focus:ring-0 outline-none w-36 md:w-auto"
                defaultValue="2026-02-11T09:00"
            />
            <span className="text-gray-400">-</span>
            <input 
                type="datetime-local" 
                className="bg-transparent border-none text-sm text-gray-600 focus:ring-0 outline-none w-36 md:w-auto"
                defaultValue="2026-02-11T10:00"
            />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3 w-full md:w-auto justify-end">
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          重置
        </button>
        <button
          onClick={onSearch}
          className="flex items-center gap-2 px-6 py-2 text-sm font-medium text-white bg-[#2F54EB] rounded-lg hover:bg-blue-700 transition-colors shadow-sm active:transform active:scale-95"
        >
          <Search className="w-4 h-4" />
          查询
        </button>
      </div>
    </div>
  );
};