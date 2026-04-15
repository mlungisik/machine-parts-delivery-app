import React from 'react';
import { StyleSheet, Text } from 'react-native';

type Status = 'Pending' | 'PickedUp' | 'InTransit' | 'Delivered' | 'Cancelled';

interface Props {
  status: Status;
}

const StatusBadge: React.FC<Props> = ({ status }) => {
  const colorStyles = {
    Pending: styles.pending,
    PickedUp: styles.pickedUp,
    InTransit: styles.inTransit,
    Delivered: styles.delivered,
    Cancelled: styles.cancelled,
  }[status];

  return <Text style={[styles.badge, colorStyles]}>{status}</Text>;
};

const styles = StyleSheet.create({
  badge: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
  },
  pending: {
    backgroundColor: '#4b5563',
  },
  pickedUp: {
    backgroundColor: '#f59e0b',
  },
  inTransit: {
    backgroundColor: '#2563eb',
  },
  delivered: {
    backgroundColor: '#16a34a',
  },
  cancelled: {
    backgroundColor: '#dc2626',
  },
});

export default StatusBadge;
