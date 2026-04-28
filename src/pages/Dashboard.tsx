import { useEffect, useState } from "react";
import api from "@/services/api";
import BalanceCard from "@/components/Dashboard/BalanceCard";
import LedgerTable from "@/components/Dashboard/LedgerTable";
import PayoutForm from "@/components/Dashboard/PayoutForm";
import PayoutTable from "@/components/Dashboard/PayoutTable";
import Header from "@/components/shared/Header";

type BalanceResponse = {
  balance_paise: number;
};

type LedgerEntry = {
  id: number;
  amount_paise: number;
  type: "credit" | "debit";
  reference_type: string;
  created_at: string;
};

type Payout = {
  id: number;
  amount_paise: number;
  status: string;
  created_at: string;
};

const Dashboard = () => {
  const [balance, setBalance] = useState<number>(0);
  const [ledger, setLedger] = useState<LedgerEntry[]>([]);
  const [payouts, setPayouts] = useState<Payout[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchData = async () => {
    try {
      const [balanceRes, ledgerRes, payoutsRes] = await Promise.all([
        api.get<BalanceResponse>("/ledger/balance/"),
        api.get<LedgerEntry[]>("/ledger/list/"),
        api.get<Payout[]>("/payouts/list/"),
      ]);

      setBalance(balanceRes.data.balance_paise);
      setLedger(ledgerRes.data);
      setPayouts(payoutsRes.data);
    } catch (err) {
      console.error("Error fetching dashboard data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      api.get<Payout[]>("/payouts/list/").then((res) => {
        setPayouts(res.data);
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const heldBalance = payouts
    .filter((p) => p.status === "pending" || p.status === "processing")
    .reduce((sum, p) => sum + p.amount_paise, 0);

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-6">
        <div className="max-w-6xl mx-auto space-y-8 flex items-center justify-center h-[60vh]">
          <h1 className="text-4xl text-center">Loading ...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <Header />
        <div>
          <h2 className="text-xl font-semibold text-gray-700 tracking-tight">
            Balances
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <BalanceCard title="Available Balance" amount={balance} />
            <BalanceCard title="Held Balance" amount={heldBalance} />
          </div>
        </div>
        <LedgerTable data={ledger} />
        <PayoutForm availableBalance={balance} onSuccess={fetchData} />
        <PayoutTable data={payouts} />
      </div>
    </div>
  );
};

export default Dashboard;
