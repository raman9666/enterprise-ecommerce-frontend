type Column<T> = {
  header: string;
  accessor: keyof T;
};

type AdminTableProps<T> = {
  columns: Column<T>[];
  data: T[];
};

const AdminTable = <T extends object>({
  columns,
  data,
}: AdminTableProps<T>) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border dark:border-slate-700 overflow-x-auto">
      <table className="w-full min-w-[800px] text-left">
        <thead className="bg-slate-100 dark:bg-slate-800">
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.accessor)}
                className="p-4 text-slate-900 dark:text-slate-100"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, index) => (
            <tr
              key={index}
              className="border-t dark:border-slate-700"
            >
              {columns.map((column) => (
                <td
                  key={String(column.accessor)}
                  className="p-4 text-slate-900 dark:text-slate-100"
                >
                  {String(row[column.accessor])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminTable;