import type { ToolBrandId } from "@/types/brand-icon.type";

export type Integration = {
  id: string;
  name: string;
  category: string;
  description: string;
  data: string;
  brand?: ToolBrandId;
  channel?: "Messenger" | "WhatsApp" | "Instagram";
  status: "connected" | "available" | "planned";
};
export type IntegrationCardProps = {
  integration: Integration;
  onSelect: (integration: Integration) => void;
};
export type ConnectionDialogProps = {
  integration: Integration | null;
  onClose: () => void;
  onStatusChange: (id: string, status: Integration["status"]) => void;
};
export type ImportDialogProps = { open: boolean; onClose: () => void };
