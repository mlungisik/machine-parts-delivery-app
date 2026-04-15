import React, { useEffect, useState } from 'react';
import { Button, FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import { Delivery, fetchDeliveries } from '../services/api';
import DeliveryCard from '../components/DeliveryCard';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const DeliveryListScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadDeliveries = async () => {
    setRefreshing(true);
    const data = await fetchDeliveries();
    setDeliveries(data);
    setRefreshing(false);
  };

  useEffect(() => {
    loadDeliveries();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Assigned Deliveries</Text>
        <Button title="New Delivery" onPress={() => navigation.navigate('CreateDelivery')} />
      </View>
      <FlatList
        data={deliveries}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        refreshing={refreshing}
        onRefresh={loadDeliveries}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('DeliveryDetail', { deliveryId: item.id })}>
            <DeliveryCard delivery={item} />
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No assigned deliveries yet.</Text>}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fb',
  },
  header: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  emptyText: {
    marginTop: 40,
    textAlign: 'center',
    color: '#6b7280',
  },
});

export default DeliveryListScreen;
