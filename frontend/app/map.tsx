import { View, Text, StyleSheet } from 'react-native';

/**
 * Map screen - Shows nearby bottle pins
 * TODO: Integrate React Native Maps
 * TODO: Display pins from API
 * TODO: Add claim functionality
 */
export default function MapScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>🗺️ Map View</Text>
      <Text style={styles.subtitle}>
        Coming soon: Interactive map with bottle pins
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
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#10b981',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 10,
  },
});
