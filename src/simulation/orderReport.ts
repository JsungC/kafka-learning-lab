import { initialLog, transitionLog } from "./log";

// The worked example, guided experiment, and recovery check share these addresses.
export function openOrderReport(retention: number) {
  const first = transitionLog(initialLog(2, retention), { type: "append", partition: 1 });
  const second = transitionLog(first, { type: "append", partition: 0 });
  return transitionLog(second, { type: "append", partition: 0 });
}
