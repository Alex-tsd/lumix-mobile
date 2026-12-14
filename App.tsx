import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { registerRootComponent } from 'expo';
import { StatusBar } from 'expo-status-bar';
import LoginScreen from './src/screens/LoginScreen';
import EstudianteHomeScreen from './src/screens/EstudianteHomeScreen';
import ApoderadoHomeScreen from './src/screens/ApoderadoHomeScreen';
import { MobileUser, authService } from './src/services/authService';

function App() {
  const [currentUser, setCurrentUser] = useState<MobileUser | null>(authService.getUser());

  return (
    <View style={styles.root}>
      <StatusBar style="auto" />
      {!currentUser ? (
        <LoginScreen onLoginSuccess={setCurrentUser} />
      ) : currentUser.rol === 'estudiante' ? (
        <EstudianteHomeScreen
          user={currentUser}
          onLogout={() => {
            authService.logout();
            setCurrentUser(null);
          }}
        />
      ) : (
        <ApoderadoHomeScreen
          user={currentUser}
          onLogout={() => {
            authService.logout();
            setCurrentUser(null);
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
});

export default registerRootComponent(App);