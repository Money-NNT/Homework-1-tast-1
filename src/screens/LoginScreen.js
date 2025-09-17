import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, StatusBar } from 'react-native';

const LoginScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your email address"
        placeholderTextColor="#BDBDBD"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text style={styles.label}>Password</Text>
      {/* ---- BẮT ĐẦU PHẦN THAY ĐỔI CHO Ô PASSWORD ---- */}
      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Enter your password"
          placeholderTextColor="#BDBDBD"
          secureTextEntry={true}
        />

      </View>
      {/* ---- KẾT THÚC PHẦN THAY ĐỔI ---- */}

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Profile', { 
            message: 'Successfully logged in' 
        })}
      >
        <Text style={styles.buttonText}>Sign in</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
    color: '#b818a8ff',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: { // Style cho ô Email
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#c11cb0ff',
    borderRadius: 25, // Bo tròn nhiều hơn
    
    paddingHorizontal: 20,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 20,
  },
  // Style mới cho khung chứa ô Password
  passwordContainer: {
    flexDirection: 'row', // Sắp xếp TextInput và Text theo chiều ngang
    alignItems: 'center', // Căn giữa theo chiều dọc
    backgroundColor: '#ffffffff', // Màu vàng nhạt
    borderWidth: 1,
    borderColor: '#b818a8ff',
    borderRadius: 25,
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  // Style mới cho TextInput bên trong khung
  passwordInput: {
    flex: 1, // Chiếm hết không gian còn lại
    paddingVertical: 14,
    fontSize: 16,
  },
  // Style mới cho chữ "Strong Password"
  passwordStrengthText: {
    fontWeight: 'bold',
    color: '#333',
  },
  button: {
    backgroundColor: '#2906b8ff',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 20,
    elevation: 3,
    alignSelf: 'center',
    paddingHorizontal: 60,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default LoginScreen;