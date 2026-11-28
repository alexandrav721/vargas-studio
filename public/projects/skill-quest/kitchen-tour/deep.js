/* The kitchen tour's detail panels: what each part means, a 5-minute try, and where to go deeper.
   From ideas/skill-quest/ai-words-game/research-go-deeper.md. External links opened and free on 28 Nov 2026. */
(function () {
  var S = "/projects/skill-quest/";
  window.EZ_DEEP = {
    order: {
      tag: "what you ask",
      explain: "The prompt is everything you send: your words plus anything you attach, like an example or a file. When the answer comes back wrong, add the missing detail to your prompt and send it again.",
      tryit: "Ask for “a birthday message for my sister” and copy the result. Ask again with her age, one inside joke, and “two sentences, warm, no exclamation marks.” Compare the two.",
      more: [
        ["Lesson: Placing your order", S + "school/lesson-2.html", "Our 7-screen lesson, with your first real order"],
        ["Template: Sounds like me", S + "cheat-sheets/sounds-like-me.html", "Fill in the blanks, get a prompt that sounds like you"],
        ["Prompt engineering overview", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview", "Anthropic's official starting point"],
        ["Free interactive prompt tutorial", "https://github.com/anthropics/prompt-eng-interactive-tutorial", "Anthropic's step-by-step course with exercises"]
      ]
    },
    counter: {
      tag: "all it can see",
      noNot: true,
      explain: "The counter holds everything the AI can see right now: your order, the chat so far, and its reply, measured in small pieces of words called tokens. A new chat starts with an empty counter, so it doesn't remember your last chat unless memory or a Project puts notes back.",
      tryit: "Paste a long article and ask about a detail from its first paragraph. Then open a new chat and ask “What was that article about?” It can't say.",
      more: [
        ["Lesson: How AI kitchens work", S + "school/kitchen/lesson-1.html", "Tokens and the context window, in 7 screens"],
        ["Lesson: Standing orders", S + "school/level-3/lesson-2.html", "Instructions and memory that carry over"],
        ["Context windows", "https://platform.claude.com/docs/en/build-with-claude/context-windows", "Official sizes and what happens at the limit"],
        ["Effective context engineering", "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents", "How Anthropic decides what goes on the counter"]
      ]
    },
    chef: {
      tag: "writes the answer",
      explain: "The model is the trained AI that writes the answer. A large language model (LLM) writes one small piece at a time, each time guessing the most likely next piece. It writes from patterns, not from a database of facts.",
      tryit: "Open the model picker and ask the same question twice: once on a fast model, once on the most capable one. In ChatGPT, compare quick mode with thinking mode.",
      more: [
        ["Lesson: Meet the chef", S + "school/lesson-1.html", "Our first lesson: what AI is, in plain words"],
        ["Lesson: Pick the chef by job", S + "school/level-4/lesson-2.html", "Which model for which task"],
        ["Large language models, explained briefly", "https://www.youtube.com/watch?v=LPZh9BOjkQs", "3Blue1Brown's short animated video"],
        ["Models overview", "https://platform.claude.com/docs/en/about-claude/models/overview", "Current Claude models: speed, price, strength"]
      ]
    },
    tools: {
      tag: "searches, calculates, acts",
      explain: "Tools let the AI do more than write: search the web, run a calculation, read your calendar. The AI asks, your app runs the tool and hands back the result. MCP is a standard plug, so any app can connect to any AI that supports it.",
      tryit: "With web search on, ask “What's the weather in my city this weekend?” Watch the step where it searches, then click the sources. Then open Settings → Connectors to see which apps you could plug in.",
      more: [
        ["Lesson: Appliances (tool use)", S + "school/kitchen/lesson-4.html", "How the AI asks for a tool, step by step"],
        ["Lesson: Plug your apps into AI (MCP)", S + "school/kitchen/lesson-5.html", "What MCP is and why it matters"],
        ["What is the Model Context Protocol?", "https://modelcontextprotocol.io/docs/getting-started/intro", "The official intro, with a USB-C comparison"],
        ["Tool use with Claude", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview", "From request to result, officially"]
      ]
    },
    pantry: {
      tag: "finds your facts",
      explain: "The pantry holds your own documents. RAG (retrieval-augmented generation) means the AI first finds the right pages, then answers from them. Nothing is learned or trained: the pages are simply put on the counter.",
      tryit: "Add a few of your own documents to a Claude Project (or a custom GPT), like a lease and a manual. Ask 3 questions only they can answer, and ask for the line it used. With lots of files, Projects search them first: that search is RAG.",
      more: [
        ["Lesson: Your own station", S + "school/lesson-5.html", "Set up a Project with your files"],
        ["Lesson: The recipe binder (RAG)", S + "school/kitchen/lesson-6.html", "RAG, embeddings and citations"],
        ["What is retrieval-augmented generation?", "https://research.ibm.com/blog/retrieval-augmented-generation-RAG", "IBM's clear open-book-exam explainer"],
        ["Contextual retrieval", "https://www.anthropic.com/news/contextual-retrieval", "How to make the search find the right page"]
      ]
    },
    brigade: {
      tag: "do whole jobs",
      explain: "An agent is AI that picks its own next steps and keeps using tools until the job is done, like the head chef running the kitchen. For big jobs it can hand pieces to helpers (subagents). Most everyday tasks don't need one; one good order is often enough.",
      tryit: "Give Claude's Research mode (or ChatGPT's agent mode, if your plan has it) a multi-step job: “Find 3 kid-friendly weekend activities near me under $30, with addresses and hours.” Watch its steps, then check 2 sources.",
      more: [
        ["Lesson: The head chef (agents)", S + "school/kitchen/lesson-7.html", "Agent, agent loop, human in the loop"],
        ["Template: Automate one boring task", S + "cheat-sheets/automate-task.html", "Plan your first hands-off job"],
        ["Building effective agents", "https://www.anthropic.com/engineering/building-effective-agents", "When to use an agent, and when not to"],
        ["Hugging Face AI Agents Course", "https://huggingface.co/learn/agents-course/unit0/introduction", "Free course, from basics to building"]
      ]
    },
    inspector: {
      tag: "tests every change",
      explain: "An eval is a fixed set of test questions, scored the same way every time you change something. Change your prompt, rerun the tests, and you know whether the change helped or hurt.",
      tryit: "First write what “good” means: right facts, right length, right tone. Then write 3 test questions with the answer you expect (one tricky). Run your prompt on all 3, mark pass or fail. Change one thing, rerun, compare.",
      next: ["Grow the set to 20+ questions, using real cases that went wrong.", "Let a second AI grade answers against your written checklist, and spot-check its grades yourself.", "Rerun the whole set every time you change your prompt, model or files."],
      more: [
        ["Lesson: Taste tests", S + "school/kitchen/lesson-9.html", "Test sets, graders and LLM-as-judge"],
        ["Lesson: Write your recipe card", S + "school/lesson-8.html", "Write a skill and taste-test it"],
        ["Define success criteria and build evaluations", "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests", "Anthropic's step-by-step eval guide"],
        ["Your AI product needs evals", "https://hamel.dev/blog/posts/evals/", "Hamel Husain's widely read guide"],
        ["Demystifying evals for AI agents", "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents", "Deep dive, when you're ready"]
      ]
    },
    plate: {
      tag: "check before using",
      explain: "The plate is what comes back, and it can look perfect while being wrong. A hallucination is a confident wrong answer: a made-up fact, quote or address. No model is free of it, so check names, numbers and sources before you use it.",
      tryit: "Ask “Give me 3 quotes about courage with the book and page number.” Then ask “Which can you verify? Say ‘I'm not sure’ where you can't.” Search one yourself.",
      more: [
        ["Lesson: Taste before you serve", S + "school/lesson-4.html", "Check it, and keep private things out"],
        ["Use AI well: 8 habits", S + "use-ai/", "Habits that work in any AI tool"],
        ["Reduce hallucinations", "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations", "Anthropic's practical moves"],
        ["Why language models hallucinate", "https://openai.com/index/why-language-models-hallucinate/", "Why models guess instead of saying “I don't know”"]
      ]
    }
  };
})();
