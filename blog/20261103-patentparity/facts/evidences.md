# Document review article: facts and evidence

Editorial review dates: 2026-11-13 and 2026-12-15. These notes support [the manuscript](../article.md) and [the HTML entrypoint](../../20261103-patentparity.html). The article is a design discussion; its published date is not a certification of the project's current operational readiness. These notes summarize existing evidence without disclosing private workflows or authorizing new processing.

## Source handling

Use public primary sources for technical background. The developer's retained architecture notes, project overview, and scoped retrieval-evaluation summary were read for the distinctions below. Their content is summarized without private source passages, client identities, case identifiers, prompts, credentials, full code listings, private paths, or raw execution receipts. Underlying owner-held evaluations cannot be reproduced from this public repository alone.

## Technical background and design claims

| Article topic | Evidence category and basis | Safe interpretation and limit |
| --- | --- | --- |
| Graph-based retrieval supplies related context for a review question. | Public technical background: [Microsoft GraphRAG documentation](https://microsoft.github.io/graphrag/). Owner-held architecture notes describe a custom retrieval pipeline. | The public reference explains graph-based retrieval concepts. It does not establish that the project is identical to Microsoft's implementation or prove its retrieval quality. |
| Evidence lookup, semantic comparison, and consistency checks are separated by explicit contracts. | Project architecture notes describing stage responsibilities and validation boundaries. | Separating module responsibilities supports fault isolation and evaluation; it is an architectural design choice rather than an automatic guarantee of semantic correctness. |
| Source relations and provenance constrain which evidence a model can use. | Owner-held architecture and development-evaluation summaries. | Treat the retained graph and evidence references as inputs to validation. Source membership and citation validity are distinct from semantic support; one does not prove the other. |
| Model suggestions and human acceptance have separate authority. | Article design and owner-maintained development boundaries. | A proposed correction or a model review is not specialist sign-off. The architecture figure describes the intended handoff and does not prove operational authorization. |
| Targeted revisions can be limited to affected content. | Versioned review/revision design and scoped offline implementation records. | An implemented dependency or impact mechanism is not proof that a complete live revision cycle improved quality or that every impacted item was reviewed. |

## Observed development evidence

**Status: bounded historical development evidence.** Retained single-document retrieval and review checks document an offline reference path combining graph-expanded context lookup, contract-bounded verification, and source-linked outputs, alongside comparative tests of retrieval coverage and multi-judge consistency on a bounded development question set. Earlier failures, model-judge disagreements, and uncertain cases were retained rather than filtered out.

These records support the particular development paths exercised, not a held-out statistical accuracy benchmark, complete autonomous document certification, specialist sign-off, or a measured reduction in human review time. No private source passages, internal pipeline specifications, model prompts, or client-specific identifiers are reproduced in this public repository. The public interface at [patentparity.com](https://patentparity.com) operates as a prototype preview.

## Author-reported observations

- Earlier difficulty with regex, lexical similarity, embeddings, and locally hosted models is an author-reported development assessment. The inspected materials do not establish that those techniques fail generally or that closed models are universally better or cheaper.

## Article-owned figure

The [article figure](../figures/patentparity-architecture.svg) describes segmentation, source/context retrieval, contract-bounded verification, and human review. It is a design illustration, not independent proof that each depicted stage is deployed or that its output is correct.
