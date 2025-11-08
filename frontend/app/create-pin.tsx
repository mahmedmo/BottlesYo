import { View, Text, StyleSheet } from 'react-native';

/**
 * Create Pin screen - Post new bottle collection
 * TODO: Add camera integration
 * TODO: Add bottle count input
 * TODO: Add location picker
 * TODO: Submit to API
 */
export default function CreatePinScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>📍 Create Pin</Text>
      <Text style={styles.subtitle}>
        Coming soon: Post your bottle collection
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
    color: '#3b82f6',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 10,
  },
});
