import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Delivery } from '../services/api';
import StatusBadge from './StatusBadge';

interface Props {
  delivery: Delivery;
}

const DeliveryCard: React.FC<Props> = ({ delivery }) => (
  <View style={styles.card}>
    <View style={styles.header}>
      <Text style={styles.title}>Delivery #{delivery.id}</Text>
      <StatusBadge status={delivery.status} />
    </View>
    <Text style={styles.subtitle}>{delivery.originSiteName} → {delivery.destinationSiteName}</Text>
    <Text style={styles.meta}>{delivery.itemCount} items · Assigned: {delivery.assignedDriverName}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 14,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  subtitle: {
    color: '#5b6c85',
    marginBottom: 6,
  },
  meta: {
    color: '#6f7a8a',
    fontSize: 13,
  },
});

export default DeliveryCard;
