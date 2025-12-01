import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TaskInput, TaskList } from './components';
import { useTaskStorage } from './hooks/useTaskStorage';

export default function App() {

  const { tasks, addTask, toggleTask } = useTaskStorage();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo List</Text>
      <TaskInput onAddTask={addTask} />
      <TaskList
        tasks={tasks}
        onToggleTask={toggleTask}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 32,
    backgroundColor: '#fff',
    padding: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
});