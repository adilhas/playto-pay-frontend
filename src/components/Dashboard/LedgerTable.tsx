import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type LedgerEntry = {
  id: number;
  amount_paise: number;
  type: "credit" | "debit";
  reference_type: string;
  created_at: string;
};

type Props = {
  data: LedgerEntry[];
};

const LedgerTable = ({ data }: Props) => {
  return (
    <div className="bg-white/80 backdrop-blur rounded-2xl shadow-xl p-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Recent Transactions
      </h2>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Reference</TableHead>
            <TableHead>Date</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.length > 0 ? (
            data.map((entry) => (
              <TableRow key={entry.id}>
                <TableCell>{entry.id}</TableCell>

                <TableCell>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      entry.type === "credit"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {entry.type}
                  </span>
                </TableCell>

                <TableCell
                  className={
                    entry.type === "credit"
                      ? "text-green-600 font-semibold"
                      : "text-red-600 font-semibold"
                  }
                >
                  {entry.type === "credit" ? "+" : "-"}₹
                  {(entry.amount_paise / 100).toFixed(2)}
                </TableCell>

                <TableCell>{entry.reference_type}</TableCell>

                <TableCell>
                  {new Date(entry.created_at).toLocaleString()}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-gray-500">
                No transactions found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default LedgerTable;
