# 🗂️ The Master Checklist: 130+ Applied AI & AI Engineering Interview Questions

> **Status:** 2026 Edition — Complete compilation of conceptual, coding, and system design questions.  
> **Note:** This document contains *only* the questions to act as an un-cluttered, high-intensity study checklist.

---

## 1. Core LLM & Transformer Architecture Questions
1. How does Self-Attention scale in terms of memory and computational complexity as context window size increases?
2. What is the mathematical difference between Multi-Head Attention (MHA), Multi-Query Attention (MQA), and Grouped-Query Attention (GQA)?
3. Explain the exact mechanism of KV Caching. How do you calculate the memory footprint of a KV Cache for a given batch size, model parameter count, and sequence length?
4. What is FlashAttention (v1, v2, & v3), and how does it leverage GPU SRAM tiling to bypass global memory bandwidth bottlenecks?
5. How do Rotary Position Embeddings (RoPE) mathematically enable relative distance representation? How does this compare to absolute sinusoidal position embeddings?
6. Explain YaRN and RoPE-scaling. How do they modify the base frequency parameter ($\theta$) to extrapolate context windows?
7. What is Speculative Decoding? Under what conditions (e.g., draft model choice, target model size, task type) does it fail to provide a speedup?
8. Explain the difference between Post-Training Quantization (PTQ) and Quantization-Aware Fine-Tuning (QAT).
9. Deep dive into AWQ (Activation-aware Weight Quantization) vs. GPTQ. Why is AWQ less prone to regression on smaller models (e.g., 8B/7B)?
10. How does FP8 (Float 8) training and inference work compared to FP16 and BF16? What are the scale factors involved?
11. What is Mixture of Experts (MoE)? Explain the function of the routing network, gate-biases, and why MoE models are memory-bound but computationally sparse.
12. Explain the difference between dense MoE (where routing uses top-K experts) and sparse MoE. How do you balance expert load to avoid routing collapse?
13. How does LoRA (Low-Rank Adaptation) work? What is the mathematical meaning of the rank ($r$) parameter and scaling parameter ($\alpha$)?
14. What are the key architectural differences between QLoRA and standard LoRA?
15. Explain prefix-tuning, prompt-tuning, and parameter-efficient fine-tuning (PEFT).
16. How does DPO (Direct Preference Optimization) bypass the need for a separate reward model training step in RLHF?
17. What is KTO (Kahneman-Tversky Optimization) and how does it compare to DPO and PPO?
18. Explain the mathematical loss functions of PPO vs. DPO.
19. What is the role of the KL-divergence penalty term in RLHF reward alignment?
20. Why do decoder-only architectures dominate generative tasks while encoder-decoder structures are preferred for translation?
21. What is the "softmax bottleneck" in language modeling?
22. How do you identify if a model's generation issue is caused by tokenization limitations (e.g., handling non-English text or numbers)?
23. What is Byte-Pair Encoding (BPE) and WordPiece tokenization? How does a model handle Out-of-Vocabulary (OOV) tokens?
24. How do you debug tokenization bias in multi-lingual search systems?
25. Explain the mathematical difference between greedy decoding, beam search, top-k, top-p (nucleus sampling), and temperature parameters.
26. How does temperature affect the probability distribution of next-token logits mathematically?
27. Why does setting a high temperature with high top-p sometimes lead to repetitive loops?
28. What is logit bias, and how do you implement it at the API layer to restrict output choices?
29. How does contrastive search generation work compared to nucleus sampling?
30. Explain memory bandwidth vs. compute bandwidth bottleneck during the prefill vs. decode phases of LLM generation.
31. Why does high batch size shift an LLM inference pipeline from memory-bound to compute-bound?
32. What is Tensor Parallelism (TP) vs. Pipeline Parallelism (PP) in distributed LLM training?
33. How does ZeRO (Zero Redundancy Optimizer) Stage 1, 2, and 3 partition model state across multiple GPUs?
34. What is the KV Cache compaction strategy? How do you implement streaming LLM context processing?
35. How does vLLM's PagedAttention work at the virtual-memory page table level to eliminate internal memory fragmentation?

## 2. Advanced RAG & Retrieval Questions
36. What is the "Lost in the Middle" phenomenon, and how does context layout affect generator attention?
37. Explain the difference between Dense Passage Retrieval (DPR) and Sparse Retrieval (BM25). In what scenarios does dense retrieval fail catastrophically?
38. What is Reciprocal Rank Fusion (RRF)? Write down the formula and explain how it merges ranking scores from disparate retrieval systems.
39. How do you implement Semantic Chunking? Explain the sliding window threshold approach based on cosine distance of sentence embeddings.
40. Explain Parent-Child chunking (or Hierarchical chunking). Why is it superior to fixed-size chunking for code and financial reports?
41. What is a Cross-Encoder reranker, and why does it perform better than cosine similarity checks on raw Bi-Encoder embeddings?
42. Why can you not use a Cross-Encoder to query a database of 10 million vectors directly?
43. What is ColBERT (Contextualized Late Interaction)? How does its late interaction scoring mechanism differ from dense vector search?
44. How does HNSW (Hierarchical Navigable Small World) index graphs construct hierarchy? Compare its query latency and memory footprint to IVF-PQ.
45. Explain Product Quantization (PQ) and Scalar Quantization (SQ) in vector databases. What is the impact on precision, index size, and retrieval latency?
46. How do you design a vector search system that supports metadata filtering (pre-filtering vs. post-filtering vs. single-stage filtering)?
47. How do you handle document-level permissions (e.g., user A can access doc X, user B cannot) in an index with 10 million vector chunks?
48. What is Hybrid Search? How do you choose the scaling weights between sparse and dense scores dynamically?
49. Explain the "cold start" problem in RAG systems when indexing newly uploaded documents.
50. How do you design a RAG update pipeline that handles real-time updates (adds/deletes/modifications) without blocking query search paths?
51. What is GraphRAG? How does constructing a knowledge graph of entities and relations improve global summarization queries over standard vector search?
52. Compare vector retrieval against graph-traversal retrieval. When is a hybrid Graph-Vector strategy needed?
53. How do you handle PDF parsing when text is locked inside multi-column tables, scanned page images, or complex flowcharts?
54. What is layout-aware parsing? Compare the performance of OCR-based models (Tesseract, EasyOCR) vs. Vision-LLM parsers (Docling, Marker).
55. How do you resolve chunk overlap boundary issues where a key pronoun is split from its subject?
56. Explain the concept of Query Expansion. How do you use an LLM (e.g., HyDE - Hypothetical Document Embeddings) to expand search queries?
57. What is Query Decomposition? How do you rewrite a multi-part query into discrete search execution steps?
58. How do you evaluate embedding model drift when updating your embedding library from one provider to another?
59. What is Vector Clustering (K-Means/IVF) and how does centroid selection affect search recall?
60. How does search precision change when querying high-dimensional embeddings (e.g., 3072 dimensions) vs. compressed embeddings?
61. How do you design a multi-hop query router that determines if a query needs information from multiple documents vs. a single source?
62. What is chunk-metadata alignment, and how do you prevent parent chunks from polluting vector search with boilerplate footer text?
63. How does embedding dimensional reduction (e.g., using Matryoshka Embeddings) work, and how does it save vector memory?
64. What is dense-to-sparse ranking calibration, and how do you normalize BM25 log-frequency scores to align with cosine similarity scales?
65. What is the impact of sliding context windows on chunk lookup latency, and how does it compare to parent chunk fetching?
66. How does a Hierarchical Document abstraction tree (like LlamaIndex Auto-merging retriever) navigate hierarchy dynamically?
67. Explain RAG Triad evaluations: Context Relevance, Groundedness, and Answer Relevance.
68. How do you handle multi-modal retrieval where queries search across text, charts, diagrams, and tables simultaneously?
69. What is semantic search drift? How do you monitor shift in embedding centroids over time?
70. How do you construct a dynamic RAG cache invalidation map that links document updates to stored query embeddings?
71. Explain how token-level RAG (like REPLUG) works by wrapping document generation around the LM decoder output distributions.
72. What are the key vector distance metrics (Cosine, L2, Inner Product)? When would you use Inner Product over Cosine?
73. What is the impact of vector indexing on write throughput? Explain how FAISS or Qdrant handles high-frequency inserts.
74. How does Self-RAG work? How does the model output special control tokens (`[Retrieve]`, `[Utility]`) to guide its own retrieval loops?
75. Explain the concept of speculative RAG. How do draft retrieval chunks speed up document validation?

---

## 3. Agentic Workflows & Multi-Agent systems
76. What is the ReAct (Reasoning + Acting) loop pattern? How does it differ from a simple linear chain (Prompt-Chain)?
77. How does an LLM format a function call? Explain what happens at the token level when a model generates tool parameters.
78. How do you prevent an agent loop from entering infinite recursion when a tool repeatedly returns errors or empty states?
79. Explain the difference between state management in LangGraph (cyclic graphs) vs. LangChain (chains).
80. What is the Plan-and-Solve agent pattern? In what scenarios is it preferred over dynamic step-by-step reasoning (ReAct)?
81. How do you implement asynchronous execution of tools in parallel when an agent determines that multiple API calls are independent?
82. Explain how semantic caching works at the tool execution level.
83. How do you handle state recovery and checkpointing for agents running multi-hour or multi-day asynchronous tasks?
84. What is the Human-in-the-Loop (HITL) pattern? How do you build a non-blocking pause-and-resume state engine for agent authorization?
85. How do you design an agent routing mechanism when it needs to choose between 100+ separate tools without exceeding model context limits?
86. What is the Tool RAG pattern? How does it help index and retrieve tool descriptions dynamically?
87. Contrast Single-Agent workflows with Multi-Agent systems. When is routing tasks between specialized agents superior to a single agent with 20 tools?
88. How do you prevent agents in a multi-agent system from contradicting each other or entering chat loops?
89. Explain the blackboard architecture in multi-agent orchestration.
90. What is Semantic Cache invalidation in agent memory? How does short-term memory differ from long-term memory in agent architectures?
91. How do you serialize and persist the conversational state of an agent using Redis or PostgreSQL?
92. How do you handle schema mismatches when an agent calls an external API tool that has changed its parameter types?
93. What is the impact of tool calling on token consumption? How do you optimize tool prompts to reduce prompt token costs?
94. How do you test agent systems deterministically when model outputs are probabilistic?
95. Explain the concept of AST-based tool execution. How do code interpreter sandboxes prevent security vulnerabilities?
96. What is the role of token budget exhaustion boundaries in long-running agent loops? How do you implement automated fallback routing?
97. How does a tool-parameter parser handle schema validation errors? Explain the loop used to prompt the LLM to correct its own JSON formatting.
98. Contrast orchestrator-worker architectures with choreographical state routing in multi-agent designs.
99. How do you ensure idempotent tool execution in agent loops when tools communicate with stateful transactional databases?
100. Explain how Tool-Calling routing works when an LLM needs to call multiple dependent tools (e.g., tool A output feeds tool B input).
101. How do you implement a deadlock detection engine in multi-agent environments where agents wait on message queues?
102. Explain the mechanism of semantic cache routing for agents. How do you check if a sub-task has already been solved?
103. How do you construct an evaluation framework for tool calling accuracy? Explain the metrics for Tool Recall and Parameter Precision.
104. What is the impact of context truncation on agent memory? How do you implement dynamic sliding-window summarization of past steps?
105. How do you design an agent loop to run locally in a web browser using WebGPU and client-side models?
106. Explain the difference between short-term state memory, semantic memory, and episodic memory in agent architectures.
107. How do you implement a fallback routing logic when a critical third-party API tool fails or is rate-limited?
108. What is the role of state graph serialization in debuggers? How do you inspect and replay state history?
109. Explain how security boundaries are enforced between user tools, system tools, and third-party API tool execution threads.
110. How do you write unit tests for agent tools to ensure their execution parameters remain backward compatible?

---

## 4. Evaluations (Evals) & Quality Control (LLMOps)
111. What is the difference between reference-based evaluations (ROUGE, BLEU, BERTScore) and reference-free evaluations (Faithfulness, Relevance)?
112. How does the LLM-as-a-Judge pattern work? Explain the biases it suffers from (position bias, length bias, self-bias) and how to mitigate them.
113. What is a "Golden Dataset" in the context of LLM validation? How do you construct one programmatically for a specific domain?
114. How do you calculate Context Recall and Context Precision using LLM-as-a-Judge?
115. Explain the mathematical formula behind BERTScore and how it uses token embeddings to measure semantic overlap.
116. How do you design a CI/CD automation pipeline that runs evaluation metrics on prompt changes before deployment?
117. What is semantic drift? How do you monitor production logs to detect when user query patterns deviate from the training/evaluation dataset?
118. How do you evaluate the cost-to-performance ratio when migrating an application from GPT-4o to a fine-tuned Llama-3-8B?
119. Explain A/B testing configurations for LLM applications. How do you run split tests on prompt templates without breaking user session state?
120. What is Guardrails verification? How do LlamaGuard or Guardrails AI validate inputs and outputs for toxic content, PII, or unsafe code?
121. How do you detect and prevent prompt injections (direct vs. indirect injection) in real-time streaming production?
122. Explain how to test RAG pipelines for hallucinations. How do you define a strict hallucination rate metric?
123. What is the G-Eval framework, and how does it use chain-of-thought grading templates to improve judge reliability?
124. How do you handle variance in LLM grading? How does temperature setting in the judge model affect the stability of evaluation scores?
125. Explain how user feed loops (thumbs up/down) are mapped back to downstream fine-tuning datasets.
126. What is LLM tracing? How do tool traces (e.g., LangSmith, Phoenix, Arize) help locate which block in a 10-node agent graph failed?
127. How do you compute the semantic similarity of LLM outputs across prompt variations?
128. What is context leakage, and how do you test if private training/RAG data is discoverable via user prompting?
129. Explain LLM security vulnerabilities listed in OWASP Top 10 for LLM Applications.
130. How do you evaluate model bias towards generating verbose answers? How do you enforce brevity metrics?
131. Explain G-Eval's chain-of-thought evaluation templates. How does it improve correlation with human judgment?
132. What is position bias in pairwise evaluation? How does swapping choices A and B affect judge output distribution?
133. Explain the difference between offline evaluation (golden datasets) and online evaluation (real-time feedback pipelines).
134. How do you calculate Context Precision vs. Context Recall mathematically using LLM-as-a-Judge outputs?
135. What is the impact of temperature setting on judge model grading consistency?
136. Explain how to detect prompt injection attacks using low-cost classifiers like BERT or LlamaGuard.
137. How do you implement a real-time semantic shift detector that compares incoming production prompts to evaluation datasets?
138. How do you benchmark prompt template updates to ensure new instructions do not trigger performance regressions on edge cases?
139. Explain the OWASP Top 10 vulnerabilities for LLM applications. What are the key defenses for direct vs. indirect prompt injections?
140. How do you build an automated prompt optimization evaluation harness (like DSPy) that selects few-shot examples?
141. What is context leakage, and how do you test if proprietary RAG contexts can be leaked via adversarial prompting?
142. How do you compute semantic similarity of LLM output text using SentenceTransformers?
143. Explain how to run distributed LLM evaluations across thousands of parallel test queries using serverless platforms (e.g., AWS Lambda).
144. What are the differences between BLEU, ROUGE, and BERTScore? When should you use BERTScore over token-based overlap metrics?
145. How do you enforce structured JSON output schemas in LLM evaluations using libraries like Pydantic or Outlines?

---

## 5. Live Coding Screen Challenges (45–60 Mins Tasks)
146. Write a Python script to compute cosine similarity between a query vector and a matrix of document vectors using raw NumPy (no vector DB libraries).
147. Implement an asynchronous batching worker pool in Python that hits a rate-limited API, handles 429 errors using exponential backoff with jitter, and limits concurrent tasks.
148. Write a custom tokenizer parser that extracts structured variables (JSON data) nested inside arbitrary raw LLM text streams with partial/broken tags.
149. Implement a trie-based prefix tree structure in Python to perform high-speed keyword checking and filtering on user input prompts before routing.
150. Write a semantic cache middleware for FastAPI using an in-memory database, using cosine distance of embeddings to cache LLM outputs.
151. Design a custom python text chunker that parses code blocks (`def` blocks, class structures) using python's built-in AST library.
152. Write an evaluation function that parses two JSON outputs and calculates key semantic differences, detecting if critical nested arrays have changed order or values.
153. Implement a sliding-window token bucket algorithm to rate-limit users based on their active token consumption history.
154. Write a parser to strip markdown notation, URLs, and punctuation from LLM outputs to format them for raw text ingestion in classic search systems.
155. Implement Reciprocal Rank Fusion (RRF) in Python, merging two sorted lists of tuples containing document IDs and relevance scores.
156. Write an asynchronous queue processing system that ingests document uploads, chunks them, sends them to an embedding API, and stores them in batches.
157. Implement a local document search pipeline using BM25 scoring over a dictionary of pre-processed documents.
158. Write a thread-safe, local agent tool-registry class that allows dynamic decorator-based registration of tools with parameter validation.
159. Implement a memory buffer that automatically summarizes conversation history once the total token count exceeds a specified threshold.
160. Write a system-level parser that converts multi-level nested XML outputs from LLM calls into a clean, flat Pydantic schema.
161. Write a Python script to compute reciprocal rank fusion (RRF) on three ranked lists of document objects.
162. Implement a rate-limited API gateway client in Python using `asyncio` that retries on 429 status codes with exponential backoff and jitter.
163. Design a custom python text chunker that parses code blocks using Python's AST library, preserving class headers and decorators.
164. Write a semantic cache middleware for FastAPI using Redis and numpy to calculate cosine similarity.
165. Implement a sliding-window token bucket algorithm to rate-limit API calls based on token consumption.
166. Write an XML-to-Pydantic parser that extracts data from nested LLM tag responses.
167. Implement a local document search pipeline using BM25 scoring over a pre-indexed corpus.
168. Write a thread-safe tool registry class with decorator-based tool registration and parameter validation.
169. Implement a conversation memory buffer that automatically summarizes conversation history when token count exceeds a threshold.
170. Write a script to detect direct prompt injections using a simple bag-of-words or TF-IDF classifier.
171. Write an evaluation script that calculates context precision by checking if the rank of retrieved documents aligns with a golden set.
172. Implement a custom text-splitter that splits documents by semantic sentence changes based on embedding distance.
173. Write an asynchronous queue processing system that ingests document uploads, chunks them, and indexes them in a local vector database.
174. Implement a cosine similarity function in PyTorch that handles batches of queries against a matrix of document embeddings.
175. Write a JSON validator that fixes common LLM output formatting errors (like missing commas or trailing quotes) before parsing.

---

## 6. AI System Design & Architecture Prompts
176. **Autonomous Code Agent (Devin-like):** Design a system that accepts a Github issue URL, spawns a Docker container, runs tests, fixes the code, and creates a pull request.
177. **Enterprise Copilot API Gateway:** Design a proxy system that routes LLM calls dynamically across multiple cloud providers based on cost, latency, rate limits, and compliance restrictions.
178. **Real-time Video Search Engine:** Design a system that ingests millions of video streams, generates frame/audio embeddings, indexes them, and allows users to search timestamps using natural language.
179. **Context-Aware Code Search Engine:** Design an enterprise repository indexing search engine (like Grep/Sourcegraph) that updates vector representations of files on every commit.
180. **Multimodal Customer Support System:** Design a system that processes incoming user emails containing text, screenshots, and PDFs, triages priority, runs agent reasoning steps, and responds automatically.
181. **Low-Latency Conversational Voice Agent:** Design an audio-to-audio LLM streaming system (latency <500ms) that handles user interruptions, voice activity detection (VAD), and text-to-speech synchronization.
182. **Personalized Generative recommendation feed:** Design a news recommender system that generates customized summary feeds for users based on their reading history, current trends, and real-time interest profiles.
183. **LLM-Based Automated PDF Auditing Platform:** Design a system that processes 10,000-page financial audits, cross-references compliance clauses against state statutes, and generates compliance audits.
184. **Multi-Tenant Autonomous Email Outreach Swarm:** Design a SaaS marketing platform that manages thousands of concurrent agents sending personalized outbound emails, analyzing replies, and booking calendar meetings.
185. **Collaborative Agent IDE:** Design a real-time multiplayer coding editor that integrates agent assistants that read, write, and execute code in parallel with humans.
186. **Autonomous Web Scraping Engine:** Design an agent system that takes a target site description, navigates the page structure, overcomes popups, extracts data schemas, and runs continuous scrapers.
187. **AI-Powered Global Translation Pipeline:** Design a translation pipeline for a multi-national company that processes millions of customer documents, preserving complex layouts and domain-specific glossaries.
188. **Multi-Agent Coding Sandbox Orchestration:** Design an infrastructure system to spin up, manage, and tear down thousands of isolated container sandboxes for code execution tasks with latency <100ms.
189. **Real-Time Financial Agent (Stock Trading Bot):** Design an agentic system that monitors real-time market feeds, processes breaking news, executes trades based on user-defined portfolios, and handles fail-safes.
190. **Multimodal Clinical Medical Assisting Assistant:** Design an EHR AI system that listens to doctor-patient conversations, parses medical codes (ICD-10), updates medical records, and suggests prescriptions.
191. **Autonomous Personal Knowledge Graph Engine:** Design a system that parses user emails, chats, and calendar events in real-time, builds a knowledge graph, and answers complex queries.
192. **Enterprise API Gateway for Multi-Model LLM Routing:** Design a proxy system that routes LLM calls dynamically across multiple providers based on cost, latency, rate limits, and compliance.
193. **Real-time Speech-to-Speech Translation Pipeline:** Design a translation pipeline for live virtual meetings that translates speech in real-time (latency <1s), preserving voice tone.
194. **Multi-Agent Calendar Scheduler Agent:** Design a system where a user's calendar assistant coordinates with other users' assistants to find times and schedule events.
195. **Autonomous Market Research Agent Swarm:** Design a multi-agent system that continuously scrapes web sources, analyzes competitor pricing, compiles markdown reports, and updates dashboard metrics.
196. **Multimodal Customer Support System:** Design an enterprise support ticket system that handles incoming text, image attachments, and PDFs, routes them, and generates replies.
197. **AI-powered SQL Analyst:** Design a system that allows users to ask questions in natural language, converts queries to SQL, executes them, handles syntax errors, and returns charts.
198. **Low-Latency Conversational Voice Agent:** Design an audio-to-audio streaming system that handles user interruptions, voice activity detection, and speech synchronization.
199. **Personalized News Recommender Feed:** Design a news feed system that generates summaries for users based on reading history and trending topics.
200. **AI-powered Code Copilot Extension:** Design a IDE plugin backend that provides real-time line completions and code suggestions with context retrieval.
201. **Autonomous Web Scraper Swarm:** Design an agent system that takes a target site description, navigates the page structure, overcomes popups, extracts data, and runs continuous scrapers.
202. **Context-Aware Code Search Engine:** Design an enterprise repository indexing search engine that updates vector representations of files on every commit.
203. **Multi-Tenant Autonomous Email Outreach Swarm:** Design a SaaS marketing platform that manages concurrent agents sending outbound emails and booking calendar meetings.
204. **Collaborative Agent IDE:** Design a multiplayer coding editor that integrates agent assistants that read, write, and execute code in parallel with humans.
205. **Context-Aware Medical Records Copilot:** Design an EHR AI system that listens to doctor-patient conversations, parses medical codes, updates records, and suggests prescriptions.

---

## 7. Take-Home Coding Assignment Specifications
206. **Prompt:** "Build a semantic PDF parser and QA engine using FastAPI and a local vector index (like sqlite-vec). Focus on parent-child chunking, layouts, and evaluation scripts."
207. **Prompt:** "Create an autonomous research CLI agent using LangGraph. The agent must decompose a query, search the web using Exa or Tavily, compile a research report, and verify facts."
208. **Prompt:** "Write a Redis-backed semantic cache middleware for FastAPI. The code must prevent cache stampede using lock primitives and handle invalidation matrices."
209. **Prompt:** "Build an automated prompt optimization system (like DSPy). The application must ingest a few-shot dataset, compile pipeline prompts, run validations, and select the optimal configuration."
210. **Prompt:** "Design an agentic SQL client. The service must parse databases, write SQL, execute it, inspect syntax errors, self-correct, and format results into charts."
211. **Take-Home Specification 1: Local PDF Parser & Multimodal Ingestion Pipeline:** Create a layout-aware PDF ingestion service using FastAPI, sqlite-vec, and a local layout model.
212. **Take-Home Specification 2: Autonomous Market Research Graph Agent:** Create a LangGraph-based research CLI tool that runs search queries and generates markdown tables.
213. **Take-Home Specification 3: Redis-Backed Semantic Cache Middleware:** Write a semantic cache middleware for FastAPI using Redis with vector similarity search.
214. **Take-Home Specification 4: Automated Prompt Selection and Optimization Engine:** Build an automated prompt optimization system that ingests a few-shot dataset and runs evaluations.
215. **Take-Home Specification 5: Agentic SQL Client with Self-Correction:** Design an agentic SQL client that parses databases, writes SQL, handles errors, and returns charts.
216. **Take-Home Specification 6: Multi-Tenant LLM Gateway with Token Tracking:** Design an API gateway proxy that intercepts requests and logs token consumption metrics.
217. **Take-Home Specification 7: Speculative RAG Retrieval Pipeline:** Build a RAG system that runs parallel dense and sparse queries and compares performance with draft retrieval models.
