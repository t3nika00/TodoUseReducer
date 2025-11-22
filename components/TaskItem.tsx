import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Task } from '../hooks/useTaskStorage';

interface TaskItemProps {
    task: Task;
    onToggle: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle }) => {
    return (
        <TouchableOpacity
            onPress={() => onToggle(task.id)}
            style={styles.taskItem}
            activeOpacity={0.6}
        >
            <Text style={[styles.taskText, task.completed && styles.taskCompleted]}>
                {task.text}
            </Text>
        </TouchableOpacity >
    )
}

const styles = StyleSheet.create({
    taskItem: {
        padding: 12,
    },
    taskText: {
        fontSize: 16,
        color: '#222',
    },
    taskCompleted: {
        textDecorationLine: 'line-through',
        color: '#999',
    },
})