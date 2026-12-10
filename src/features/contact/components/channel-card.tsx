import { ArrowUpRight, Mail, MapPin, MessageSquare, Phone, type LucideIcon } from "lucide-react";
import type { ChannelIcon, ContactChannel } from "../data";

const ICONS: Record<ChannelIcon, LucideIcon> = {
  mail: Mail,
  whatsapp: MessageSquare,
  phone: Phone,
  location: MapPin,
};

/** One direct contact channel (email, WhatsApp, phone, location) with its action. */
export function ChannelCard({ channel }: { channel: ContactChannel }) {
  const Icon = ICONS[channel.icon];
  const external = channel.href?.startsWith("http") ?? false;

  return (
    <article className="v2-card flex h-full flex-col gap-5 p-5 sm:p-6 xl:flex-row xl:items-center xl:justify-between">
      <div className="flex min-w-0 items-start gap-4">
        <span className="v2-icon-chip">
          <Icon size={18} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h3 className="text-[13px] font-normal tracking-normal text-[var(--hv2-ink-soft)] min-[2200px]:text-[15px]">
            {channel.label}
          </h3>
          <p className="mt-0.5 break-words text-[18px] font-medium tracking-[-0.02em] text-[var(--hv2-ink)] min-[2200px]:text-[22px]">
            {channel.value}
          </p>
          <p className="v2-small mt-1">{channel.subtext}</p>
        </div>
      </div>
      {channel.href && channel.actionLabel && (
        <a
          href={channel.href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="v2-btn-dark mt-auto self-start xl:mt-0 xl:self-center"
        >
          {channel.actionLabel}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
    </article>
  );
}
