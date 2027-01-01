import { Pencil, Trash2 } from "lucide-react";

const actionButton = "focus-ring inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-colors";

export function DataTable({ rows, columns, onEdit, onDelete }) {
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/30">
      <div className="border-b border-white/10 px-4 py-3 text-xs text-slate-400 md:hidden">
        Swipe horizontally to see all columns.
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] table-fixed border-collapse bg-slate-950/45 text-left text-sm">
          <colgroup>
            {columns.map((column) => <col key={column.key} />)}
            <col className="w-32" />
          </colgroup>
          <thead className="bg-white/7 text-slate-300">
            <tr>
              {columns.map((column) => <th scope="col" key={column.key} className="px-4 py-3 font-medium">{column.label}</th>)}
              <th scope="col" className="px-4 py-3 text-center font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const rowName = row.title || row.name || row.role || row.subject || row.id;
              return (
                <tr key={row.id} className="border-t border-white/10 transition-colors hover:bg-white/[0.035] focus-within:bg-white/[0.035]">
                  {columns.map(({ key }) => {
                    const value = Array.isArray(row[key]) ? row[key].join(", ") : String(row[key] ?? "");
                    return <td key={key} className="truncate px-4 py-3 text-slate-300" title={value}>{value}</td>;
                  })}
                  <td className="px-4 py-2">
                    <div className="flex items-center justify-center gap-2">
                      <button type="button" title="Edit" aria-label={`Edit ${rowName}`} onClick={() => onEdit(row)}
                        className={`${actionButton} border-blue-300/25 bg-blue-400/10 text-blue-200 hover:border-blue-300 hover:bg-blue-400/20`}>
                        <Pencil size={18} aria-hidden="true" />
                      </button>
                      <button type="button" title="Delete" aria-label={`Delete ${rowName}`} onClick={() => onDelete(row)}
                        className={`${actionButton} border-rose-300/25 bg-rose-400/10 text-rose-200 hover:border-rose-300 hover:bg-rose-400/20`}>
                        <Trash2 size={18} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
