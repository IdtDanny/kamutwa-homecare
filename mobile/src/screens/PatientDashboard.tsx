import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function PatientDashboard({ navigation }: any) {
  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
      <ScrollView className="px-4 pt-4">
        <View className="mb-6">
          <Text className="text-3xl font-bold text-gray-900 dark:text-white">Muraho, Jean!</Text>
          <Text className="text-gray-500 dark:text-gray-400 text-sm mt-1">Your health journey, simplified.</Text>
        </View>

        {/* Elegant Gradient Card */}
        <TouchableOpacity onPress={() => navigation.navigate('BookAppointment')}>
          <LinearGradient
            colors={['#3b82f6', '#0d9488']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="p-6 rounded-3xl shadow-2xl mb-6 flex-row items-center justify-between"
          >
            <View>
              <Text className="text-white text-xl font-bold">Book a Consultation</Text>
              <Text className="text-white/80 text-sm mt-1">Find a specialist near you</Text>
            </View>
            <Text className="text-white text-4xl">📅</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Upcoming Appointments Section */}
        <Text className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Upcoming</Text>
        
        {/* Glass-style Card */}
        <View className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-4 shadow-lg mb-4 border border-white/20 dark:border-gray-700/50">
          <View className="flex-row justify-between items-start">
            <View>
              <Text className="text-gray-900 dark:text-white font-bold text-lg">Dr. Mukamana</Text>
              <Text className="text-gray-500 dark:text-gray-400 text-sm">General Checkup</Text>
              <Text className="text-blue-600 dark:text-blue-400 text-sm mt-2 font-medium">Today, 2:00 PM</Text>
            </View>
            <View className="bg-green-100 dark:bg-green-900/30 px-3 py-1 rounded-full">
              <Text className="text-green-700 dark:text-green-400 text-xs font-bold">CONFIRMED</Text>
            </View>
          </View>
          <TouchableOpacity className="mt-3 bg-blue-600 py-3 rounded-xl items-center shadow-md">
            <Text className="text-white font-semibold">Join Video Call</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Links */}
        <View className="flex-row justify-between mt-4 mb-8">
          <TouchableOpacity className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md p-5 rounded-2xl shadow-md items-center flex-1 mr-2 border border-gray-200 dark:border-gray-700">
            <Text className="text-3xl mb-1">💊</Text>
            <Text className="text-gray-700 dark:text-gray-300 text-xs font-medium">Medication</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md p-5 rounded-2xl shadow-md items-center flex-1 ml-2 border border-gray-200 dark:border-gray-700">
            <Text className="text-3xl mb-1">📋</Text>
            <Text className="text-gray-700 dark:text-gray-300 text-xs font-medium">History</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}