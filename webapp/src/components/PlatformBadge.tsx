import { Platform } from "@/types";

const platformStyles: Record<Platform, { bg: string; text: string }> = {
  Instagram: { bg: "bg-gradient-to-r from-purple-500 to-pink-500", text: "text-white" },
  Facebook: { bg: "bg-blue-600", text: "text-white" },
  Pinterest: { bg: "bg-red-500", text: "text-white" },
};

const platformLabels: Record<Platform, string> = {
  Instagram: "IG",
  Facebook: "FB",
  Pinterest: "Pin",
};

export const PlatformBadge = ({ platform }: { platform: Platform }) => {
  const style = platformStyles[platform];
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${style.bg} ${style.text}`}
    >
      {platformLabels[platform]}
    </span>
  );
};
