import { TableCell } from '@/components/ui/table';
import { useGetfoldQuery } from '@/store/rtodo';
import React from 'react'

const Foldcell = ({e}) => {
  const { data: folder, isLoading } =useGetfoldQuery(e.folder_id)

  return (
      <TableCell>
        {isLoading ? "Loading..." : folder?.name}
      </TableCell>
  );
}

export default Foldcell