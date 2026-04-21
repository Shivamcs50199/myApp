import { Video } from 'expo-av';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LocationCard from '../components/LocationCard';
import PhoneCard from '../components/PhoneCard';

export default function HomeScreen() {

  const [stage, setStage] = useState(0);
  const [showWelcomeText, setShowWelcomeText] = useState(false);

  const videoOpacity = useRef(new Animated.Value(0)).current;
  const welcomeOpacity = useRef(new Animated.Value(0)).current;

  const locationY = useRef(new Animated.Value(140)).current;
  const locationOpacity = useRef(new Animated.Value(0)).current;

  const phoneY = useRef(new Animated.Value(140)).current;
  const phoneOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setTimeout(() => {
      setStage(1);
    }, 800);

    setTimeout(() => {
      Animated.timing(videoOpacity, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }).start(() => {
        setShowWelcomeText(true);
        Animated.timing(welcomeOpacity, {
          toValue: 1,
          duration: 600,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }).start();
      });
    }, 800);

    setTimeout(() => setStage(2), 3000);
  }, []);

  const handlePermission = () => {
    setStage(3);
    Animated.parallel([
      Animated.timing(locationY, {
        toValue: 0,
        duration: 500,
        easing: Easing.bezier(0.22, 1, 0.36, 1),
        useNativeDriver: true,
      }),
      Animated.timing(locationOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleNext = () => {
    Animated.parallel([
      Animated.timing(locationY, {
        toValue: 200,
        duration: 280,
        easing: Easing.bezier(0.4, 0, 1, 1),
        useNativeDriver: true,
      }),
      Animated.timing(locationOpacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      phoneY.setValue(140);
      phoneOpacity.setValue(0);
      setStage(4);

      requestAnimationFrame(() => {
        Animated.parallel([
          Animated.timing(phoneY, {
            toValue: 0,
            duration: 480,
            easing: Easing.bezier(0.22, 1, 0.36, 1),
            useNativeDriver: true,
          }),
          Animated.timing(phoneOpacity, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start();
      });
    });
  };

  return (
    <View style={styles.container}>

      {/* SPLASH */}
      {stage === 0 && (
        <View style={styles.splash}>
          <View style={styles.logoContainer}>
            <Image
              source={require('../assets/images/logo.png')}
              style={styles.logo}
            />
          </View>
        </View>
      )}

      {/* VIDEO */}
      {stage >= 1 && (
        <>
          <Animated.View style={[StyleSheet.absoluteFill, { opacity: videoOpacity }]}>
            <Video
              source={require('../assets/images/videos/dinal_1_1.mp4')}
              style={styles.video}
              shouldPlay
              isLooping
              isMuted
              resizeMode="cover"
            />
          </Animated.View>
          <View style={styles.overlay} />
        </>
      )}

      {/* LOGO on video */}
      {stage === 1 && (
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/images/logo.png')}
            style={styles.logo}
          />
        </View>
      )}

      {/* WELCOME TEXT */}
      {stage === 1 && showWelcomeText && (
        <Animated.View style={[styles.welcomeTextContainer, { opacity: welcomeOpacity }]}>
          <Text style={styles.welcome}>WELCOME</Text>
          <Text style={styles.sub}>TO ZINC</Text>
        </Animated.View>
      )}

      {/* NOTIFICATION */}
      {stage === 2 && (
        <View style={styles.notificationWrap}>
          <View style={styles.notificationBox}>
            <Text style={styles.title}>
              "ZINC" Would Like to Send You Notifications
            </Text>
            <Text style={styles.desc}>
              Notifications may include alerts and updates.
            </Text>
            <View style={styles.actions}>
              <TouchableOpacity onPress={handlePermission}>
                <Text style={styles.actionText}>Don't Allow</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handlePermission}>
                <Text style={styles.actionText}>Allow</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {/* STAGE 3 — LOCATION CARD */}
      {stage === 3 && (
        <Animated.View
          style={[
            styles.cardWrapper,
            {
              transform: [{ translateY: locationY }],
              opacity: locationOpacity,
            },
          ]}
        >
          <LocationCard onNext={handleNext} />
        </Animated.View>
      )}

      {/* STAGE 4 — PHONE CARD */}
      {stage === 4 && (
        <Animated.View
          style={[
            styles.cardWrapper,
            {
              transform: [{ translateY: phoneY }],
              opacity: phoneOpacity,
            },
          ]}
        >
          <PhoneCard />
        </Animated.View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: 'black',
  },

  splash: {
    flex: 1,
    backgroundColor: 'black',
  },

  video: {
    width: '100%',
    height: '100%',
  },

  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.15)',
  },

  logoContainer: {
    position: 'absolute',
    top: '42%',
    width: '100%',
    alignItems: 'center',
  },

  logo: {
    width: 90,
    height: 90,
  },

  welcomeTextContainer: {
    position: 'absolute',
    top: '42%',
    width: '100%',
    alignItems: 'center',
    marginTop: 91,
  },

  welcome: {
    fontSize: 26,
    color: '#F1ECE6',
    letterSpacing: 2,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },

  sub: {
    fontSize: 13,
    color: '#E0D8CE',
    letterSpacing: 2,
    marginTop: 2,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },

  notificationWrap: {
    position: 'absolute',
    top: '40%',
    width: '100%',
    alignItems: 'center',
  },

  notificationBox: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },

  desc: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 12,
    color: '#555',
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  actionText: {
    color: '#007AFF',
    fontSize: 16,
  },

  cardWrapper: {
    position: 'absolute',
    bottom: 8,
    left: 0,
    right: 0,
  },

});