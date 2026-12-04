import { Globe, Camera } from "lucide-react";
import { ToolBrandIcon } from "@/components/shared/common/tool-brand-icon";
import type { ChannelIconProps } from "@/types/inbox.type";

export function ChannelIcon({ channel, className }: ChannelIconProps) {
  if (channel === "WhatsApp")
    return <ToolBrandIcon brand="whatsapp" className={className} />;
  if (channel === "Instagram")
    return <Camera className={className} aria-hidden="true" />;
  if (channel === "Website")
    return <Globe className={className} aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#0866FF"
        d="M12 2C6.4 2 2 6.1 2 11.5c0 2.8 1.2 5.2 3.3 6.9.2.2.3.4.3.7l.1 2.1c0 .4.4.6.8.5l2.2-1c.2-.1.5-.1.7 0 .8.2 1.7.3 2.6.3 5.6 0 10-4.1 10-9.5S17.6 2 12 2Z"
      />
      <path
        fill="white"
        d="m6 14.3 3-4.8c.5-.7 1.4-.9 2-.4l2.4 1.8c.2.2.5.2.7 0l3.2-2.4c.4-.3.9.2.7.6l-3 4.8c-.5.7-1.4.9-2 .4l-2.4-1.8a.6.6 0 0 0-.7 0l-3.2 2.4c-.4.3-.9-.2-.7-.6Z"
      />
    </svg>
  );
}
