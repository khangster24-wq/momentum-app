import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { getOnboardingState } from '../lib/storage';

export default function Home() {
  const [checkingOnboarding, setCheckingOnboarding] = useState(true);

  useEffect(() => {
    getOnboardingState().then((state) => {
      if (!state?.completedOnboarding) {
        router.replace('/onboarding');
      } else {
        setCheckingOnboarding(false);
      }
    });
  }, []);

  if (checkingOnboarding) {
    return <View style={styles.container} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Momentum</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
});
