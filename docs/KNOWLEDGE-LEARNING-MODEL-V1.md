# NEXTSHOT — Knowledge and Learning Graph v1

**Status:** v1 domain contract for implementation; no learning engine is claimed to exist yet.  
**Depends on:** `CONTENT-MODEL-V1.md` and `library-bundle-v1.schema.json`.  
**Core rule:** the graph connects concepts and competencies to canonical book content; it never replaces the book hierarchy.

## 1. Why a separate learning graph

The library model answers: *what is the authoritative content, and where does it live?*  
The learning graph answers: *what does a learner need to understand or practise, what supports it, and what is a useful next action?*

Keep these concerns separate but linked by stable IDs. A concept may be explained in several books or sections; a book section may support several concepts. Do not duplicate the lesson text inside graph records.

## 2. Core entities

### KnowledgeConcept
A stable filmmaking concept or principle.
- `id`, `title`, `summary`, `language`, `status`
- optional `discipline`, `level`, `tags[]`
- one or more `sourceLinks[]` to book nodes, terms, checklists or approved media
- `learningOutcomeIds[]` and `activityIds[]`

A concept is not a page and is not automatically a quiz question.

### Competency
An observable capability a learner can demonstrate (for example, analyse shot continuity or plan a scene's visual coverage).
- `id`, `title`, `description`, `level`, `assessmentCriteria[]`
- linked concepts and activities
- criteria must describe evidence, not vague personality traits.

### LearningActivity
A practical task, analysis, exercise, reflection or assessment.
- `id`, `type`, `title`, `instructions`, `expectedEvidence`
- `conceptIds[]`, `competencyIds[]`, `sourceLinks[]`
- optional `estimatedMinutes`, `difficulty`, `assessmentMode`
- media/resources reference packaged library assets or approved offline content.

### LearningRelation
A typed, directed relationship between two graph entities.
- `id`, `fromId`, `toId`, `relationType`, `rationale`, `strength`
- initial relation types: `prerequisite`, `supports`, `extends`, `contrasts`, `assessedBy`
- `prerequisite` edges form a directed acyclic graph (DAG); cycles are validation failures.
- other relation types may be many-to-many and may contain cycles where pedagogically meaningful.

### LearnerEvidence
An append-only record of an observed interaction or submitted work.
- `id`, `learnerId`, `activityId`, `conceptIds[]`, `competencyIds[]`
- `evidenceType`, `result`, `createdAt`, `source`
- optional `teacherReview`, `feedbackRef`, `rubricResultRef`
- distinguish attempted, completed, reviewed and demonstrated; do not collapse them into one boolean.

### RecommendationDecision
A traceable explanation for one suggested next action.
- `id`, `learnerId`, `recommendedActivityId` or `recommendedConceptId`
- `reasonCodes[]`, `evidenceRefs[]`, `createdAt`, `modelVersion`
- `alternatives[]`, `teacherOverride`, `learnerChoice`
- retain the reason and evidence used at decision time so a teacher can inspect it later.

## 3. Canonical links to the book system

Every learning concept/activity must link to at least one canonical source or be explicitly labelled as an original practical activity awaiting editorial approval.

Supported source-link kinds:
- `bookNode` — exact part/chapter/section ID.
- `contentBlock` — exact block ID when a specific figure, clip or passage matters.
- `term` — preserved glossary term ID.
- `checklist` — preserved checklist ID.
- `mediaAsset` — locally packaged, rights-cleared media asset ID.

Never use a page number or filename as the sole permanent identity. Keep legacy page paths only as provenance/navigation aliases.

## 4. Recommendation policy — explainable, modest and overridable

The first implementation must be deterministic and inspectable, not an opaque AI tutor.

Candidate selection:
1. Exclude inactive, unpublished or unavailable activities.
2. Exclude activities whose mandatory prerequisites are not yet supported by sufficient evidence or teacher override.
3. Prefer an activity connected to the learner's current course/teacher plan.
4. Prefer an uncompleted activity that addresses a demonstrated learning need or unlocks a relevant next competency.
5. Return exactly one primary recommendation plus optional alternatives and a plain-language reason.
6. If evidence is insufficient, say so and offer an appropriate introductory activity; do not invent a mastery diagnosis.

Initial reason codes:
- `COURSE_SEQUENCE`
- `PREREQUISITE_READY`
- `PRACTICE_NEEDED`
- `NEW_COMPETENCY`
- `TEACHER_ASSIGNED`
- `REVIEW_RECOMMENDED`
- `INSUFFICIENT_EVIDENCE`

A teacher can override, defer or pin a recommendation with a reason. Record the override; do not silently overwrite the engine's original decision.

## 5. Evidence and mastery safeguards

- A wrong answer is one piece of evidence, not a diagnosis.
- An attempt is not completion; completion is not mastery.
- A learner's self-assessment is distinct from teacher assessment.
- Practical competency requires evidence appropriate to the skill (for example, a shot plan, scene analysis or submitted film), not only multiple-choice correctness.
- Support repeated attempts and improvement over time.
- A teacher can correct or contextualize evidence without deleting the original event.
- Do not rank students publicly or infer traits unrelated to the learning objective.
- Keep learner data private and apply server-side authorization when accounts/backend are introduced.

## 6. Student and teacher loops

### Student loop
Open a recommended activity → understand why it is suggested → open linked book/source material → practise or analyse → submit/record evidence → receive feedback → see the next recommendation and the full map.

The student may choose another visible route. That choice is recorded as exploration, not failure.

### Teacher loop
Inspect class progress and evidence → review recommendation reasons → assign/pin/override an activity → annotate or assess submitted evidence → return feedback → inspect whether the intervention helped.

Teacher tools should reduce administration. Do not require teachers to manually approve every ordinary navigation choice.

## 7. Offline and synchronization behavior

The concept graph, approved activities, source links and essential media must be available in the offline package. Learner evidence can be queued locally while offline, with explicit sync status when a backend exists. Conflict resolution must preserve both original events; do not silently overwrite teacher review or student submissions.

No backend vendor is selected by this specification.

## 8. Validation rules

1. All entity IDs are unique within their type and stable across export/import.
2. Every referenced entity/source exists or is explicitly marked unresolved during authoring.
3. Every published concept has at least one approved source link.
4. Every published activity has instructions, expected evidence and at least one concept or competency link.
5. Prerequisite edges are acyclic.
6. No recommendation points to unpublished or unavailable content.
7. Recommendation explanations reference actual evidence/reason codes.
8. Teacher overrides are auditable and never erase the original recommendation.
9. Learner evidence is append-only; corrections are additional events.
10. Offline-required resources resolve to packaged assets and pass checksum validation.

## 9. First vertical-slice acceptance test

Before populating the whole curriculum, implement one narrow, real filmmaking learning sequence:
- one concept with a clear source in the existing book;
- one prerequisite concept;
- one competency with observable criteria;
- one practical activity with expected evidence;
- one local/offline example asset with rights metadata;
- one learner attempt and one teacher review event;
- one deterministic recommendation with a human-readable reason;
- one teacher override;
- a visible map showing the source hierarchy and graph relationship.

The test passes only if the learner can open the source and activity offline, submit evidence, see why the next activity is suggested, choose an alternative without penalty, and the teacher can inspect/override the recommendation.

## 10. Explicitly out of scope for v1

- Generative AI deciding mastery or grading autonomously.
- Opaque recommendation scores with no explanation.
- Replacing books with a node-only curriculum.
- Selecting or deploying a backend.
- Automatically generating the complete filmmaking curriculum without editorial review.
