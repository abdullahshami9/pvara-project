import React, { useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput, ScrollView, SafeAreaView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>PVARA Tracker App</Text>
      <Button title="Wallet" onPress={() => navigation.navigate('Wallet')} />
      <View style={styles.spacing} />
      <Button title="Pool" onPress={() => navigation.navigate('Pool')} />
      <View style={styles.spacing} />
      <Button title="Dashboard" onPress={() => navigation.navigate('Dashboard')} />
      <View style={styles.spacing} />
      <Button title="Register MT5" onPress={() => navigation.navigate('Register')} />
    </SafeAreaView>
  );
}

function WalletScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your TRC20 Wallet</Text>
      <Text style={styles.text}>Address: TY...mockAddress...</Text>
      <Text style={styles.text}>Balance: 1500.00 USDT</Text>
      <Button title="Copy Address" onPress={() => {}} />
      <Text style={styles.warning}>Only send USDT TRC20 (not ERC20/BEP20) or funds will be LOST</Text>
    </View>
  );
}

function PoolScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>PVARA Pool</Text>
      <Text style={styles.text}>Pool Total: $750 / $1000 threshold</Text>
      <Text style={styles.text}>Your Share: 25%</Text>
      <Text style={styles.text}>Members: 12 users</Text>
      <Text style={styles.text}>Bot Status: 🔴 Waiting</Text>
      <Button title="Join Pool" onPress={() => {}} />
    </View>
  );
}

function DashboardScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Trading Dashboard</Text>
      <Text style={styles.text}>Live Positions:</Text>
      <View style={styles.card}>
        <Text style={styles.text}>Ticket: 12345</Text>
        <Text style={styles.text}>Symbol: XAUUSD</Text>
        <Text style={styles.text}>Volume: 0.01</Text>
        <Text style={styles.text}>Profit: +15.20</Text>
      </View>
    </ScrollView>
  );
}

function RegisterScreen() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connect DooPrime MT5</Text>
      <TextInput
        style={styles.input}
        placeholder="MT5 Login"
        value={login}
        onChangeText={setLogin}
      />
      <TextInput
        style={styles.input}
        placeholder="MT5 Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <Button title="Connect Account" onPress={() => {}} />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Wallet" component={WalletScreen} />
        <Stack.Screen name="Pool" component={PoolScreen} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    marginBottom: 10,
  },
  spacing: {
    height: 10,
  },
  warning: {
    color: 'red',
    marginTop: 20,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginTop: 10,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
});
