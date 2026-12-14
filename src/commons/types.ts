
export interface StatisticsItemProps { 
  statsAll: number;
  statsDay: number;
  terms: TermItem;
}

export interface TermItem { 
  title: string;
  icon: string;
}

export interface StatsData {
  date: string;
  day: number;
  stats: Record<string, number>;
  increase: Record<string, number>;
}