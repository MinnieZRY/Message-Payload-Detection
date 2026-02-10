import React from 'react';
import { Cpu, Activity, BrainCircuit } from 'lucide-react';

export const StatusPanel: React.FC = () => {
  return (
    <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3 mb-6 animate-fade-in">
      {/* Hardware Section */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-xs sm:text-sm font-medium text-blue-700 shadow-sm transition-colors hover:bg-blue-100 cursor-default">
          <Cpu className="w-4 h-4" />
          <span>计算资源：NVIDIA A100 (80G) × 4</span>
        </div>
        
        <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-xs sm:text-sm font-medium text-blue-700 shadow-sm transition-colors hover:bg-blue-100 cursor-default">
          <Activity className="w-4 h-4" />
          <span>显存占用：65%</span>
        </div>
      </div>

      {/* Divider for larger screens */}
      <div className="hidden sm:block w-px h-4 bg-gray-300 mx-1"></div>

      {/* Model Section */}
      <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full text-xs sm:text-sm font-medium text-indigo-700 shadow-sm transition-colors hover:bg-indigo-100 cursor-default">
        <BrainCircuit className="w-4 h-4" />
        <span>当前模型：Qwen72B / deepseek-v3 / Qwen3-VL-30B / bge-m3</span>
      </div>
    </div>
  );
};