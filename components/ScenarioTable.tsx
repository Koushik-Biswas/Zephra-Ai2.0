/** Sample comparison table. The last column is the one Zephra recommends. */
export function ScenarioTable({ cols, rows }: { cols: readonly string[]; rows: readonly (readonly string[])[] }) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          {cols.map((c, i) => (
            <th key={c} scope="col" className={i === cols.length - 1 ? 'is-pick' : undefined}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]}>
            <th scope="row">{r[0]}</th>
            {r.slice(1).map((v, i) => (
              <td key={i} className={i === r.length - 2 ? 'is-pick' : undefined}>
                {v}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
