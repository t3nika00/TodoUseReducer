import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Task } from '../hooks/useTodos';

type TaskItemProps = {
    task: Task;
    onToggle: (id: string) => void;
    onRemove: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({

    task, 
    onToggle, 
    onRemove
}) => {
    
    return (

        <View style={styles.taskItem}>
        <TouchableOpacity
            onPress={() => onToggle(task.id)}
            style={styles.taskItem}
            activeOpacity={0.6}
        >
            <Text style={[styles.taskText, task.completed && styles.taskCompleted]}>
                {task.text}
            </Text>
        </TouchableOpacity >

        <TouchableOpacity
            onPress={() => onRemove(task.id)}
                style={styles.removeButton}
                activeOpacity={0.6}
            >
                <Text style={styles.removeText}>Delete</Text>
        </TouchableOpacity>
        </View>
        
    )
}

const styles = StyleSheet.create({
    taskItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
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
        removeButton: {
        marginLeft: 10,
        padding: 4,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f66565ff',
    },
    removeText: {
        color: 'black',
        fontSize: 16,
    },
})