import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

const STORAGE_KEY = 'TODO_LIST_ITEMS';

export interface Task {
    id: string;
    text: string;
    completed?: boolean;
}

export const useTaskStorage = () => {

    const [tasks, setTasks] = useState<Task[]>([])

    const loadTasks = async () => {
        try {
            const json = await AsyncStorage.getItem(STORAGE_KEY);
            if (json) {
                setTasks(JSON.parse(json));
            }
        } catch (e) {
            console.warn('Save error', e)
        }
    };

    const saveTasks = async (tasksToSave: Task[]) => {
        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasksToSave));
        } catch (e) {
            console.warn('Save error', e);
        }
    };

    useEffect(() => {
        loadTasks();
    }, []);

    useEffect(() => {
        if (tasks.length > 0) {
            saveTasks(tasks);
    }
    }, [tasks]);

    const addTask = (text: string) => {
    if (text.trim()) {
      const newTask: Task = {
        id: Date.now().toString(),
        text: text.trim(),
        completed: false,
      };
      setTasks(prev => [...prev, newTask]);
    }
  };

  const toggleTask = (id: string) => {
    setTasks(prev => 
        prev.map(task =>
            task.id === id ? {...task, completed: !task.completed } : task
        )
    );
  };

  return {
    tasks, addTask, toggleTask,
  };
};
