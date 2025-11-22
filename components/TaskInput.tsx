import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';

interface TaskInputProps {
    onAddTask: (text: string) => void;
    placeholder?: string;
}

export const TaskInput: React.FC<TaskInputProps> = ({
    onAddTask,
}) => {
    const [newTask, setNewTask] = useState<string>("");

    const handleAddTask = () => {
        if (newTask.trim()) {
            onAddTask(newTask.trim());
            setNewTask("")
        }
    };

    return (
        <View style={styles.inputRow}>
            <TextInput
                style={styles.input}
                value={newTask}
                onChangeText={setNewTask}
                placeholder="Enter task"
                onSubmitEditing={handleAddTask}
            />
            <Text onPress={handleAddTask} style={styles.saveText}>Save</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingTop: 32,
        marginBottom: 16,
    },
    input: {
        flex: 1,
        padding: 8,
        marginRight: 8,
        fontSize: 24,
    },
    saveText: {
        color: '#007AFF',
        fontSize: 24,
        fontWeight: '600',
        paddingVertical: 8,
        paddingHorizontal: 10,
    },
});