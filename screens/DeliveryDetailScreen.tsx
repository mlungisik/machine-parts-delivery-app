import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import { DeliveryDetail, fetchDeliveryDetail, updateDeliveryStatus } from '../services/api';
import StatusBadge from '../components/StatusBadge';

type Props = NativeStackScreenProps<RootStackParamList, 'DeliveryDetail'>;

const statusAction = (status: DeliveryDetail['status']) => {
  switch (status) {
    case 'Pending':
      return { next: 'PickedUp' as const, label: 'Confirm pickup' };
    case 'PickedUp':
      return { next: 'InTransit' as const, label: 'Mark in transit' };
    case 'InTransit':
      return { next: 'Delivered' as const, label: 'Confirm delivered' };
    default:
      return null;
  }
};

const DeliveryDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { deliveryId } = route.params;
  const [detail, setDetail] = useState<DeliveryDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadDetail = async () => {
    setLoading(true);
    const data = await fetchDeliveryDetail(deliveryId);
    setDetail(data);
    setLoading(false);
  };

  useEffect(() => {
    loadDetail();
  }, [deliveryId]);

  const handleStatusUpdate = async () => {
    if (!detail) {
      return;
    }
    const action = statusAction(detail.status);
    if (!action) {
      return;
    }
    setSaving(true);
    await updateDeliveryStatus(detail.id, action.next, `Status updated to ${action.next}`);
    await loadDetail();
    setSaving(false);
  };

  if (loading || !detail) {
    return (
      <SafeAreaView style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#2563eb" />
      </SafeAreaView>
    );
  }

  const action = statusAction(detail.status);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Delivery #{detail.id}</Text>
        <StatusBadge status={detail.status} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Route</Text>
          <Text>Origin: {detail.originSiteName}</Text>
          <Text>Destination: {detail.destinationSiteName}</Text>
          <Text>Driver: {detail.assignedDriverName}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Timeline</Text>
          <Text>Created: {new Date(detail.createdAt).toLocaleString()}</Text>
          {detail.pickedUpAt ? <Text>Picked up: {new Date(detail.pickedUpAt).toLocaleString()}</Text> : null}
          {detail.inTransitAt ? <Text>In transit: {new Date(detail.inTransitAt).toLocaleString()}</Text> : null}
          {detail.deliveredAt ? <Text>Delivered: {new Date(detail.deliveredAt).toLocaleString()}</Text> : null}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Items</Text>
          {detail.items.map((item) => (
            <Text key={item.partId}>{item.partName} · Qty {item.quantity}</Text>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Status history</Text>
          {detail.statusHistory.map((event, index) => (
            <View style={styles.historyRow} key={`${event.status}-${index}`}>
              <Text style={styles.historyEvent}>{event.status}</Text>
              <Text style={styles.historyTimestamp}>{new Date(event.timestamp).toLocaleString()}</Text>
              {event.note ? <Text style={styles.historyNote}>{event.note}</Text> : null}
            </View>
          ))}
        </View>

        {action ? (
          <View style={styles.actions}>
            <Button title={saving ? 'Saving...' : action.label} onPress={handleStatusUpdate} disabled={saving} />
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f7fb',
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f7fb',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
  },
  section: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  historyRow: {
    marginBottom: 10,
  },
  historyEvent: {
    fontWeight: '600',
  },
  historyTimestamp: {
    color: '#6b7280',
  },
  historyNote: {
    color: '#374151',
  },
  actions: {
    marginTop: 12,
  },
});

export default DeliveryDetailScreen;
