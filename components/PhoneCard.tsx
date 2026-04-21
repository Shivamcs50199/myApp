import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, useFonts } from '@expo-google-fonts/inter';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Keyboard,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

interface Props {
  onNext?: () => void;
}

export default function PhoneCard({ onNext }: Props) {

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  const [phone, setPhone] = useState('');
  const [checked, setChecked] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const checkScale = useRef(new Animated.Value(1)).current;
  const cardY = useRef(new Animated.Value(0)).current;

  // Auto-focus input when card mounts so keyboard opens immediately
  useEffect(() => {
    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
    return () => clearTimeout(focusTimer);
  }, []);

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSub = Keyboard.addListener(showEvent, (e) => {
      const duration = Platform.OS === 'ios' ? (e.duration || 300) : 300;
      Animated.timing(cardY, {
        toValue: -e.endCoordinates.height,
        duration,
        easing: Easing.bezier(0.22, 1, 0.36, 1),
        useNativeDriver: true,
      }).start();
    });

    const hideSub = Keyboard.addListener(hideEvent, (e) => {
      const duration = Platform.OS === 'ios' ? (e.duration || 300) : 300;
      Animated.timing(cardY, {
        toValue: 0,
        duration,
        easing: Easing.bezier(0.22, 1, 0.36, 1),
        useNativeDriver: true,
      }).start();
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const formatPhone = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 10);
    if (digits.length <= 5) return digits;
    return digits.slice(0, 5) + ' ' + digits.slice(5);
  };

  const handlePhoneChange = (t: string) => {
    const formatted = formatPhone(t);
    setPhone(formatted);
    if (formatted.replace(/\D/g, '').length === 10) {
      Keyboard.dismiss();
    }
  };

  const handleCheck = () => {
    setChecked(prev => !prev);
    Animated.sequence([
      Animated.timing(checkScale, {
        toValue: 0.8,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.timing(checkScale, {
        toValue: 1,
        duration: 150,
        easing: Easing.out(Easing.back(3)),
        useNativeDriver: true,
      }),
    ]).start();
  };

  if (!fontsLoaded) return null;

  const digits = phone.replace(/\D/g, '');
  const isReady = digits.length === 10 && checked;

  return (
    <Animated.View style={[styles.outerWrapper, { transform: [{ translateY: cardY }] }]}>
      <View style={styles.bottomWrapper}>

        {/* NUMBER INPUT CARD — TouchableWithoutFeedback so tap passes to TextInput */}
        <TouchableWithoutFeedback onPress={() => inputRef.current?.focus()}>
          <View style={styles.card}>
            <Text style={styles.eyebrow}>YOUR MOBILE NUMBER</Text>

            <View style={styles.inputRow}>
              <TextInput
                ref={inputRef}
                style={digits.length > 0 ? styles.numberDisplay : styles.numberPlaceholder}
                keyboardType="number-pad"
                value={phone}
                onChangeText={handlePhoneChange}
                placeholder="|"
                placeholderTextColor="#C4BAB0"
                caretHidden={digits.length > 0}
                autoFocus={false}
                showSoftInputOnFocus={true}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>

        {/* CONSENT + BUTTON */}
        <View style={styles.footer}>

          <TouchableOpacity
            style={styles.checkRow}
            onPress={handleCheck}
            activeOpacity={0.8}
          >
            <Animated.View
              style={[
                styles.checkbox,
                checked && styles.checkboxChecked,
                { transform: [{ scale: checkScale }] },
              ]}
            >
              {checked && <Text style={styles.checkmark}>✓</Text>}
            </Animated.View>
            <Text style={styles.consentText}>
              allow ZINC to access your credit information from{' '}
              <Text style={styles.consentLink}>RBI approved bureaus</Text>
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, isReady && styles.buttonReady]}
            activeOpacity={isReady ? 0.85 : 1}
            onPress={isReady ? onNext : undefined}
          >
            <Text style={[styles.buttonText, isReady && styles.buttonTextReady]}>
              Setup your membership
            </Text>
          </TouchableOpacity>

          <Text style={styles.legal}>
            by proceeding you agree to our{' '}
            <Text style={styles.legalLink}>terms of use</Text>
            {' '}&{' '}
            <Text style={styles.legalLink}>privacy policy</Text>
          </Text>

        </View>

      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({

  outerWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },

  bottomWrapper: {
    paddingHorizontal: 14,
    paddingBottom: 10,
    gap: 3,
  },

  card: {
    backgroundColor: '#F7F4F0',
    borderRadius: 22,
    paddingTop: 20,
    paddingBottom: 24,
    paddingHorizontal: 24,
  },

  eyebrow: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    letterSpacing: 2.5,
    color: '#8C8076',
    textAlign: 'center',
    marginBottom: 16,
  },

  inputRow: {
    minHeight: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },

  numberPlaceholder: {
    fontFamily: 'Inter_400Regular',
    fontSize: 34,
    color: '#C4BAB0',
    textAlign: 'center',
    width: '100%',
    height: 52,
  },

  numberDisplay: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 38,
    letterSpacing: 1.5,
    color: '#1A120B',
    textAlign: 'center',
    width: '100%',
    height: 52,
  },

  footer: {
    backgroundColor: '#F7F4F0',
    borderRadius: 22,
    paddingTop: 16,
    paddingBottom: 18,
    paddingHorizontal: 20,
    gap: 14,
  },

  checkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },

  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#9C8E83',
    marginTop: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkboxChecked: {
    backgroundColor: '#1A120B',
    borderColor: '#1A120B',
  },

  checkmark: {
    color: '#fff',
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
  },

  consentText: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 19,
    color: '#5C4F46',
  },

  consentLink: {
    fontFamily: 'Inter_500Medium',
    textDecorationLine: 'underline',
    color: '#3A2E28',
  },

  button: {
    backgroundColor: '#D4CEC9',
    paddingVertical: 15,
    borderRadius: 32,
    alignItems: 'center',
  },

  buttonReady: {
    backgroundColor: '#1A120B',
  },

  buttonText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 15,
    color: '#8C8076',
  },

  buttonTextReady: {
    color: '#F7F4F0',
  },

  legal: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: '#8C8076',
    textAlign: 'center',
    lineHeight: 17,
  },

  legalLink: {
    textDecorationLine: 'underline',
    color: '#5C4F46',
  },

});