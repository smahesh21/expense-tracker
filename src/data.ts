import type { Category, Expense } from './types/expense';

export const defaultCategories: Category[] = [
  { id: 'materials', name: 'Materials', color: '#1f7a8c', budget: 650000 },
  { id: 'labor', name: 'Labor', color: '#e76f51', budget: 420000 },
  { id: 'machinery', name: 'Machinery', color: '#5c6bc0', budget: 140000 },
  { id: 'permits', name: 'Permits', color: '#8a5a44', budget: 60000 },
  { id: 'transport', name: 'Transport', color: '#2a9d8f', budget: 90000 },
  { id: 'utilities', name: 'Utilities', color: '#f2c94c', budget: 75000 },
  { id: 'finishing', name: 'Finishing', color: '#6d597a', budget: 300000 }
];

export const sampleExpenses: Expense[] = [
  {
    id: 'exp-1',
    date: '2026-01-05',
    itemName: 'Foundation cement bags',
    categoryId: 'materials',
    cost: 84500,
    notes: 'OPC cement for footing and plinth beam',
    createdAt: '2026-01-05T08:30:00.000Z',
    updatedAt: '2026-01-05T08:30:00.000Z'
  },
  {
    id: 'exp-2',
    date: '2026-01-11',
    itemName: 'Mason team weekly wages',
    categoryId: 'labor',
    cost: 62000,
    notes: '8 masons and 5 helpers',
    createdAt: '2026-01-11T08:30:00.000Z',
    updatedAt: '2026-01-11T08:30:00.000Z'
  },
  {
    id: 'exp-3',
    date: '2026-02-02',
    itemName: 'Steel rods 12mm and 16mm',
    categoryId: 'materials',
    cost: 138900,
    notes: 'Second slab reinforcement',
    createdAt: '2026-02-02T08:30:00.000Z',
    updatedAt: '2026-02-02T08:30:00.000Z'
  },
  {
    id: 'exp-4',
    date: '2026-02-19',
    itemName: 'JCB rental',
    categoryId: 'machinery',
    cost: 21500,
    notes: 'Site leveling and trench clearing',
    createdAt: '2026-02-19T08:30:00.000Z',
    updatedAt: '2026-02-19T08:30:00.000Z'
  },
  {
    id: 'exp-5',
    date: '2026-03-07',
    itemName: 'Building permit renewal',
    categoryId: 'permits',
    cost: 18500,
    notes: 'Municipal documentation',
    createdAt: '2026-03-07T08:30:00.000Z',
    updatedAt: '2026-03-07T08:30:00.000Z'
  },
  {
    id: 'exp-6',
    date: '2026-03-20',
    itemName: 'Sand and aggregate delivery',
    categoryId: 'transport',
    cost: 33600,
    notes: 'Three truck loads',
    createdAt: '2026-03-20T08:30:00.000Z',
    updatedAt: '2026-03-20T08:30:00.000Z'
  },
  {
    id: 'exp-7',
    date: '2026-04-08',
    itemName: 'Electrical rough-in materials',
    categoryId: 'utilities',
    cost: 47600,
    notes: 'Conduits, junction boxes, wire rolls',
    createdAt: '2026-04-08T08:30:00.000Z',
    updatedAt: '2026-04-08T08:30:00.000Z'
  },
  {
    id: 'exp-8',
    date: '2026-04-26',
    itemName: 'Plastering labor payout',
    categoryId: 'labor',
    cost: 73000,
    notes: 'Interior plastering milestone',
    createdAt: '2026-04-26T08:30:00.000Z',
    updatedAt: '2026-04-26T08:30:00.000Z'
  },
  {
    id: 'exp-9',
    date: '2026-05-13',
    itemName: 'Floor tiles advance',
    categoryId: 'finishing',
    cost: 96500,
    notes: 'Living room and kitchen tiles',
    createdAt: '2026-05-13T08:30:00.000Z',
    updatedAt: '2026-05-13T08:30:00.000Z'
  },
  {
    id: 'exp-10',
    date: '2026-06-03',
    itemName: 'Paint primer and putty',
    categoryId: 'finishing',
    cost: 41200,
    notes: 'First coat supplies',
    createdAt: '2026-06-03T08:30:00.000Z',
    updatedAt: '2026-06-03T08:30:00.000Z'
  }
];
