import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { X, RotateCw, Check, Activity, AlertCircle } from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import {
  Spacing,
  BorderRadius,
  FontSizes,
  SYMPTOM_TYPES,
} from '@/constants/theme';
import { GlassCard } from '@/components';

/* ---------------- BODY DATA ---------------- */

type BodyView = 'front' | 'back';

const BODY_PARTS = {
  front: [
    { name: 'Head', left: 50, top: 10 },
    { name: 'Chest', left: 50, top: 25 },
    { name: 'Stomach', left: 50, top: 40 },
    { name: 'Left Arm', left: 20, top: 30 },
    { name: 'Right Arm', left: 80, top: 30 },
    { name: 'Left Leg', left: 35, top: 65 },
    { name: 'Right Leg', left: 65, top: 65 },
  ],
  back: [
    { name: 'Head', left: 50, top: 10 },
    { name: 'Upper Back', left: 50, top: 25 },
    { name: 'Lower Back', left: 50, top: 40 },
    { name: 'Left Arm', left: 20, top: 30 },
    { name: 'Right Arm', left: 80, top: 30 },
    { name: 'Left Leg', left: 35, top: 65 },
    { name: 'Right Leg', left: 65, top: 65 },
  ],
};

/* ---------------- SCREEN ---------------- */

export default function BodyMapScreen() {
  const { colors } = useApp();
  const router = useRouter();

  const [view, setView] = useState<BodyView>('front');
  const [selectedPart, setSelectedPart] = useState<string | null>(null);
  const [severity, setSeverity] = useState(5);
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [entries, setEntries] = useState<any[]>([]);

  const getRiskLabel = () => {
    if (severity <= 3) return 'Low Risk';
    if (severity <= 6) return 'Monitor';
    if (severity <= 8) return 'High Risk';
    return 'Critical';
  };

  const getRiskColor = () => {
    if (severity <= 3) return colors.success;
    if (severity <= 6) return colors.warning;
    return colors.error;
  };

  const toggleSymptom = (id: string) => {
    setSymptoms(prev =>
      prev.includes(id)
        ? prev.filter(s => s !== id)
        : [...prev, id]
    );
  };

  const saveEntry = () => {
    if (!selectedPart || symptoms.length === 0) return;

    setEntries(prev => [
      ...prev,
      {
        id: Date.now(),
        part: selectedPart,
        symptoms,
        severity,
      },
    ]);

    setSelectedPart(null);
    setSymptoms([]);
    setSeverity(5);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      
      {/* HEADER */}
      <SafeAreaView style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <X size={24} color={colors.text} />
        </TouchableOpacity>

        <Text style={[styles.title, { color: colors.text }]}>
          Body Map
        </Text>

        <TouchableOpacity onPress={() => setView(view === 'front' ? 'back' : 'front')}>
          <RotateCw size={22} color={colors.primary} />
        </TouchableOpacity>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.content}>

        {/* AI INSIGHT BANNER (IMPORTANT) */}
        <GlassCard style={{ margin: 16 }}>
          <Text style={{ color: colors.primary, fontWeight: '700' }}>
            AI Health Scanner Active
          </Text>
          <Text style={{ color: colors.textSecondary, marginTop: 6 }}>
            Tap a body part. CareChain will analyze symptom patterns and detect possible health risks.
          </Text>
        </GlassCard>

        {/* BODY VISUAL */}
        <View style={[styles.bodyBox, { backgroundColor: colors.surface }]}>
          {BODY_PARTS[view].map((part, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => setSelectedPart(part.name)}
              style={[
                styles.dot,
                {
                  left: `${part.left}%`,
                  top: `${part.top}%`,
                  backgroundColor:
                    selectedPart === part.name
                      ? colors.primary
                      : colors.surfaceSecondary,
                  opacity: selectedPart && selectedPart !== part.name ? 0.3 : 1,
                },
              ]}
            >
              {selectedPart === part.name && (
                <Text style={{ fontSize: 10, color: '#fff' }}>
                  {part.name}
                </Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* SELECTED PANEL */}
        {selectedPart && (
          <GlassCard style={styles.panel}>

            <View style={styles.row}>
              <Activity size={18} color={colors.primary} />
              <Text style={[styles.partTitle, { color: colors.text }]}>
                {selectedPart}
              </Text>
            </View>

            {/* SYMPTOMS */}
            <Text style={styles.label}>Symptoms</Text>

            <View style={styles.wrap}>
              {SYMPTOM_TYPES.map(s => (
                <TouchableOpacity
                  key={s.id}
                  onPress={() => toggleSymptom(s.id)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: symptoms.includes(s.id)
                        ? colors.primaryLight
                        : colors.surfaceSecondary,
                    },
                  ]}
                >
                  <Text style={{ color: colors.text }}>
                    {s.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* RISK */}
            <Text style={[styles.riskText, { color: colors.text }]}>
              Risk: {getRiskLabel()} ({severity}/10)
            </Text>

            {/* SEVERITY */}
            <View style={styles.severityRow}>
              {[1, 3, 5, 7, 10].map(v => (
                <TouchableOpacity
                  key={v}
                  onPress={() => setSeverity(v)}
                  style={[
                    styles.sevBtn,
                    {
                      backgroundColor:
                        severity === v ? getRiskColor() : colors.surfaceSecondary,
                    },
                  ]}
                >
                  <Text style={{ color: colors.text }}>{v}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* SAVE */}
            <TouchableOpacity
              onPress={saveEntry}
              disabled={symptoms.length === 0}
              style={[
                styles.saveBtn,
                {
                  backgroundColor:
                    symptoms.length > 0
                      ? colors.primary
                      : colors.surfaceSecondary,
                },
              ]}
            >
              <Check color="#fff" size={18} />
              <Text style={{ color: '#fff', fontWeight: '600' }}>
                Save Entry
              </Text>
            </TouchableOpacity>

          </GlassCard>
        )}

        {/* SAVED ENTRIES */}
        {entries.map(e => (
          <GlassCard key={e.id} style={{ margin: 10 }}>
            <Text style={{ fontWeight: '600', color: colors.text }}>
              {e.part}
            </Text>
            <Text style={{ color: colors.textSecondary }}>
              Severity: {e.severity}/10
            </Text>
          </GlassCard>
        ))}

        {/* ANALYZE BUTTON */}
        {entries.length > 0 && (
          <TouchableOpacity
            onPress={() => router.push('/symptom-analysis')}
            style={[styles.analyze, { backgroundColor: colors.primary }]}
          >
            <Activity color="#fff" size={18} />
            <Text style={{ color: '#fff', fontWeight: '600' }}>
              Analyze Symptoms
            </Text>
          </TouchableOpacity>
        )}

      </ScrollView>
    </View>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: Spacing.lg,
  },

  title: {
    fontSize: FontSizes.xl,
    fontWeight: '600',
  },

  content: {
    paddingBottom: 100,
  },

  bodyBox: {
    height: 360,
    margin: 16,
    borderRadius: 20,
    position: 'relative',
  },

  dot: {
    position: 'absolute',
    padding: 6,
    borderRadius: 20,
  },

  panel: {
    margin: 16,
    padding: 16,
  },

  row: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },

  partTitle: {
    fontSize: 18,
    fontWeight: '600',
  },

  label: {
    marginTop: 10,
    fontWeight: '600',
  },

  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 6,
  },

  chip: {
    padding: 8,
    borderRadius: 20,
  },

  riskText: {
    marginTop: 10,
  },

  severityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  sevBtn: {
    padding: 10,
    borderRadius: 10,
  },

  saveBtn: {
    marginTop: 12,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },

  analyze: {
    margin: 16,
    padding: 14,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
});