import React, { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  FlatList,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import {
  createDelivery,
  DeliveryItemCreate,
  Driver,
  fetchDrivers,
  fetchSites,
  Site,
} from '../services/api';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateDelivery'>;

const CreateDeliveryScreen: React.FC<Props> = ({ navigation }) => {
  const [sites, setSites] = useState<Site[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [originSiteId, setOriginSiteId] = useState('');
  const [destinationSiteId, setDestinationSiteId] = useState('');
  const [assignedDriverId, setAssignedDriverId] = useState('');
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<DeliveryItemCreate[]>([]);
  const [partName, setPartName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadLookups = async () => {
      setSites(await fetchSites());
      setDrivers(await fetchDrivers());
    };
    loadLookups();
  }, []);

  const addItem = () => {
    const qty = Number(quantity);
    if (!partName.trim() || qty <= 0) {
      Alert.alert('Validation', 'Enter a valid part name and quantity.');
      return;
    }
    setItems((current) => [...current, { partName: partName.trim(), quantity: qty }]);
    setPartName('');
    setQuantity('1');
  };

  const removeItem = (index: number) => {
    setItems((current) => current.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    if (!originSiteId || !destinationSiteId || !assignedDriverId) {
      Alert.alert('Validation', 'Choose origin, destination, and driver.');
      return;
    }
    if (originSiteId === destinationSiteId) {
      Alert.alert('Validation', 'Origin and destination must differ.');
      return;
    }
    if (items.length === 0) {
      Alert.alert('Validation', 'Add at least one delivery item.');
      return;
    }

    setSaving(true);
    await createDelivery({
      originSiteId,
      destinationSiteId,
      assignedDriverId,
      items,
      notes,
    });
    setSaving(false);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>New Delivery</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Origin site</Text>
          <View style={styles.selectionRow}>
            {sites.map((site) => (
              <TouchableOpacity
                key={site.id}
                style={[styles.selectionChip, originSiteId === site.id && styles.selectionChipActive]}
                onPress={() => setOriginSiteId(site.id)}>
                <Text style={originSiteId === site.id ? styles.selectionTextActive : styles.selectionText}>{site.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Destination site</Text>
          <View style={styles.selectionRow}>
            {sites.map((site) => (
              <TouchableOpacity
                key={site.id}
                style={[styles.selectionChip, destinationSiteId === site.id && styles.selectionChipActive]}
                onPress={() => setDestinationSiteId(site.id)}>
                <Text style={destinationSiteId === site.id ? styles.selectionTextActive : styles.selectionText}>{site.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Driver</Text>
          <View style={styles.selectionRow}>
            {drivers.map((driver) => (
              <TouchableOpacity
                key={driver.id}
                style={[styles.selectionChip, assignedDriverId === driver.id && styles.selectionChipActive]}
                onPress={() => setAssignedDriverId(driver.id)}>
                <Text style={assignedDriverId === driver.id ? styles.selectionTextActive : styles.selectionText}>{driver.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Items</Text>
          <View style={styles.addItemRow}>
            <TextInput
              style={[styles.input, styles.itemInput]}
              placeholder="Part name"
              value={partName}
              onChangeText={setPartName}
            />
            <TextInput
              style={[styles.input, styles.quantityInput]}
              placeholder="Qty"
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="number-pad"
            />
          </View>
          <Button title="Add item" onPress={addItem} />
          <FlatList
            data={items}
            keyExtractor={(_, index) => String(index)}
            style={styles.itemList}
            renderItem={({ item, index }) => (
              <View style={styles.itemRow}>
                <View>
                  <Text style={styles.itemText}>{item.partName}</Text>
                  <Text style={styles.itemSubText}>Qty {item.quantity}</Text>
                </View>
                <TouchableOpacity onPress={() => removeItem(index)}>
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>
            )}
            ListEmptyComponent={<Text style={styles.emptyText}>No items added yet.</Text>}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Notes</Text>
          <TextInput style={[styles.input, styles.textArea]} value={notes} onChangeText={setNotes} multiline />
        </View>

        <Button title={saving ? 'Saving...' : 'Save Delivery'} onPress={handleSave} disabled={saving} />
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
    marginBottom: 20,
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
  selectionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  selectionChip: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#d1d9e6',
    marginRight: 8,
    marginBottom: 8,
  },
  selectionChipActive: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  selectionText: {
    color: '#111827',
  },
  selectionTextActive: {
    color: '#ffffff',
  },
  section: {
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
  },
  addItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  itemInput: {
    flex: 1,
  },
  quantityInput: {
    width: 80,
  },
  itemList: {
    marginTop: 10,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 8,
  },
  itemText: {
    fontWeight: '600',
  },
  itemSubText: {
    color: '#6b7280',
  },
  removeText: {
    color: '#dc2626',
    fontWeight: '700',
  },
  emptyText: {
    marginTop: 12,
    color: '#6b7280',
  },
});

export default CreateDeliveryScreen;
