
import { TableCell, TableRow } from "@/components/ui/table";
import { useGetcontQuery } from "@/store/rtodo";

const DebtRow = ({ e }) => {
  const { data: contact, isLoading } =
    useGetcontQuery(e.contact_id);

  return (
      <TableCell>
        {isLoading ? "Loading..." : contact?.name}
      </TableCell>
  );
};

export default DebtRow;
