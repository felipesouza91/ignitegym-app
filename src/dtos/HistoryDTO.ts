export type HistoryDTO = {
  createdAt: number;
  exerciseId: string;
  group: string;
  id: number;
  name: string;
  userId: string;
};

export type HistoryGroupByDayDTO = {
  title: string;
  data: HistoryDTO[];
};

export type ListHistoryResponse = {
  title: string;
  exercises: HistoryDTO[];
};
