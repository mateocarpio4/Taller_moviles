import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface CustomButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary';
}

export const CustomButton: React.FC<CustomButtonProps> = ({
    title,onPress, variant = 'primary',
}) => {
    return (
        <TouchableOpacity
        style={[styles.button, variant === 'primary' ? styles.primary : styles.primary]}
        onPress={onPress}>
        <Text style={[styles.text, variant === 'primary' ? styles.text : styles.text]}>
            {title}</Text>
        </TouchableOpacity>
    );
    };

    const styles = StyleSheet.create({
    button: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 10,
        alignItems: 'center',
        marginVertical: 10,
    },
    primary: {
        backgroundColor: '#8C8072',
    },
    text: {
        fontSize: 15,
        fontWeight: '600',
        color: '#0000',
    }
});
