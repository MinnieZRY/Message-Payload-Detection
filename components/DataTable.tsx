import React from 'react';
import { TimeSegmentData } from '../types';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

interface DataTableProps {
  data: TimeSegmentData[];
  selectedId: string | null;
}

export const DataTable: React.FC<DataTableProps> = ({ data, selectedId }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mt-6">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider">
                时间段
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider">
                平均耗时 (ms)
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider">
                平均 Token 数
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider">
                千 Token 平均耗时 (ms)
              </th>
               <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider">
                千 Token 最大耗时 (ms)
              </th>
               <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider">
                千 Token 最小耗时 (ms)
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider">
                总请求数 (次)
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider">
                状态
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.map((row) => {
              const isSelected = selectedId === row.id;
              return (
                <tr 
                  key={row.id} 
                  className={`transition-colors duration-150 ${isSelected ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {row.timeRange}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {row.avgLatency}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {row.avgToken.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {row.avgLatencyPer1kTokens}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {row.maxLatencyPer1kTokens}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {row.minLatencyPer1kTokens}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {row.totalRequests.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-2">
                        {row.status === 'Normal' ? (
                            <>
                                <CheckCircle2 className="w-4 h-4 text-green-500" />
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                正常
                                </span>
                            </>
                        ) : (
                            <>
                                <AlertTriangle className="w-4 h-4 text-orange-500" />
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                                高负载
                                </span>
                            </>
                        )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};