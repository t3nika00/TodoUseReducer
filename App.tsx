import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TaskInput, TaskList } from './components';
import { useTodos } from './hooks/useTodos';

export default function App() {

  const { tasks, addTask, toggleTask, removeTask } = useTodos();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo List</Text>
      <TaskInput onAddTask={addTask} />
      <TaskList
        tasks={tasks}
        onToggleTask={toggleTask}
        onRemoveTask={removeTask}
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