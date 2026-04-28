import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Payout = {
  id: number;
  amount_paise: number;
  status: string;
  created_at: string;
};

type Props = {
  data: Payout[];
};

const getStatusStyle = (status: string) => {
  switch (status) {
    case "completed":
      return "bg-green-100 text-green-700";
    case "failed":
      return "bg-red-100 text-red-700";
    case "processing":
      return "bg-blue-100 text-blue-700";
    case "pending":
      return "bg-yellow-100 text-yellow-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const PayoutTable = ({ data }: Props) => {
  return (
    <div className="bg-white/80 backdrop-blur rounded-2xl shadow-xl p-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Payout History
      </h2>

      {data.length === 0 ? (
        <p className="text-sm text-gray-500">No payouts yet</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {data.map((p) => (
              <TableRow key={p.id} className="hover:bg-gray-50 transition">
                <TableCell>#{p.id}</TableCell>

                <TableCell className="font-semibold">
                  ₹{(p.amount_paise / 100).toFixed(2)}
                </TableCell>

                <TableCell>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${getStatusStyle(
                      p.status,
                    )}`}
                  >
                    {p.status}
                  </span>
                </TableCell>

                <TableCell>{new Date(p.created_at).toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
};

export default PayoutTable;
