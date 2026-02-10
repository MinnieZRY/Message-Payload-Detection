export interface TimeSegmentData {
  id: string;
  timeRange: string; // e.g., "04:00 – 08:00"
  
  // Boxplot Data (Response Time in ms)
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
  
  // Averages & Totals
  avgLatency: number;
  avgToken: number;
  totalRequests: number;
  
  // Per 1k Token Metrics
  avgLatencyPer1kTokens: number;
  maxLatencyPer1kTokens: number;
  minLatencyPer1kTokens: number;
  
  // Status
  status: 'Normal' | 'HighLoad';
  exceptionCount: number;
}

export interface BoxPlotProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payload?: TimeSegmentData;
  fill?: string;
  yAxis?: any;
}