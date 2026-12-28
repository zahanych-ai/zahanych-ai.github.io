# Two reports on AI models

The web pages behind [zahanych-ai.github.io](https://zahanych-ai.github.io/), with videos made from saved results:

- [What makes an AI agent dependable?](https://zahanych-ai.github.io/agent-reliability-test/) A small and a larger model on the same 30 office jobs, five times each.
- [Can a trained model find defects on product photos?](https://zahanych-ai.github.io/photo-quality-inspector/) One model for 12 products, tested on 4,328 photos that it had never seen.

Plain HTML, CSS and JavaScript, no tracker, nothing loaded from other sites. To see the pages on your own computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Work of others

- The office jobs come from [AutomationBench](https://github.com/zapier/AutomationBench) by Zapier, MIT License, Copyright (c) 2026 Zapier, Inc. The videos show texts of its simulated apps. The text of the license stands at the end of the report.
- The product photos come from [VisA](https://github.com/amazon-science/spot-diff) by Zou, Jeong, Pemula, Zhang and Dabeer ([paper](https://arxiv.org/abs/2207.14315)), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Photos cropped, resized, turned and marked.
- The trained model is built on [DINOv2](https://github.com/facebookresearch/dinov2) by Meta, [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0).

This work is not connected with Anthropic, Zapier, Amazon or Meta.
