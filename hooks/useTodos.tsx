import { useReducer } from 'react';

export type Task = {
  id: string;
  text: string;
  completed?: boolean;
}

type TaskAction =
  | { type: 'LOAD_TASKS'; payload: Task[] }
  | { type: 'ADD_TASK'; payload: string }
  | { type: 'TOGGLE_TASK'; payload: string }
  | { type: 'REMOVE_TASK'; payload: string };

const taskRecucer = (state: Task[], action: TaskAction): Task[] => {

  switch (action.type) {

    case 'ADD_TASK':
      if (action.payload.trim()) {
        const newTask: Task = {
          id: Date.now().toString(),
          text: action.payload.trim(),
          completed: false,
        };
        return [...state, newTask];
      }
      return state;

    case 'TOGGLE_TASK':
      return state.map(task =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task
      );

    case 'REMOVE_TASK':
      return state.filter(task => task.id !== action.payload);

    default:
      return state;

  }
};

export const useTodos = () => {

  const [tasks, dispatch] = useReducer(taskRecucer, []);

  const addTask = (text: string) => {
    dispatch({ type: 'ADD_TASK', payload: text })
  };

  const toggleTask = (id: string) => {
    dispatch({ type: 'TOGGLE_TASK', payload: id })
  };

  const removeTask = (id: string) => {
    dispatch({ type: 'REMOVE_TASK', payload: id })
  };

  return {
    tasks,
    addTask,
    toggleTask,
    removeTask,
  };
};
