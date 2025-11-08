import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { apiService } from '@/services/api';

/**
 * Home screen - Entry point for BottlesYo app
 * TODO: Add authentication flow here
 */
export default function HomeScreen() {
  const router = useRouter();
  const [healthStatus, setHealthStatus] = useState<string>('Checking...');

  useEffect(() => {
    // Test API connectivity on mount
    checkAPIHealth();
  }, []);

  const checkAPIHealth = async () => {
    try {
      const response = await apiService.healthCheck();
      setHealthStatus(`✅ Connected: ${response.message}`);
    } catch (error) {
      setHealthStatus('❌ API not reachable');
      console.error('API health check failed:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🍾 BottlesYo</Text>
      <Text style={styles.subtitle}>
        Sustainability meets opportunity, yo!
      </Text>

      <View style={styles.statusContainer}>
        <Text style={styles.statusText}>{healthStatus}</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.primaryButton]}
          onPress={() => router.push('/map')}
        >
          <Text style={styles.buttonText}>🗺️ Find Bottles</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.secondaryButton]}
          onPress={() => router.push('/create-pin')}
        >
          <Text style={styles.buttonText}>📍 Post Bottles</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.note}>
        MVP Version - Hackathon Build
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    padding: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#10b981',
  },
  subtitle: {
    fontSize: 18,
    color: '#6b7280',
    marginBottom: 40,
    textAlign: 'center',
  },
  statusContainer: {
    marginBottom: 30,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    minWidth: 200,
    alignItems: 'center',
  },
  statusText: {
    fontSize: 14,
    color: '#374151',
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 300,
    gap: 15,
  },
  button: {
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#10b981',
  },
  secondaryButton: {
    backgroundColor: '#3b82f6',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  note: {
    marginTop: 40,
    fontSize: 12,
    color: '#9ca3af',
  },
});
