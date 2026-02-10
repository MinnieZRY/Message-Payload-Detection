import { TimeSegmentData } from './types';

export const COLORS = {
  primaryBlue: '#2F54EB',
  primaryBlueTransparent: 'rgba(47, 84, 235, 0.6)',
  lightBlueTransparent: 'rgba(145, 204, 255, 0.3)',
  medianRed: '#F5222D',
  background: '#F5F7FA',
  white: '#FFFFFF',
  textMain: '#1F2937',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
};

// Helper to generate random integer
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1) + min);

// Generate Mock Data for the last hour (10-minute intervals)
export const generateMockData = (): TimeSegmentData[] => {
  const segments: string[] = [];
  // Use fixed date to match the UI default 2026/2/11 10:00 end time
  const now = new Date('2026-02-11T10:00:00');
  
  // Generate 6 segments representing the last hour (e.g., 09:00-09:10, 09:10-09:20, ... 09:50-10:00)
  for (let i = 5; i >= 0; i--) {
    const start = new Date(now.getTime() - (i + 1) * 10 * 60 * 1000);
    const end = new Date(now.getTime() - i * 10 * 60 * 1000);
    
    const formatTime = (date: Date) => {
        return date.getHours().toString().padStart(2, '0') + ':' + 
               date.getMinutes().toString().padStart(2, '0');
    };
    segments.push(`${formatTime(start)} – ${formatTime(end)}`);
  }

  // 1. Generate base data
  const rawData = segments.map((range, index) => {
    // Simulate some variability
    const baseLatency = randomInt(200, 400);
    const volatility = randomInt(50, 150);
    
    const min = baseLatency - randomInt(20, 50);
    const q1 = baseLatency;
    const median = baseLatency + randomInt(20, 40);
    const q3 = median + randomInt(30, 60);
    const max = q3 + volatility;
    
    // Ensure logical order just in case
    const sorted = [min, q1, median, q3, max].sort((a, b) => a - b);
    
    const avgToken = randomInt(800, 1800);
    const totalRequests = randomInt(5000, 25000);
    
    const avgLatency = Math.floor((sorted[0] + sorted[4]) / 2);

    // Calculate Per 1k Token Metrics (Rounded to 1 decimal place)
    const calculatePer1k = (latency: number, tokens: number) => {
       return parseFloat(((latency / tokens) * 1000).toFixed(1));
    };

    return {
      id: `seg-${index}`,
      timeRange: range,
      min: sorted[0],
      q1: sorted[1],
      median: sorted[2],
      q3: sorted[3],
      max: sorted[4],
      avgLatency: avgLatency,
      avgToken: avgToken,
      totalRequests,
      
      avgLatencyPer1kTokens: calculatePer1k(avgLatency, avgToken),
      maxLatencyPer1kTokens: calculatePer1k(sorted[4], avgToken),
      minLatencyPer1kTokens: calculatePer1k(sorted[0], avgToken),
      
      // Placeholder status, will be updated below
      status: 'Normal' as const, 
      exceptionCount: randomInt(0, 50),
    };
  });

  // 2. Identify the segment with the highest avgLatencyPer1kTokens
  let maxPer1k = -1;
  let maxIndex = -1;

  rawData.forEach((item, index) => {
    if (item.avgLatencyPer1kTokens > maxPer1k) {
      maxPer1k = item.avgLatencyPer1kTokens;
      maxIndex = index;
    }
  });

  // 3. Set status based on the max value
  return rawData.map((item, index) => {
    const isHighLoad = index === maxIndex;
    return {
      ...item,
      status: isHighLoad ? 'HighLoad' : 'Normal',
      // Add more exceptions if high load for realism
      exceptionCount: isHighLoad ? item.exceptionCount + randomInt(50, 200) : item.exceptionCount,
    } as TimeSegmentData;
  });
};