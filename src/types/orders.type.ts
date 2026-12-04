import type { LedgerOutcome } from "@/types/outcomes.type";

export type Order = {
  outcome: LedgerOutcome;
  customer: string;
  product: string;
  quantity: number;
  channel: string;
  courier: string;
  fulfillment: string;
  payment: string;
  date: string;
  address: string;
  tracking: string;
};
export type OrdersTableProps = {
  orders: readonly Order[];
  compact: boolean;
  onSelect: (order: Order) => void;
};
export type OrderDetailProps = {
  order: Order | null;
  onClose: () => void;
};

export type OrdersFiltersProps = {
  query: string;
  setQuery: (value: string) => void;
  channel: string;
  setChannel: (value: string) => void;
  courier: string;
  setCourier: (value: string) => void;
  payment: string;
  setPayment: (value: string) => void;
  start: string;
  setStart: (value: string) => void;
  end: string;
  setEnd: (value: string) => void;
  sort: string;
  setSort: (value: string) => void;
  compact: boolean;
  setCompact: (value: boolean) => void;
  resetPage: () => void;
};
