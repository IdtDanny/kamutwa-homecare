import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    // API call logic
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('Dashboard');
    }, 1500);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-100 dark:bg-gray-900">
      <LinearGradient colors={['#3b82f6', '#0d9488']} className="flex-1 p-6 justify-center">
        <View className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-3xl p-8 shadow-2xl">
          <Text className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-2">Welcome Back</Text>
          <Text className="text-gray-500 dark:text-gray-400 text-center mb-6">Login to access your health records</Text>
          
          <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</Text>
          <TextInput 
            value={email} 
            onChangeText={setEmail} 
            className="bg-gray-50 dark:bg-gray-700 px-4 py-3 rounded-xl mb-4 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600"
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</Text>
          <TextInput 
            value={password} 
            onChangeText={setPassword} 
            className="bg-gray-50 dark:bg-gray-700 px-4 py-3 rounded-xl mb-6 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600"
            placeholder="******"
            secureTextEntry
          />
          
          <TouchableOpacity 
            onPress={handleLogin} 
            disabled={loading}
            className="bg-blue-600 py-3 rounded-xl items-center shadow-lg mb-4"
          >
            {loading ? <ActivityIndicator color="white" /> : <Text className="text-white font-bold text-lg">Login</Text>}
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text className="text-center text-blue-600 font-medium">Don't have an account? Register</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}