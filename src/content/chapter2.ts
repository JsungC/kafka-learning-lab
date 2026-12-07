export const chapter2Lessons = [
  {
    id: "records",
    title: "2.1 / Find the receipt for Order 002",
    paragraphs: [
      "Support has the customer’s confirmation for Order 002. The sales report has a gap. Before sending another notification, look for the original fact: the shop placed an order. The producer wrote that fact as a record in the orders topic, a named stream kept by Kafka’s brokers.",
      "The value tells support what happened. The key in this example identifies the customer. To retrieve this particular copy, the report needs a storage address: topic orders, partition 0 (P0), offset 0. Another order from the same customer would carry a separate record.",
    ],
  },
  {
    id: "offsets",
    title: "2.2 / Read it once. What moved?",
    paragraphs: [
      "Put the report reader at P0 offset 0. It reads Order 002, then points to offset 1, where Order 003 is waiting. Before looking at the figure, predict what you would see in the first slot: an empty space or the original order?",
      "The next read position is separate from the stored record. Follow the arrow down the figure. A read advances the arrow. Seeking moves it to a chosen position without reading anything. As long as offset 0 remains available, a second read from there returns the same order.",
      "A repeated read gives the report a second observation of one sale. An application that sends an email or adds to a total on every read could repeat that effect. This reader tracks what it can read; Chapter 5 will examine the position it saves for a restart.",
    ],
  },
  {
    id: "partitions",
    title: "2.3 / Someone sent you “offset 0”. Which order is it?",
    paragraphs: [
      "A colleague finds the first record at offset 0 and reports Order 001. You found Order 002 at offset 0. Both observations fit the same orders topic. Which part of the address do you need to compare?",
      "Each partition has its own sequence of offsets. Read across a single row in the diagram to follow that partition’s append order. Read down the first column to see why an offset on its own cannot identify an order across the topic.",
      "Appending another record leaves earlier offsets in place. A repeated key can appear at several offsets. The inspector lets you choose the partition by hand so you can see the effect. In Chapter 3 you will choose a key and investigate how a partitioner places related events.",
    ],
  },
  {
    id: "retention",
    title: "2.4 / The report returns tomorrow. Can it still recover 002?",
    paragraphs: [
      "The customer still has a receipt, and the report still knows P0 offset 0. Neither tells you whether Kafka still has the record. Inspect the earliest retained offset and the records in P0. If the earliest retained offset has moved past 0, seeking back cannot restore Order 002.",
      "In the figure, compare the two rows that use Seek earliest. The action is identical. Before expiry the earliest record is Order 002; after expiry the same action lands on Order 003. A read at the end can also return nothing while earlier records are still available. Inspect the retained range before deciding the sale is lost.",
      "For a topic using delete cleanup, Kafka removes eligible log segments according to retention settings such as age or size. Reading a record does not renew its lifetime. This lab makes the boundary observable by expiring individual records at an exact model age. Allow time both for the outage and for the returning reader to catch up.",
    ],
  },
];
export const logLabCopy = {
  intro:
    "Make a prediction and load the three shop orders. With P0 selected, read once, seek earliest retained, then read again. Check the read count on Order 002 and the position of the next read. To try your own setup, reset the log or change its configuration.",
  assumptions:
    "Educational model: one or two manually selected partitions, consecutive assigned offsets, a single reader with a position per partition, successful writes, and exact step-based expiration. No commits, replication, compaction, real brokers, or external business effects. Configuration changes reset the experiment.",
  mission:
    "Support is rebuilding a three-sale report, including Order 002. For this new run all three orders go to P0. The reader returns after a four-step outage and needs two passes over the original sales. Choose retention and the initial reading position. The validator produces three events, waits four steps, reads three times, seeks earliest, and reads three more times. Both passes must recover all three originals; reading must not delete records.",
  hints: [
    "Allow time for the outage and for reading, not only the moment the reader resumes.",
    "Starting at the end intentionally skips existing records. Historical reporting needs the earliest retained record.",
    "A 12- or 24-step window with an earliest-retained start satisfies this fixed scenario. Both configurations are accepted; longer retention can require more storage in a real system.",
  ],
};
