import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { PerformanceChart } from './components/PerformanceChart';
import { DataTable } from './components/DataTable';
import { StatusPanel } from './components/StatusPanel';
import { TimeSegmentData } from './types';
import { generateMockData } from './constants';

const App: React.FC = () => {
  const [data, setData] = useState<TimeSegmentData[]>([]);
  const [selectedDataPointId, setSelectedDataPointId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Initial Data Load
  useEffect(() => {
    handleSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  // Simulate data fetching
  const handleSearch = () => {
    setLoading(true);
    // Simulate network delay for realism
    setTimeout(() => {
        const newData = generateMockData();
        setData(newData);
        setSelectedDataPointId(null); // Reset selection
        setLoading(false);
    }, 600);
  };

  const handleReset = () => {
    // Ideally reset date pickers here too
    setTimeout(() => {
        const newData = generateMockData();
        setData(newData);
        setSelectedDataPointId(null);
    }, 100);
  };

  const handleDataClick = (point: TimeSegmentData) => {
    setSelectedDataPointId(point.id);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#1F2937] pb-12">
      <Header
        onSearch={handleSearch}
        onReset={handleReset}
      />

      <main className="container mx-auto px-4 pt-6 max-w-7xl">
        <StatusPanel />
        
        {loading ? (
           <div className="w-full h-[600px] flex items-center justify-center bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 border-4 border-blue-200 border-t-[#2F54EB] rounded-full animate-spin"></div>
                <p className="text-gray-500 text-sm font-medium">正在加载分析数据...</p>
              </div>
           </div>
        ) : (
          <>
            <div className="h-[500px] lg:h-[600px] w-full mb-8">
              <PerformanceChart 
                data={data} 
                onDataClick={handleDataClick} 
                highlightId={selectedDataPointId}
              />
            </div>
            
            <DataTable 
                data={data} 
                selectedId={selectedDataPointId} 
            />
          </>
        )}
      </main>
    </div>
  );
};

export default App;