import React from 'react';
import { Button, Tooltip } from 'antd';
import { FiEdit2, FiEye, FiTrash2 } from 'react-icons/fi';
import type { RowActionsCellProps } from '../../../../types/transactiontypes';

export const RowActionsCell: React.FC<RowActionsCellProps> = ({
  record,
  onView,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="flex items-center justify-end gap-0 sm:gap-0.5 lg:gap-1">
      <Tooltip title="View">
        <Button
          type="text"
          size="small"
          icon={<FiEye size={13} />}
          onClick={() => onView?.(record)}
          className="w-5 h-5 sm:w-7 sm:h-7 p-0 min-w-0 text-font-secondary hover:text-font"
        />
      </Tooltip>

      <Tooltip title="Edit">
        <Button
          type="text"
          size="small"
          icon={<FiEdit2 size={12} />}
          onClick={() => onEdit?.(record)}
          className="w-5 h-5 sm:w-7 sm:h-7 p-0 min-w-0 text-font-secondary hover:text-font"
        />
      </Tooltip>

      <Tooltip title="Delete">
        <Button
          type="text"
          size="small"
          danger
          icon={<FiTrash2 size={12} />}
          onClick={() => onDelete(record)}
          className="w-5 h-5 sm:w-7 sm:h-7 p-0 min-w-0"
        />
      </Tooltip>
    </div>
  );
};

export default RowActionsCell;
