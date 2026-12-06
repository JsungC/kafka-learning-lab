import { useState } from "react";
import { earliestOffset, transitionLog } from "../simulation/log";
import { openOrderReport } from "../simulation/orderReport";

function inspectAtEnd(retention: number) {
  let state = openOrderReport(retention);
  for (let step = 0; step < 5; step++) state = transitionLog(state, { type: "wait" });
  state = transitionLog(state, { type: "seek", partition: 0, to: "end" });
  return transitionLog(state, { type: "read", partition: 0 });
}

const runs = [
  { name: "A", state: inspectAtEnd(24) },
  { name: "B", state: inspectAtEnd(6) },
];

export function RecoveryCheck() {
  const [choice, setChoice] = useState("");
  const [checked, setChecked] = useState(false);
  return (
    <section aria-labelledby="recovery-question">
      <h3 id="recovery-question">Two empty reads. Which report can recover Order 002?</h3>
      <p>Both readers tried P0 at its end. Order 002 was written at offset 0.
        Use the retained records to decide where a rewind would help.</p>
      <figure className="lesson-visual replay-figure">
        <table>
          <caption>P0 after the empty read</caption>
          <thead><tr><th scope="col">Run</th><th scope="col">Next read</th>
            <th scope="col">Earliest available offset</th><th scope="col">Stored orders</th></tr></thead>
          <tbody>{runs.map(({ name, state }) => {
            const partition = state.partitions[0];
            return <tr key={name}><th scope="row">{name}</th><td>{state.positions[0]}</td>
              <td>{earliestOffset(partition)}{partition.records.length === 0 && " (end)"}</td>
              <td>{partition.records.map((record) => record.value).join(", ") || "None"}</td></tr>;
          })}</tbody>
        </table>
      </figure>
      <label htmlFor="recover-order-002">Where would you seek back?</label>
      <select id="recover-order-002" value={choice} onChange={(e) => {
        setChoice(e.target.value);
        setChecked(false);
      }}>
        <option value="">Choose a run</option>
        <option value="a">Run A only</option>
        <option value="b">Run B only</option>
        <option value="both">Both runs</option>
        <option value="neither">Neither run</option>
      </select>
      <button disabled={!choice} onClick={() => setChecked(true)}>Check recovery decision</button>
      <p role="status">{checked && (choice === "a"
        ? "Yes. A still holds Order 002 at P0 offset 0. Seek earliest, then read. In B the earliest available position has reached the end."
        : "Compare the stored orders. Both readers are at position 2, but only A still lists Order 002. Seeking changes the reader’s position. Which run still has something there to read?")}</p>
    </section>
  );
}
