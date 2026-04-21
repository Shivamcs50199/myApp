import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, useFonts } from '@expo-google-fonts/inter';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  onNext?: () => void;
}

export default function LocationCard({ onNext }: Props) {

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  if (!fontsLoaded) return null;

  return (
    <View style={styles.bottomWrapper}>

      <View style={styles.card}>

        <View style={styles.headerRow}>
          <Ionicons name="location-sharp" size={20} color="#4A3F36" />
          <Text style={styles.eyebrow}>GRANT ACCESS</Text>
        </View>

        <Text style={styles.heading}>
          You spend more when you're not home.
        </Text>

        <Text style={styles.body}>
          Location helps us detect patterns you usually miss.
        </Text>

        <TouchableOpacity style={styles.button} onPress={onNext}>
          <Text style={styles.buttonText}>
            Turn on location insights
          </Text>
        </TouchableOpacity>

      </View>

      <TouchableOpacity style={styles.notNowWrapper}>
        <Text style={styles.notNow}>Not now</Text>
        <View style={styles.underline} />
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  bottomWrapper: {
    width: '100%',
    paddingHorizontal: 18,
    alignItems: 'center',
    transform: [{ scale: 0.92 }],
  },

  card: {
    width: '100%',
    backgroundColor: '#F5F1EB',
    borderRadius: 26,
    paddingTop: 16,
    paddingBottom: 18,
    paddingHorizontal: 22,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },

  eyebrow: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    letterSpacing: 1.2,
    color: '#4A3F36',
  },

  heading: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 23,
    lineHeight: 32,
    color: '#2F241C',
    marginBottom: 6,
  },

  body: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    lineHeight: 22,
    color: '#3F342C',
    marginBottom: 14,
  },

  button: {
    backgroundColor: '#000000',
    paddingVertical: 14,
    borderRadius: 32,
    alignItems: 'center',
  },

  buttonText: {
    fontFamily: 'Inter_500Medium',
    color: '#ffffff',
    fontSize: 15,
  },

  notNowWrapper: {
    marginTop: 13,
    alignItems: 'center',
  },

  notNow: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#7a6d61',
  },

  underline: {
    marginTop: 2,
    height: 1,
    width: 60,
    backgroundColor: '#6E6258',
    opacity: 0.5,
  },

});