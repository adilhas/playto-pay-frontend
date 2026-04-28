import { Card, CardContent } from "@/components/ui/card";

type Props = {
  title: string;
  amount: number;
  variant?: "available" | "held";
};

const BalanceCard = ({ title, amount, variant = "available" }: Props) => {
  const isAvailable = variant === "available";

  return (
    <Card className="relative overflow-hidden rounded-2xl shadow-xl border-0">
      {/* Gradient background */}
      <div
        className={`absolute inset-0 ${
          isAvailable
            ? "bg-linear-to-r from-indigo-500 to-blue-500"
            : "bg-linear-to-r from-amber-400 to-orange-500"
        } opacity-90`}
      />

      {/* Glass overlay */}
      <CardContent className="relative p-6 backdrop-blur text-white">
        <p className="text-sm opacity-80">{title}</p>

        <p className="text-3xl font-bold mt-2">₹{(amount / 100).toFixed(2)}</p>
      </CardContent>
    </Card>
  );
};

export default BalanceCard;
