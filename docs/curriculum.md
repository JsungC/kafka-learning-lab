# Curriculum boundaries

The required learning path runs entirely in the browser. Optional real-Kafka practice connects model observations to broker output without becoming a prerequisite for the course.

## Concept progression

- Chapter 1 introduces events, independent readers, and asynchronous processing. Its execution map distinguishes application code, Kafka client libraries, brokers, topics, and the browser model. Changed-assumption activities cover expiration, durable retries in a direct-delivery design, and publication versus processing.
- Chapter 2 follows Order 002 through its storage address, reading and rewinding, a comparison with the same offset in another partition, and retention. A final practice decision contrasts two empty reads and asks which retained range still permits recovery. It introduces replay of available history without modeling committed positions or restart recovery.
- Chapter 3 teaches key choice, partition selection, serial-per-partition completion, and cross-partition parallel work under explicit source-order, partitioner, and partition-count assumptions. Manual partition selection in Chapter 2 is not presented as the default Kafka partitioner.
- Chapter 4 teaches group identity, partition assignment, per-member capacity, idle members, independent subscriptions, and simplified membership changes. Chapter 5 will distinguish current position, completed processing, committed position, and restart behavior. A later optional client-code exercise belongs after that material.
- Broker existence is introduced in Chapter 1; the reliability chapter concentrates on replication and broker failure.
- Event contracts and schema evolution are separate from database/publication failure windows and Outbox. Connect and Streams are optional deeper tracks rather than one overloaded beginner chapter. The capstone remains last.

## Chapter 2 model

`src/simulation/log.ts` supplies deterministic, immutable transitions shared by the inspector and report assessment. Each partition has independently assigned offsets, retained records, and a reader position. Record identifiers are separate from offsets. Seeking does not advance model time. Append, read, and wait actions advance one step and run exact age-based cleanup before their operation. Cleanup reports its effect separately from reading. Real Kafka uses log segments and configurable cleanup behavior; this is not a model of exact Kafka retention timing.

Replay repeats read observations only. No external effects, durable offset commits, transactions, broker failures, key hashing, or compaction are simulated. Expired offsets are not reused, and an out-of-range position requires an explicit earliest-retained seek. Multiple partitions do not imply a global order.

The report scenario appends three records, waits four steps, reads three times, seeks earliest retained, and reads three times again. Outcome validation accepts either a 12- or 24-step window with an earliest start. The 12-step case can expire the oldest record after it has already been replayed; retention is about availability when needed, not immortality.

## Evidence and completion

Reading, practice answers, experiment evidence, and mission success remain separate. Chapter 1 retains its original completion requirements. Chapter 2 requires observing a repeated read, observing expiration, and passing the report mission. Config changes reset the experiment state but preserve already observed activity evidence. The optional Chapter 2 field in schema version 1 is backward compatible; malformed chapter-specific data does not erase valid earlier progress.

Optional Kafka commands do not award automatic completion or proficiency badges. The guide uses the official `apache/kafka:4.2.0` image, a temporary single-node broker, synthetic records, and two fresh groups. It explains how `--from-beginning` depends on an absent valid stored group position and uses the supported `--formatter-property` option. Its output is separate from browser validation.

## References

Checked on 2026-10-23 against Apache Kafka 4.2.0 tagged sources:

- [Introduction](https://github.com/apache/kafka/blob/4.2.0/docs/getting-started/introduction.md)
- [Design](https://github.com/apache/kafka/blob/4.2.0/docs/design/design.md)
- [Quickstart](https://github.com/apache/kafka/blob/4.2.0/docs/getting-started/quickstart.md)

No claim is made that this is the latest Kafka version.


## Chapter 3 model

`src/simulation/ordering.ts` publishes nine customer events in a known source order before processing partition lanes. The teaching partitioner sums Unicode code points modulo a fixed count; it deliberately does not reproduce Kafka Java hashing. Keyless placement uses explicit illustrative round-robin, not the Kafka Java producer’s default keyless behavior. Changing configuration resets state; the mapping inspector compares hypothetical counts without relocating historical records.

P0 requires three model ticks per record and other lanes require one. Each lane is serial, and lanes can work concurrently. Customer sequences are business source-order labels distinct from partition offsets. Simultaneous completions have no cross-partition order; strict customer completion order requires increasing ticks as well as increasing source sequence. The model excludes retries, failed writes, commits, external effects, and actual consumer-group assignments.

The customer mission checks one partition per customer, strict per-customer completion sequence, all nine completions, and at least two lanes active in one tick. Customer keys with 2, 3, or 4 fixed partitions pass. Different customers may collide; neither collisions nor unused lanes imply failure. One partition or constant keys can preserve sequence without meeting parallelism. Completion requires a finished split-customer experiment, a finished customer-key experiment, and a passing mission. Existing chapter data is preserved by an optional, independently validated Chapter 3 progress field.

Producer behavior and failure caveats were checked on 2026-10-27 against [Kafka 4.2.0 Java ProducerConfig](https://github.com/apache/kafka/blob/4.2.0/clients/src/main/java/org/apache/kafka/clients/producer/ProducerConfig.java) and the tagged design documentation. Kafka ordering claims remain conditional on client behavior, producer configuration, and application processing.


## Chapter 4 model

`src/simulation/groups.ts` models one retained topic with four partitions and three records per partition. Each basic consumer group owns a separate next-processing-position vector. Partition ownership is assigned by an explicit modulo teaching rule, with one owner per partition per group; every member subscribes to the same topic. Each active member processes at most one record per tick across all of its assigned partitions. Processing within a partition is serial. Counts and ownership views derive from this state.

The experiment pauses analytics processing without removing membership, advances two ticks, changes inventory membership (adds one unless initially five, in which case removes one), advances once, and resumes analytics. Reassignment is atomic and preserves the model’s successful processing positions. The timeline drains until all groups finish, without redundant empty processing steps. It omits actual assignment protocols, revocation, timeouts, committed offsets, failed processing, share groups, and duplicate effects. The pause is not presented as a simulation of a crashed or timed-out member.

The mission uses fixed membership: inventory must process 12 records in six ticks while analytics is paused, and both roles must eventually process all 12. Separate groups with 2–5 inventory consumers pass; a fifth inventory member is idle. One member cannot meet the modeled inventory deadline. A shared group divides work between roles and cannot supply the entire stream to both roles in this successful-processing model. More consumers are not claimed to improve real-world throughput automatically.

Completion records two finished subscription comparisons and mission success independently. Chapter 4 adds an optional schema-v1 progress field, validated without erasing earlier chapters. Core concepts were checked on 2026-11-10 against the Apache Kafka 4.2.0 tagged design source, especially consumer position and membership sections.
