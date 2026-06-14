import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  X,
  Phone,
  Hospital,
  Ambulance,
  AlertTriangle,
  Heart,
  Users,
  Navigation,
  Clock,
} from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';
import { GlassCard } from '@/components';

export default function EmergencyScreen() {
  const { colors } = useApp();
  const router = useRouter();

  const [isSOSActive, setIsSOSActive] = useState(false);
  const [isNotifying, setIsNotifying] = useState(false);

  const handleCall = (number: string) => {
    Linking.openURL(`tel:${number}`);
  };

  const handleSOS = () => {
    setIsSOSActive(true);

    Alert.alert(
      'Emergency Activated',
      'CareChain AI is notifying emergency contacts and analyzing risk...',
    );

    // simulate emergency AI flow
    setTimeout(() => {
      setIsSOSActive(false);
      Alert.alert(
        'Help Dispatched',
        'Family members and emergency services have been notified.',
      );
    }, 2500);
  };

  const notifyFamily = () => {
    setIsNotifying(true);

    setTimeout(() => {
      setIsNotifying(false);
      Alert.alert(
        'Family Notified',
        'All emergency contacts have been alerted successfully.',
      );
    }, 1500);
  };

  const nearbyFacilities = [
    { name: 'City Hospital', distance: '2.5 km', type: 'Hospital', eta: '8 min' },
    { name: 'Primary Health Center', distance: '0.8 km', type: 'Clinic', eta: '3 min' },
    { name: 'Apollo Hospital', distance: '5.2 km', type: 'Hospital', eta: '15 min' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* HEADER */}
      <LinearGradient colors={['#EF4444', '#DC2626']} style={styles.header}>
        <SafeAreaView edges={['top']} style={styles.safe}>
          <TouchableOpacity onPress={() => router.back()}>
            <X size={24} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.title}>Emergency Care</Text>

          <View style={{ width: 24 }} />
        </SafeAreaView>

        {/* SOS */}
        <View style={styles.sosBox}>
          <Text style={styles.sosText}>Emergency Assistance</Text>

          <TouchableOpacity
            style={[styles.sosButton, isSOSActive && { opacity: 0.6 }]}
            onPress={handleSOS}
            disabled={isSOSActive}
          >
            {isSOSActive ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <AlertTriangle size={26} color="#fff" />
                <Text style={styles.sosLabel}>ACTIVATE SOS</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content}>

        {/* CRITICAL SERVICES */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Emergency Services
        </Text>

        {[
          { name: 'Emergency Helpline', number: '112' },
          { name: 'Ambulance', number: '108' },
          { name: 'Police', number: '100' },
        ].map((item, i) => (
          <TouchableOpacity
            key={i}
            style={styles.card}
            onPress={() => handleCall(item.number)}
          >
            <View>
              <Text style={[styles.cardTitle, { color: colors.text }]}>
                {item.name}
              </Text>
              <Text style={{ color: colors.textSecondary }}>
                {item.number}
              </Text>
            </View>

            <Phone size={20} color={colors.primary} />
          </TouchableOpacity>
        ))}

        {/* NEARBY HOSPITALS */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Nearby Hospitals
        </Text>

        {nearbyFacilities.map((h, i) => (
          <View key={i} style={styles.card}>
            <View>
              <Text style={[styles.cardTitle, { color: colors.text }]}>
                {h.name}
              </Text>
              <Text style={{ color: colors.textSecondary }}>
                {h.distance} • {h.type}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() =>
                Linking.openURL(`https://www.google.com/maps/search/${h.name}`)
              }
            >
              <Navigation size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
        ))}

        {/* FAMILY ALERT */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Family Alert System
        </Text>

        <TouchableOpacity
          style={[styles.notifyBtn, { backgroundColor: colors.primary }]}
          onPress={notifyFamily}
        >
          {isNotifying ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Users size={18} color="#fff" />
              <Text style={styles.notifyText}>Notify All Family Members</Text>
            </>
          )}
        </TouchableOpacity>

        {/* EMERGENCY GUIDE */}
        <GlassCard>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Emergency Guidance
          </Text>

          <Text style={{ color: colors.textSecondary, marginTop: 8 }}>
            • Chest pain → Call 108 immediately{"\n"}
            • Breathing difficulty → Sit upright & stay calm{"\n"}
            • Stroke symptoms → Act within 10 minutes{"\n"}
            • Severe injury → Avoid movement
          </Text>
        </GlassCard>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    paddingBottom: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },

  safe: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  },

  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  sosBox: {
    alignItems: 'center',
    paddingVertical: 20,
  },

  sosText: {
    color: '#fff',
    marginBottom: 10,
  },

  sosButton: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 14,
  },

  sosLabel: {
    color: '#fff',
    fontWeight: '700',
  },

  content: {
    padding: 16,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 10,
  },

  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#fff',
    marginBottom: 10,
    elevation: 2,
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
  },

  notifyBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    padding: 14,
    borderRadius: 12,
    marginVertical: 10,
  },

  notifyText: {
    color: '#fff',
    fontWeight: '600',
  },
});