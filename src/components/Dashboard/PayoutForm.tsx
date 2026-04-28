import { useEffect, useState } from "react";
import api from "@/services/api";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type BankAccount = {
  id: number;
  account_number: string;
  ifsc_code: string;
};

type Props = {
  availableBalance: number;
  onSuccess: () => void;
};

const PayoutForm = ({ availableBalance, onSuccess }: Props) => {
  const [amount, setAmount] = useState<string>("");
  const [accounts, setAccounts] = useState<BankAccount[]>([]);
  const [selectedAccount, setSelectedAccount] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  // 🔹 Fetch bank accounts
  useEffect(() => {
    api.get("/accounts/bank-accounts/").then((res) => {
      setAccounts(res.data);

      if (res.data.length > 0) {
        setSelectedAccount(res.data[0].id);
      }
    });
  }, []);

  const handleSubmit = async () => {
    setError("");

    const amountPaise = Number(amount) * 100;

    if (!amount || amountPaise <= 0) {
      setError("Enter valid amount");
      return;
    }

    if (amountPaise > availableBalance) {
      setError("Insufficient balance");
      return;
    }

    if (!selectedAccount) {
      setError("No bank account selected");
      return;
    }

    setLoading(true);

    try {
      const idempotencyKey = crypto.randomUUID();

      await api.post(
        "/payouts/",
        {
          amount_paise: amountPaise,
          bank_account_id: selectedAccount,
        },
        {
          headers: {
            "Idempotency-Key": idempotencyKey,
          },
        },
      );

      setAmount("");
      onSuccess(); // refresh dashboard
    } catch (err) {
      setError("Failed to create payout");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-white/80 backdrop-blur rounded-2xl shadow-xl">
      <CardContent className="p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-700">Request Payout</h2>

        {/* 🔹 Bank account dropdown */}
        <select
          className="w-full border rounded-md p-2"
          value={selectedAccount ?? ""}
          onChange={(e) => setSelectedAccount(Number(e.target.value))}
        >
          {accounts.map((acc) => (
            <option key={acc.id} value={acc.id}>
              {acc.account_number} ({acc.ifsc_code})
            </option>
          ))}
        </select>

        {/* 🔹 Amount input */}
        <Input
          type="number"
          placeholder="Enter amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        {/* 🔹 Helper */}
        <p className="text-xs text-gray-500">
          Available: ₹{(availableBalance / 100).toFixed(2)}
        </p>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <Button onClick={handleSubmit} disabled={loading || !amount}>
          {loading ? "Processing..." : "Request Payout"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default PayoutForm;
