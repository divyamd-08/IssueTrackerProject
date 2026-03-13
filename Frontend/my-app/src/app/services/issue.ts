export interface Issue {

  id: number;
  title: string;
  description: string;
  status: string;
  assignedTo: string;
  priority: string;
  dueDate?: string;

}