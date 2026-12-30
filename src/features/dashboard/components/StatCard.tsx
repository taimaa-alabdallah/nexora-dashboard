import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

interface StatCardProps {
    title: string;
    value: string;
    change: string;
    isPositive: boolean;
    icon: LucideIcon;
    iconColor: string;
    iconBackground: string;
}

function StatCard({
    title,
    value,
    change,
    isPositive,
    icon: Icon,
    iconColor,
    iconBackground,
}: StatCardProps) {
    return (
        <div className="rounded-2xl border border-border bg-white p-5 transition-shadow hover:shadow-md">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-muted">{title}</p>

                    <h3 className="mt-3 text-3xl font-bold tracking-tight text-foreground">
                        {value}
                    </h3>
                </div>

                <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBackground} ${iconColor}`}
                >
                    <Icon size={21} />
                </div>
            </div>

            <div className="mt-5 flex items-center gap-2">
                <span
                    className={`flex items-center gap-1 text-xs font-semibold ${
                        isPositive ? "text-success" : "text-danger"
                    }`}
                >
                    {isPositive ? (
                        <ArrowUpRight size={15} />
                    ) : (
                        <ArrowDownRight size={15} />
                    )}

                    {change}
                </span>

                <span className="text-xs text-muted">vs. last month</span>
            </div>
        </div>
    );
}

export default StatCard;
