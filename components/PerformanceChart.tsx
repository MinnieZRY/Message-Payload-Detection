import React from 'react';
import {
  ComposedChart,
  Area,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { TimeSegmentData, BoxPlotProps } from '../types';
import { COLORS } from '../constants';

interface PerformanceChartProps {
  data: TimeSegmentData[];
  onDataClick: (data: TimeSegmentData) => void;
  highlightId?: string | null;
}

/**
 * Custom Shape for drawing the Boxplot.
 * Recharts passes x, y, width, height (for the bounding box of the bar).
 * We need to calculate the internal Y positions relative to the Y-Axis domain.
 * 
 * NOTE: The 'y' prop passed by Recharts corresponds to the top of the bar (the 'max' value).
 * The 'height' corresponds to the distance from 'max' to 0 (since we anchor at 0).
 * 
 * We assume the Bar dataKey is bound to 'max'.
 */
const CustomBoxShape = (props: any) => {
  const { x, y, width, height, payload } = props as BoxPlotProps & { payload: TimeSegmentData };
  
  // Safety check
  if (!payload || height === 0 || width === 0) return null;

  // We need to map data values to pixel coordinates.
  // Since we don't have direct access to the scale function easily here without hacking,
  // we rely on the proportional height logic assuming the axis starts at 0.
  // Pixel_Value = y + height - (Data_Value / Max_Bound * height)
  // HOWEVER, Recharts 'y' is the pixel value of the 'value' (max).
  // So: Pixel_Top = y.
  // The scale factor `k` = height / payload.max (assuming 0 baseline).
  
  // Let's deduce the scale factor.
  // Recharts coordinate system: y=0 is top. y increases downwards.
  // The bar `y` prop is the top pixel of the bar.
  // The bar `height` prop is the length of the bar.
  // The value represented by `y` is `payload.max`.
  // The value represented by `y + height` is `0`.
  
  const zeroY = (props.y || 0) + (props.height || 0);
  const maxVal = payload.max;
  
  // Avoid division by zero
  if (!maxVal) return null;

  const pixelsPerUnit = (props.height || 0) / maxVal;

  const getPixel = (value: number) => zeroY - (value * pixelsPerUnit);

  const minP = getPixel(payload.min);
  const q1P = getPixel(payload.q1);
  const medianP = getPixel(payload.median);
  const q3P = getPixel(payload.q3);
  const maxP = getPixel(payload.max);

  const boxWidth = (width || 0) * 0.6; // Make the box slightly narrower than the slot
  const center = (x || 0) + (width || 0) / 2;
  const left = center - boxWidth / 2;
  const right = center + boxWidth / 2;

  return (
    <g>
      {/* Whiskers Line (Vertical) */}
      <line
        x1={center}
        y1={minP}
        x2={center}
        y2={maxP}
        stroke={COLORS.primaryBlue}
        strokeWidth={2}
      />
      
      {/* Top Whisker Cap (Max) */}
      <line
        x1={left + boxWidth * 0.2} // slightly smaller cap
        y1={maxP}
        x2={right - boxWidth * 0.2}
        y2={maxP}
        stroke={COLORS.primaryBlue}
        strokeWidth={2}
      />

      {/* Bottom Whisker Cap (Min) */}
      <line
        x1={left + boxWidth * 0.2}
        y1={minP}
        x2={right - boxWidth * 0.2}
        y2={minP}
        stroke={COLORS.primaryBlue}
        strokeWidth={2}
      />

      {/* The Box (Q1 to Q3) */}
      <rect
        x={left}
        y={q3P}
        width={boxWidth}
        height={Math.max(q1P - q3P, 2)} // height is positive downwards
        fill={COLORS.primaryBlueTransparent}
        stroke={COLORS.primaryBlue}
        strokeWidth={1}
        rx={2}
      />

      {/* Median Line */}
      <line
        x1={left}
        y1={medianP}
        x2={right}
        y2={medianP}
        stroke={COLORS.medianRed}
        strokeWidth={2}
      />
    </g>
  );
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    // Find the payload from the bar chart (it contains the full details)
    const data = payload.find((p: any) => p.dataKey === 'max')?.payload as TimeSegmentData;
    // Fallback if hovering strictly over area chart and bar payload isn't first? 
    // Usually composed chart passes shared payload.
    const pointData = data || (payload[0].payload as TimeSegmentData);

    return (
      <div className="bg-white p-4 border border-gray-200 shadow-lg rounded-lg min-w-[240px]">
        <h3 className="text-gray-900 font-bold mb-3 border-b pb-2">{pointData.timeRange}</h3>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between items-center text-gray-600">
             <span>平均 Token 数:</span>
             <span className="font-semibold text-blue-500">{pointData.avgToken.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center text-gray-600 mb-2">
             <span>总请求数:</span>
             <span className="font-medium">{pointData.totalRequests.toLocaleString()}</span>
          </div>
          
          <div className="h-px bg-gray-100 my-2" />

          <div className="grid grid-cols-2 gap-x-4 gap-y-1">
             <span className="text-gray-500">最大耗时 (Max):</span>
             <span className="text-right font-medium">{pointData.max}ms</span>
             
             <span className="text-gray-500">上四分位 (Q3):</span>
             <span className="text-right font-medium">{pointData.q3}ms</span>
             
             <span className="text-gray-800 font-bold">中位数 (Median):</span>
             <span className="text-right font-bold text-[#F5222D]">{pointData.median}ms</span>
             
             <span className="text-gray-500">下四分位 (Q1):</span>
             <span className="text-right font-medium">{pointData.q1}ms</span>
             
             <span className="text-gray-500">最小耗时 (Min):</span>
             <span className="text-right font-medium">{pointData.min}ms</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export const PerformanceChart: React.FC<PerformanceChartProps> = ({ data, onDataClick, highlightId }) => {
  return (
    <div className="w-full h-full bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col">
       <div className="mb-6 text-left">
          <h2 className="text-lg font-bold text-gray-800">压力响应分布</h2>
       </div>

       <div className="flex-1 min-h-[400px]">
         <ResponsiveContainer width="100%" height="100%">
           <ComposedChart
             data={data}
             margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
             onClick={(state) => {
               if (state && state.activePayload && state.activePayload.length) {
                 onDataClick(state.activePayload[0].payload);
               }
             }}
           >
             <defs>
                <linearGradient id="colorToken" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#91ccff" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#91ccff" stopOpacity={0.05}/>
                </linearGradient>
             </defs>
             <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
             
             {/* Legend added */}
             <Legend verticalAlign="top" height={36} iconType="rect" />

             {/* X Axis */}
             <XAxis 
                dataKey="timeRange" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#6B7280', fontSize: 12 }} 
                dy={10}
             />

             {/* Y Axis 1: Response Time (Left) */}
             <YAxis 
               yAxisId="left"
               label={{ value: '响应耗时 (ms)', angle: -90, position: 'insideLeft', offset: 0, fill: '#6B7280', fontSize: 12 }}
               axisLine={false}
               tickLine={false}
               tick={{ fill: '#6B7280', fontSize: 12 }}
               domain={[0, (dataMax: number) => Math.ceil(dataMax * 1.1)]} 
             />

             {/* Y Axis 2: Token Count (Right) */}
             <YAxis 
               yAxisId="right"
               orientation="right"
               label={{ value: '平均 Token 数', angle: 90, position: 'insideRight', offset: 0, fill: '#6B7280', fontSize: 12 }}
               axisLine={false}
               tickLine={false}
               tick={{ fill: '#6B7280', fontSize: 12 }}
               domain={[0, (dataMax: number) => Math.ceil(dataMax * 1.2)]}
             />

             <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.02)' }} />

             {/* Area Chart: Tokens (Background) */}
             <Area 
               name="消息交换压力"
               yAxisId="right" 
               type="monotone" 
               dataKey="avgToken" 
               stroke="#91CCFF" 
               fill="url(#colorToken)" 
               activeDot={{ r: 6, strokeWidth: 2, fill: '#fff', stroke: '#2F54EB' }}
             />

             {/* Bar Chart: BoxPlot Holder */}
             {/* We map dataKey to 'max' to set the height of the container, but render via custom shape */}
             <Bar 
                name="调用耗时分布"
                yAxisId="left" 
                dataKey="max" 
                shape={<CustomBoxShape />} 
                barSize={40} // Controls width of the box column
                fill={COLORS.primaryBlue} // Used for Legend color
             >
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    cursor="pointer"
                    opacity={highlightId && highlightId !== entry.id ? 0.5 : 1}
                  />
                ))}
             </Bar>

           </ComposedChart>
         </ResponsiveContainer>
       </div>
    </div>
  );
};