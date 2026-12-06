import { earliestOffset, initialLog, transitionLog } from "../simulation/log";

// Place the second order at the first offset of P0, as in a two-partition lab.
const firstOrder = transitionLog(initialLog(2, 6), { type: "append", partition: 1 });
const secondOrder = transitionLog(firstOrder, { type: "append", partition: 0 });
const beforeRead = transitionLog(secondOrder, { type: "append", partition: 0 });
const afterRead = transitionLog(beforeRead, { type: "read", partition: 0 });
const rewind = { type: "seek", partition: 0, to: "earliest" } as const;
const afterSeek = transitionLog(afterRead, rewind);

let later = afterSeek;
while (earliestOffset(later.partitions[0]) === 0) {
  later = transitionLog(later, { type: "wait" });
}
const afterExpiry = transitionLog(later, rewind);
const snapshots = [
  { label: "Before reading", state: beforeRead },
  { label: "Read once", state: afterRead },
  { label: "Seek earliest", state: afterSeek },
  { label: "Wait for expiry, then seek earliest", state: afterExpiry },
];
const offsets = beforeRead.partitions[0].records.map((record) => record.offset);

export function ReplayFigure() {
  return (
    <figure className="lesson-visual replay-figure">
      <table>
        <caption>Where will the reader look for Order 002?</caption>
        <thead>
          <tr>
            <th scope="col">Action on P0</th>
            {offsets.map((offset) => <th key={offset} scope="col">Offset {offset}</th>)}
          </tr>
        </thead>
        <tbody>
          {snapshots.map(({ label, state }) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {offsets.map((offset) => {
                const record = state.partitions[0].records.find((item) => item.offset === offset);
                return (
                  <td key={offset}>
                    {record?.value ?? "Expired"}
                    {state.positions[0] === offset && (
                      <strong className="reader-marker">↑ Next read</strong>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>
        Follow Order 002 down its column. The arrow marks the reader’s position.
        Compare the two seeks. Which one could replay the missing order?
      </figcaption>
      <details>
        <summary>Explain the two seeks</summary>
        <p>
          The first seek returns to offset {afterSeek.positions[0]}, where Order 002
          is still stored. After expiry, the earliest retained offset is{" "}
          {earliestOffset(afterExpiry.partitions[0])}. Seeking there skips the
          missing order. In this model a record expires after six steps. Kafka’s
          time-based cleanup operates on log segments.
        </p>
      </details>
    </figure>
  );
}
