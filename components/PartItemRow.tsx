import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
  partName: string;
  quantity: number;
}

const PartItemRow: React.FC<Props> = ({ partName, quantity }) => (
  <View style={styles.row}>
    <Text style={styles.name}>{partName}</Text>
    <Text style={styles.quantity}>Qty {quantity}</Text>
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  name: {
    fontSize: 15,
    color: '#111827',
  },
  quantity: {
    color: '#6b7280',
    fontWeight: '600',
  },
});

export default PartItemRow;
