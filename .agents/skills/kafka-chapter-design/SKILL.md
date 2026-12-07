---
name: kafka-chapter-design
description: Design, revise, or evaluate Kafka Learning Lab chapters, including lessons, educational visuals, simulations, missions, Reflect & Connect, and chapter UX. Use for requests such as “다음 챕터 진행”, “챕터 수정”, and “학습 효율 평가”.
---

# Kafka chapter design

Match the work to the request. For a new chapter or a change to what a chapter teaches, start with the learning goal below. For a focused edit, inspect the affected passage or interaction and apply the guidance relevant to that change. For a review, walk the existing learner route and report findings.

## Start with the learner’s decision

Read the chapter boundary in `docs/curriculum.md`, the previous chapter’s closing question when available, and the relevant lesson and simulation. In working notes, complete this sentence: “Given ___, the learner can predict ___ and justify it by inspecting ___.”

Follow one familiar object, such as an order or a consumer group. Choose a condition to vary later. The prediction may change or stay the same. In either case, identify the observation that explains why.

## Write a lesson a person can follow

Write learner-facing content in English. Open with a concrete situation and a question the learner has a reason to ask. Introduce each Kafka term when it helps answer that question. Give each section one idea to resolve. Name the actor, action, and consequence. Emphasize the few sentences that help a reader reconstruct the explanation. Remove promotional copy, decorative badges, and repeated instructions.

State the model assumptions beside the claim they qualify. For example, explain the teaching partitioner when predicting a partition number. When adding a claim about Kafka itself, check an Apache Kafka source for the version used in the chapter. If optional broker practice is in scope, connect one simulated observation to a specific field in the Kafka command output. Keep the required learning path usable entirely in the browser.

## Plan the visual evidence

For each new or revised explanation, identify the question learners should answer and what they would need to see. Add a figure where the relationship, change, or pattern is easier to inspect visually. Start with a familiar object, label its abstract representation nearby, and ask the learner to use the figure. For a review, identify any inference the learner must currently reconstruct across paragraphs and check whether a diagram, graph, or aligned comparison would make it visible. Use the [textbook examples and figure selection guide](references/textbook-visuals.md) when choosing or reviewing the representation.

## Show cause and effect

Choose the simplest view that makes the evidence visible. A labelled diagram can explain ownership. Two aligned states can show reassignment. Use a seekable timeline when the learner needs to inspect the sequence between states. Support pausing, stepping back, and keyboard seeking. Keep object names and positions consistent, highlight the affected object, and keep its explanation in a stable reading area.

Give the learner a reason to predict the result before the decisive action. Label the control with the action it performs. Derive the result and feedback from the simulation state. If the backlog stays at three after a step, show how both actions contributed: “Order 004 arrived. Analytics read 001. Next unread is 002.”

Start with a guided case when a beginner would otherwise have to invent the setup. Then let the learner vary a meaningful condition. Grade missions against their stated outcomes so every configuration that meets the criteria can succeed.

For UI changes, reuse chapter components in `src/components/` and theme tokens in `src/styles.css`. Follow the project’s Astryx and Stone guidance when supplied. Preserve the compact icon-only theme toggle and its accessible name. Keep labels and state changes legible in both themes and at phone width.

## Use Reflect & Connect to check transfer

Ask for a decision before revealing the explanation. Change one condition and ask whether the reasoning still holds. Give feedback that names the evidence and lets the learner revisit the relevant state. For example, after an empty fetch, ask which offsets the learner would inspect to decide whether a missing order can still be replayed. When there is a following chapter, close with a question it will resolve.

Keep reading progress, practice answers, experiment evidence, and mission outcomes distinct. Check `src/persistence/progress.ts` and the activity that reads the saved state before changing identifiers or completion rules. Preserve question and choice IDs for wording-only edits. Give a materially different question or grading criterion a new question ID so an old checked answer cannot appear as an answer to the revised question. Preserve earned progress when loading earlier saves.

## Verify through the learner’s route

For a new chapter or a changed activity, open its normal route, make a prediction, try a plausible wrong answer, inspect the feedback, and retry. At phone width, check that the result and its explanation are easy to locate. Exercise keyboard controls and reduced motion for changed interactions. For persistence changes, load a save from before the change and reload after the revised activity.

Run the following automated checks during final verification before merging into `main`. Choose checks from `package.json` for the change. For a new chapter, run `npm test`, `npm run build`, and `npm run test:e2e`. For a focused edit, check the affected route or content and run the relevant tests. Use project-provided Astryx checks when available. See `docs/verification.md` for prior verification examples.

For a review, lead with the issue that most obstructs the learning goal. Name the route, the learner’s action, the evidence they can see, and an observable acceptance criterion. Treat effects on retention as hypotheses until tested with learners.
