interface BadgeProps {
  text: string;
  variant?: "success" | "warning" | "danger" | "neutral";
}

const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
  success: "bg-emerald-100 text-emerald-700",
  warning: "bg-amber-100 text-amber-700",
  danger: "bg-red-100 text-red-700",
  neutral: "bg-slate-100 text-slate-600",
};

export default function Badge({ text, variant = "neutral" }: BadgeProps): JSX.Element {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${variants[variant]}`}>{text}</span>;
}
