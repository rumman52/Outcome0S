export type InboxChannel = "Messenger" | "WhatsApp" | "Instagram" | "Website";
export type InboxMessage = {
  id: string;
  text: string;
  author: "customer" | "human" | "ai";
  time: string;
  product?: string;
};
export type InboxConversation = {
  id: string;
  name: string;
  initials: string;
  channel: InboxChannel;
  preview: string;
  time: string;
  unread: number;
  assigned: boolean;
  resolved: boolean;
  email: string;
  phone: string;
  tags: string[];
  order: string;
  payment: string;
  interest: string;
  summary: string;
  messages: InboxMessage[];
};
export type InboxListProps = {
  conversations: InboxConversation[];
  selectedId: string;
  query: string;
  filter: string;
  onQuery: (value: string) => void;
  onFilter: (value: string) => void;
  onSelect: (id: string) => void;
};
export type InboxThreadProps = {
  conversation: InboxConversation;
  draft: string;
  aiDraft: boolean;
  onDraft: (value: string, ai: boolean) => void;
  onSend: () => void;
  onResolve: () => void;
  onList: () => void;
  onDetails: () => void;
};
export type InboxDetailsProps = {
  conversation: InboxConversation;
  note: string;
  takeover: boolean;
  onNote: (value: string) => void;
  onAssign: () => void;
  onTakeover: () => void;
  onBack: () => void;
};
export type ChannelIconProps = { channel: InboxChannel; className?: string };
