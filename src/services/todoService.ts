export type Task = {
  id: number;
  text: string;
  completed: boolean;
};

export async function fetchTasks(): Promise<Task[]> {
  return [];
}
