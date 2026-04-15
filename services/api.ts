export type DeliveryStatus = 'Pending' | 'PickedUp' | 'InTransit' | 'Delivered' | 'Cancelled';

export type DeliveryItem = {
  partId: string;
  partName: string;
  quantity: number;
};

export type StatusHistory = {
  status: DeliveryStatus;
  timestamp: string;
  changedBy: string;
  note?: string;
};

export type Delivery = {
  id: string;
  originSiteId: string;
  originSiteName: string;
  destinationSiteId: string;
  destinationSiteName: string;
  assignedDriverId: string;
  assignedDriverName: string;
  status: DeliveryStatus;
  createdAt: string;
  itemCount: number;
};

export type DeliveryDetail = Delivery & {
  items: DeliveryItem[];
  notes: string;
  pickedUpAt?: string;
  inTransitAt?: string;
  deliveredAt?: string;
  statusHistory: StatusHistory[];
};

export type HistoryItem = {
  id: string;
  originSiteName: string;
  destinationSiteName: string;
  assignedDriverName: string;
  status: DeliveryStatus;
  deliveredAt: string;
  itemCount: number;
};

export type DeliveryItemCreate = {
  partName: string;
  quantity: number;
};

export type DeliveryCreateRequest = {
  originSiteId: string;
  destinationSiteId: string;
  assignedDriverId: string;
  items: DeliveryItemCreate[];
  notes?: string;
};

export type Site = {
  id: string;
  name: string;
};

export type Driver = {
  id: string;
  name: string;
};

const sites: Site[] = [
  { id: 'site-1', name: 'Head Office' },
  { id: 'site-5', name: 'Depot 5' },
  { id: 'site-6', name: 'Site C' },
];

const drivers: Driver[] = [
  { id: 'u3', name: 'James Mwangi' },
  { id: 'u4', name: 'Amina' },
];

const deliveryStore: DeliveryDetail[] = [
  {
    id: 'del-1001',
    originSiteId: 'site-1',
    originSiteName: 'Head Office',
    destinationSiteId: 'site-5',
    destinationSiteName: 'Depot 5',
    assignedDriverId: 'u3',
    assignedDriverName: 'James Mwangi',
    status: 'PickedUp',
    createdAt: '2026-04-12T10:20:00Z',
    pickedUpAt: '2026-04-12T11:00:00Z',
    inTransitAt: '2026-04-12T11:20:00Z',
    items: [
      { partId: 'p1', partName: 'Hydraulic Pump', quantity: 2 },
      { partId: 'p2', partName: 'Filter Kit', quantity: 4 },
    ],
    notes: 'Urgent repair parts',
    statusHistory: [
      { status: 'Pending', timestamp: '2026-04-12T10:20:00Z', changedBy: 'u1' },
      { status: 'PickedUp', timestamp: '2026-04-12T11:00:00Z', changedBy: 'u3' },
    ],
    deliveredAt: undefined,
    itemCount: 6,
  },
];

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

const toSummary = (delivery: DeliveryDetail): Delivery => ({
  id: delivery.id,
  originSiteId: delivery.originSiteId,
  originSiteName: delivery.originSiteName,
  destinationSiteId: delivery.destinationSiteId,
  destinationSiteName: delivery.destinationSiteName,
  assignedDriverId: delivery.assignedDriverId,
  assignedDriverName: delivery.assignedDriverName,
  status: delivery.status,
  createdAt: delivery.createdAt,
  itemCount: delivery.items.reduce((sum, item) => sum + item.quantity, 0),
});

export const fetchSites = async (): Promise<Site[]> => {
  await delay();
  return sites;
};

export const fetchDrivers = async (): Promise<Driver[]> => {
  await delay();
  return drivers;
};

export const fetchDeliveries = async (): Promise<Delivery[]> => {
  await delay();
  return deliveryStore.map(toSummary);
};

export const fetchHistory = async (): Promise<HistoryItem[]> => {
  await delay();
  return deliveryStore
    .filter((delivery) => delivery.status === 'Delivered')
    .map((delivery) => ({
      id: delivery.id,
      originSiteName: delivery.originSiteName,
      destinationSiteName: delivery.destinationSiteName,
      assignedDriverName: delivery.assignedDriverName,
      status: delivery.status,
      deliveredAt: delivery.deliveredAt ?? delivery.createdAt,
      itemCount: delivery.items.reduce((sum, item) => sum + item.quantity, 0),
    }));
};

export const fetchDeliveryDetail = async (deliveryId: string): Promise<DeliveryDetail | null> => {
  await delay();
  return deliveryStore.find((delivery) => delivery.id === deliveryId) ?? null;
};

const getNextId = () => `del-${Math.floor(1000 + Math.random() * 9000)}`;
const getPartId = () => `part-${Math.floor(100 + Math.random() * 900)}`;

export const createDelivery = async (payload: DeliveryCreateRequest): Promise<Delivery> => {
  await delay();
  const delivery: DeliveryDetail = {
    id: getNextId(),
    originSiteId: payload.originSiteId,
    originSiteName: sites.find((site) => site.id === payload.originSiteId)?.name ?? 'Unknown',
    destinationSiteId: payload.destinationSiteId,
    destinationSiteName: sites.find((site) => site.id === payload.destinationSiteId)?.name ?? 'Unknown',
    assignedDriverId: payload.assignedDriverId,
    assignedDriverName: drivers.find((driver) => driver.id === payload.assignedDriverId)?.name ?? 'Unassigned',
    status: 'Pending',
    createdAt: new Date().toISOString(),
    items: payload.items.map((item) => ({ partId: getPartId(), partName: item.partName, quantity: item.quantity })),
    notes: payload.notes ?? '',
    statusHistory: [{ status: 'Pending', timestamp: new Date().toISOString(), changedBy: payload.assignedDriverId }],
    itemCount: payload.items.reduce((sum, item) => sum + item.quantity, 0),
  } as DeliveryDetail;

  deliveryStore.unshift(delivery);
  return toSummary(delivery);
};

export const updateDeliveryStatus = async (
  deliveryId: string,
  status: DeliveryStatus,
  note?: string,
  changedBy = 'u3',
): Promise<DeliveryDetail | null> => {
  await delay();
  const delivery = deliveryStore.find((item) => item.id === deliveryId);
  if (!delivery) {
    return null;
  }

  delivery.status = status;
  const timestamp = new Date().toISOString();

  if (status === 'PickedUp') {
    delivery.pickedUpAt = timestamp;
  }
  if (status === 'InTransit') {
    delivery.inTransitAt = timestamp;
  }
  if (status === 'Delivered') {
    delivery.deliveredAt = timestamp;
  }
  delivery.statusHistory.push({ status, timestamp, changedBy, note });

  return delivery;
};
