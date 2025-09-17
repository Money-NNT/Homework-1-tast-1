import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';

const ProfileScreen = ({ route }) => {
  const { message } = route.params;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.messageText}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center', // Quan trọng: Giữ lại để căn giữa khối Text
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 40, 
  },
  messageText: {
    fontSize: 26,
    color: '#696969',
    // --- THAY ĐỔI DUY NHẤT Ở ĐÂY ---
    textAlign: 'left', // Đặt căn lề cho chữ bên trong khối là 'trái'
  },
});

export default ProfileScreen;