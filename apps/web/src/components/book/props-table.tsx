import { cn } from "@arshad/ui/lib/cn";

type PropDefinition = {
  name: string;
  type: string;
  default?: string;
};

type PropsTableProps = {
  part?: string;
  rows: PropDefinition[];
};

export function PropsTable({ part, rows }: PropsTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border-hairline border-current/10">
      <table className={cn("w-full text-left text-sm tabular-nums", part && "sm:table-fixed")}>
        {part && (
          <caption className="border-b-hairline border-current/10 px-4 py-2.5 text-left font-mono">
            {part}
          </caption>
        )}
        <thead>
          <tr className="border-b-hairline border-current/10 text-neutral-600 dark:text-neutral-400">
            <th className="px-4 py-2.5 font-medium">Prop</th>
            <th className="px-4 py-2.5 font-medium">Type</th>
            <th className="px-4 py-2.5 font-medium">Default</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-current/10 not-last:border-b-hairline">
              <td className="px-4 py-2.5 font-mono">{row.name}</td>
              <td className="px-4 py-2.5 font-mono text-neutral-600 dark:text-neutral-400">
                {row.type}
              </td>
              <td className="px-4 py-2.5 font-mono text-neutral-600 dark:text-neutral-400">
                {row.default ?? "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
