import type { ReactNode } from "react";

type DataTableProps = {
  headers?: readonly string[];
  rows: ReactNode[][];
  className?: string;
  rowHeader?: boolean;
  cellClassNames?: (string | undefined)[];
};

export function DataTable({ headers, rows, className, rowHeader = false, cellClassNames }: DataTableProps) {
  return (
    <div className="tablewrap">
      <table className={className}>
        {headers ? (
          <thead>
            <tr>
              {headers.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
        ) : null}
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) =>
                rowHeader && cellIndex === 0 ? (
                  <th key={cellIndex}>{cell}</th>
                ) : (
                  <td key={cellIndex} className={cellClassNames?.[cellIndex]} data-label={headers?.[cellIndex]}>
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
