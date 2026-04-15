import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import { fetchDeliveryDetail, updateDeliveryStatus } from '../services/api';

type Props = NativeStackScreenProps<RootStackParamList, 'StatusUpdate'>;

const StatusUpdateScreen: React.FC<Props> = ({ route, navigation }) => {
  const { deliveryId } = route.params;
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [deliveryStatus, setDeliveryStatus] = useState<'Pending' | 'PickedUp' | 'InTransit' | 'Delivered'>('Pending');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadDetail = async () => {
      const detail = await fetchDeliveryDetail(deliveryId);
      if (detail) {
        setDeliveryStatus(detail.status);
      }
      setLoading(false);
    };
    loadDetail();
  }, [deliveryId]);

  const nextStatus = () => {
    switch (deliveryStatus) {
      case 'Pending':
        return 'PickedUp';
      case 'PickedUp':
        return 'InTransit';
      case 'InTransit':
        return 'Delivered';
      default:
        return null;
    }
  };

  const statusLabel = () => {
    const next = nextStatus();
    if (!next) {
      return 'No further status available';
    }
    return `Move to ${next}`;
  };

  const handleSubmit = async () => {
    const next = nextStatus();
    if (!next) {
      return;
    }
    setSaving(true);
    await updateDeliveryStatus(deliveryId, next, notes);
    setSaving(false);
    navigation.goBack();
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#2563eb" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Update Status</Text>
        <Text style={styles.subtitle}>Delivery #{deliveryId}</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Current status</Text>
          <Text style={styles.badge}>{deliveryStatus}</Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Action</Text>
          <Text>{statusLabel()}</Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Notes</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={notes}
            onChangeText={setNotes}
            multiline
            placeholder="Add delivery notes or proof details"
          />
        </View>

        <Button title={saving ? 'Saving...' : 'Save Status'} onPress={handleSubmit} disabled={saving || !nextStatus()} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fb',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    marginBottom: 20,
    color: '#5b6c85',
  },
  field: {
    marginBottom: 18,
  },
  label: {
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d9e6',
    borderRadius: 10,
    padding: 12,
    backgroundColor: '#fff',
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  badge: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#e7f7e9',
    color: '#196a35',
    fontWeight: '700',
  },
});

export default StatusUpdateScreen;
