import React from 'react';
import { FlatList, Text, StyleSheet } from 'react-native';
import { Task } from '../hooks/useTaskStorage';
import { TaskItem } from './TaskItem';

interface TaskListProps {
    tasks: Task[];
    onToggleTask: (id: string) => void;
}

export const TaskList: React.FC<TaskListProps> = ({
    tasks,
    onToggleTask
}) => {
    const renderTask = ({ item }: { item: Task }) => (
        <TaskItem
            task={item}
            onToggle={onToggleTask}
        />
    );

    return (
        <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={renderTask}
            ListEmptyComponent={
                <Text style={styles.emptyText}>No tasks yet</Text>
            }
            showsVerticalScrollIndicator={false}
        />
    );
};

const styles = StyleSheet.create({
    emptyText: {
        textAlign: 'center',
        color: '#999',
        padding: 16,
    },
})