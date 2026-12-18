/**
 * Detail-page content, keyed by hotspot id (the `id` on each <Hotspot> in ChatMockup.jsx).
 *
 * Fields:
 *   title    – heading on the detail page
 *   subtitle – italic line under the title (optional)
 *   body     – regular text under that: any JSX (paragraphs, lists, images…) (optional)
 *   related  – list of other ids, shown as clickable cards under "Related" (optional)
 *
 * Entries don't have to belong to a part of the mockup: they can be reached
 * only through Related cards: Models → Black Box / Agents & Tools / Harness / HuggingFace, then Agents & Tools → Harness.
 */

export const HOTSPOTS = {
  product: {
    title: 'Models',
    subtitle: "Examples: OpenAI's ChatGPT, Anthropic's Claude, Google's Gemini, Moonshot's Kimi",
    body: (
      <>
        <p>
          A model is a “black box” that takes an input, uses the information it
          knows from its training data, and generates output. In simple terms,
          think of a model as an apprentice. The goal is to give the apprentice
          information and make it smarter so it can be helpful.
        </p>
        <p>
          Today, we give models a wide range of inputs: natural language (e.g.
          English sentences), pictures and videos, computer code, etc.
        </p>
        <p>
          <strong>Open v. Closed Source.</strong> The key difference is how much
          behind-the-scenes information we know and can manipulate about the
          model. With open-source models, we can know information like model
          weights, architecture, and even training data. You can download them
          on{' '}
          <a href="https://huggingface.co/models" target="_blank" rel="noreferrer">
            HuggingFace
          </a>
          .
        </p>
      </>
    ),
    // ids of pages shown as cards under "Related" (pictures in components/RelatedVisuals.jsx)
    related: ['blackbox', 'agents', 'harness', 'huggingface'],
  },
  pretraining: {
    title: 'Pre-training',
    subtitle: 'Examples: web pages, books, Wikipedia, computer code',
    body: (
      <>
        <p>
          Pre-training is the first and biggest stage of training: it’s where
          the model learns most of what it knows.
        </p>
        <p>
          The model reads a huge amount of text and practices one task over and
          over: predicting the next word. By doing this billions of times, it
          picks up grammar, facts about the world, and how to reason. In simple
          terms, this is the apprentice reading every book in the library
          before starting work.
        </p>
        <p>
          After pre-training, the model knows a lot, but it isn’t helpful yet.
          It can continue text, but it doesn’t know how to answer questions or
          follow instructions.
        </p>
      </>
    ),
  },
  midtraining: {
    title: 'Mid-training',
    subtitle: 'Examples: math, computer code, long documents, other languages',
    body: (
      <>
        <p>
          Mid-training happens between pre-training and post-training: it’s
          where the model gets extra practice in specific areas.
        </p>
        <p>
          The model keeps learning the same way it did in pre-training, but
          now it reads higher-quality data that is focused on the skills we
          want it to be better at. In simple terms, this is the apprentice
          taking specialized classes after a general education.
        </p>
      </>
    ),
  },
  posttraining: {
    title: 'Post-training',
    subtitle: 'Examples: fine-tuning, RLHF, Constitutional AI',
    body: (
      <>
        <p>
          Post-training is the last stage of training: it’s where the model
          learns how to be helpful.
        </p>
        <p>
          The model is shown examples of good answers and is rewarded when its
          answers are helpful, honest, and safe. People (and sometimes other
          models) rate its answers so it learns what a good response looks
          like. In simple terms, this is the apprentice learning on the job
          from a mentor who gives feedback.
        </p>
        <p>
          For example, post-training is what turns a model that only continues
          text into an assistant like ChatGPT or Claude that can hold a
          conversation and follow instructions.
        </p>
      </>
    ),
  },
  finetuning: {
    title: 'Fine-tuning',
    subtitle: 'Examples: a customer-support bot, a medical model, a model that writes in your style',
    body: (
      <>
        <p>
          Fine-tuning is extra training on a model that is already trained:
          it’s how you customize a model for one specific job.
        </p>
        <p>
          Instead of training a new model from scratch, you take an existing
          one and train it a little more on a small, focused set of examples,
          like a company’s past support chats. The model keeps everything it
          already knows and gets better at that one job. In simple terms, this
          is a trained apprentice getting on-the-job training at a new company.
        </p>
        <p>
          For example, people often download an open-source model from
          HuggingFace and fine-tune it on their own data. Fine-tuning is much
          cheaper and faster than training a model from scratch.
        </p>
      </>
    ),
  },
  safety: {
    title: 'Safety & Alignment',
    subtitle: 'Examples: red-teaming, Constitutional AI, model evaluations',
    body: (
      <>
        <p>
          Safety and alignment is the work of making sure a model does what
          people actually want: it’s how we keep models helpful, honest, and
          harmless.
        </p>
        <p>
          <strong>Alignment</strong> means the model’s goals and behavior match
          our values. <strong>Safety</strong> means the model doesn’t cause
          harm, even when someone tries to misuse it. In simple terms, this is
          making sure the apprentice is not only skilled, but also trustworthy.
        </p>
        <p>
          For example, before a model is released, teams test it by trying to
          get it to do harmful things (this is called red-teaming). What they
          find is used to improve the model during post-training, like teaching
          it when to refuse.
        </p>
        <p>
          <strong>Why it’s an open problem.</strong> Nobody knows yet how to
          guarantee that a model will always behave safely. Models can be
          jailbroken, can hallucinate, and are hard to see inside, and these
          problems get more important as models get more capable and start
          taking actions on their own.
        </p>
      </>
    ),
    related: ['evals', 'hallucination', 'jailbreaks'],
  },
  jailbreaks: {
    title: 'Jailbreaks',
    subtitle: 'Examples: role-play tricks, “ignore your previous instructions,” prompt injection',
    body: (
      <>
        <p>
          A jailbreak is a trick to get a model to break its own safety rules:
          it’s how people try to get around a refusal.
        </p>
        <p>
          Instead of asking for something harmful directly, a jailbreak hides
          the request. For example, someone might ask the model to pretend to
          be a character with no rules, or split a harmful request into pieces
          that each look harmless. In simple terms, this is someone trying to
          talk the apprentice into a job it knows it should turn down.
        </p>
        <p>
          <strong>Prompt injection.</strong> A related attack where harmful
          instructions are hidden inside something the model reads, like a web
          page or an email. This is especially risky for agents, since they
          read things on their own and can take real actions.
        </p>
        <p>
          AI companies test for jailbreaks during red-teaming and train models
          to resist them, but new jailbreaks keep being found.
        </p>
      </>
    ),
  },
  thinking: {
    title: 'Chain of Thought',
    subtitle: 'Examples: Claude’s extended thinking, OpenAI’s o-series, DeepSeek-R1',
    body: (
      <>
        <p>
          Chain of thought is when a model thinks step by step before it
          answers: it’s what you see when a chat app says “Thinking…”.
        </p>
        <p>
          Instead of answering right away, the model writes out its reasoning
          first, breaking a hard problem into smaller steps and checking its
          work along the way. In simple terms, this is the apprentice working
          out a problem on scratch paper before giving the final answer.
        </p>
        <p>
          The counter next to “Thinking…” shows how many tokens (small pieces
          of words) the model has used to think. More thinking usually helps
          with harder problems like math and coding, but it takes longer and
          costs more.
        </p>
      </>
    ),
  },
  refusal: {
    title: 'Refusal',
    subtitle: 'Examples: “I can’t help with that,” “I’m not able to do that”',
    body: (
      <>
        <p>
          A refusal is when a model declines to do what it was asked: it’s one
          of the ways a model stays safe.
        </p>
        <p>
          Models learn when to refuse during post-training. For example, a
          model might refuse to explain how to build a weapon or write harmful
          code. In simple terms, this is the apprentice knowing which jobs to
          turn down.
        </p>
        <p>
          Refusals are a balance. If a model refuses too little, it can be
          misused. If it refuses too much, it becomes less helpful, like
          turning down harmless requests that only sound risky.
        </p>
      </>
    ),
  },
  context: {
    title: 'Multimodal',
    subtitle: 'Examples: text, pictures, voice, files, videos',
    body: (
      <>
        <p>
          A multimodal model can understand more than one type of input: it’s
          what lets you talk to a model in different ways, not only by typing.
        </p>
        <p>
          In the input box, the <strong>+</strong> button lets you attach
          pictures and files, and the <strong>microphone</strong> lets you
          speak instead of type. The model takes all of these in and uses them
          together to answer. In simple terms, this is the apprentice being
          able to read, look, and listen, not only read.
        </p>
        <p>
          For example, you can upload a photo of a math problem and ask the
          model to explain it, or ask your question out loud instead of typing
          it.
        </p>
      </>
    ),
  },

  // ----- pages opened from "Related" cards -----
  harness: {
    title: 'Harness',
    subtitle: 'Examples: Codex, Claude Code, Cognition, Cursor',
    body: (
      <>
        <p>A harness serves models: it’s the interface that makes these models usable.</p>
        <p>
          For example, Claude Code is a specialized coding harness. It organizes
          all the components that a model might need to do reasoning tasks. In
          Claude Code’s case, one of the harness’s tasks is to provide the
          infrastructure for files to be read/written.
        </p>
      </>
    ),
  },
  blackbox: {
    title: '“Black Box” & Interpretability',
    subtitle: 'Examples: neural networks, weights, mechanistic interpretability',
    body: (
      <>
        <p>
          A model is called a “black box” because we can see what goes in and
          what comes out, but not why: interpretability is the research that
          tries to open the box.
        </p>
        <p>
          <strong>Black box.</strong> Inside, a model is a neural network made
          of billions of numbers called weights. Nobody writes these numbers
          by hand: they are set automatically during training. So even the
          people who build a model can’t simply read off why it gave a certain
          answer. In simple terms, this is an apprentice who does great work
          but can’t explain how they think.
        </p>
        <p>
          <strong>Interpretability.</strong> Researchers study a model’s
          insides to find out what its weights mean, for example which parts
          of the model light up for a certain idea, like “the Golden Gate
          Bridge” or “being deceptive.” In simple terms, this is like doing a
          brain scan on the apprentice.
        </p>
        <p>
          Interpretability matters for safety: if we can see what a model is
          actually thinking, we can catch problems like hidden goals or lying
          before they cause harm.
        </p>
      </>
    ),
  },
  huggingface: {
    title: 'HuggingFace',
    body: (
      <>
        <p>
          HuggingFace is a one-stop shop for anyone interested in manipulating
          models. You can access and download various open-source models and
          training data for free.
        </p>
      </>
    ),
  },
  agents: {
    title: 'Agents & Tools',
    subtitle: 'Examples: web search, running code, reading and writing files, using a browser',
    body: (
      <>
        <p>
          An agent is a model that can take actions to finish a task, not only
          answer questions: it’s what you get when you give a model tools and
          let it work on its own.
        </p>
        <p>
          <strong>Tools.</strong> A tool is anything a model can use outside of
          writing text, like searching the web, running code, or opening a
          file. The model decides when it needs a tool, asks to use it, and
          reads the result. In simple terms, tools are the apprentice’s
          toolbox.
        </p>
        <p>
          <strong>Agents.</strong> An agent uses tools in a loop: it makes a
          plan, takes a step, checks what happened, and decides what to do
          next, until the task is done. In simple terms, this is the apprentice
          being trusted to finish a whole job without someone checking every
          step.
        </p>
        <p>
          For example, a coding agent like Claude Code can read your files,
          write new code, run tests, and fix its own mistakes. The harness is
          what gives the agent its tools.
        </p>
      </>
    ),
    related: ['harness'],
  },

  // ----- added later -----
  // Linked from the mockup: memory (sidebar), prompts (input box),
  // inference (send button), thinking ("Thinking" label), tokens (token counter). Linked from Safety & Alignment's Related cards:
  // hallucination, evals. Not linked from anywhere yet: training.
  tokens: {
    title: 'Tokens',
    subtitle: 'Examples: “un” + “believ” + “able”, “Hello” + “,” + “ world”',
    body: (
      <>
        <p>
          A token is a small piece of text: it’s the unit a model reads and
          writes in.
        </p>
        <p>
          Models don’t see whole sentences or even whole words. Before a model
          reads your message, the text is split into tokens, which can be a
          whole word, part of a word, or a single character like a comma. A
          token is about three-quarters of a word on average. In simple terms,
          this is the apprentice reading one syllable at a time.
        </p>
        <p>
          Tokens matter because almost everything about a model is measured in
          them: how much it can remember, how long its answers can be, how fast
          it responds, and how much it costs to use.
        </p>
      </>
    ),
  },
  memory: {
    title: 'Memory',
    subtitle: 'Examples: context window, chat history, saved memories',
    body: (
      <>
        <p>
          A model’s memory is the information it can see while it answers: it’s
          why a model can follow a conversation but forgets things in a new
          chat.
        </p>
        <p>
          <strong>Context window.</strong> Every time you send a message, the
          model rereads the whole conversation so far. The context window is
          the most tokens it can read at once. If a conversation gets longer
          than that, the oldest parts get cut off or summarized. In simple
          terms, this is the apprentice’s desk: it can only work with the papers
          that fit on it.
        </p>
        <p>
          <strong>Saved memories.</strong> A model doesn’t remember past chats
          on its own. Some chat apps save notes about you and add them to new
          conversations so the model seems to remember you.
        </p>
        <p>
          <strong>Why it’s an open problem.</strong> Context windows are
          limited, and models get worse at using information that is buried in
          the middle of a long conversation. There is still no good way for a
          model to keep learning and remembering over weeks or months the way
          a person does.
        </p>
      </>
    ),
  },
  hallucination: {
    title: 'Hallucination',
    subtitle: 'Examples: made-up quotes, fake sources, wrong dates or numbers',
    body: (
      <>
        <p>
          A hallucination is when a model confidently says something that isn’t
          true: it’s one of the biggest reasons to double-check what a model
          tells you.
        </p>
        <p>
          Models are trained to produce answers that sound right, not to look
          facts up. When a model doesn’t know something, it may fill the gap
          with an answer that sounds believable instead of saying “I don’t
          know.” In simple terms, this is the apprentice guessing instead of
          admitting they’re unsure.
        </p>
        <p>
          For example, a model might invent a book that doesn’t exist, or cite a
          court case that never happened. Giving models tools like web search,
          and training them to say when they’re unsure, helps reduce
          hallucinations, but doesn’t remove them completely.
        </p>
      </>
    ),
  },
  prompts: {
    title: 'Prompts',
    subtitle: 'Examples: questions, instructions, system prompts',
    body: (
      <>
        <p>
          A prompt is the input you give a model: it’s how you tell the model
          what you want.
        </p>
        <p>
          The way you write a prompt changes the answer you get. Clear
          instructions, examples, and background information usually lead to
          better answers. In simple terms, this is how you explain a task to the
          apprentice: the clearer the instructions, the better the work.
        </p>
        <p>
          <strong>System prompts.</strong> Chat apps also give the model hidden
          instructions before your message, like what its name is, what tone to
          use, and what it shouldn’t do. You usually can’t see the system
          prompt, but it shapes every answer.
        </p>
      </>
    ),
  },
  inference: {
    title: 'Inference',
    subtitle: 'Examples: answering a question in a chat app, an API call',
    body: (
      <>
        <p>
          Inference is when a trained model is used to generate an answer: it’s
          what happens every time you hit send.
        </p>
        <p>
          During inference, the model reads your prompt and writes its answer
          one token at a time, each time picking the next token based on
          everything before it. The model doesn’t learn anything new during
          inference. In simple terms, training is the apprentice going to
          school; inference is the apprentice doing the job.
        </p>
        <p>
          Training happens once and is very expensive. Inference is cheaper per
          answer, but it happens millions of times a day, so it takes a lot of
          computers to serve everyone.
        </p>
      </>
    ),
  },
  training: {
    title: 'Training',
    subtitle: 'Examples: pre-training, mid-training, post-training',
    body: (
      <>
        <p>
          Training is how a model learns: it’s the process that turns a blank
          model into one that is useful.
        </p>
        <p>
          A model starts out knowing nothing. During training, it is shown huge
          amounts of data and slowly adjusts its weights (billions of internal
          numbers) to get better at its task. In simple terms, this is the
          apprentice’s whole education, from the first day of school to the
          first day on the job.
        </p>
        <p>
          Training usually happens in three stages: pre-training (learning
          general knowledge), mid-training (extra practice in specific areas),
          and post-training (learning to be helpful and safe). It takes months
          and thousands of computer chips.
        </p>
      </>
    ),
  },
  evals: {
    title: 'Benchmarks & Evals',
    subtitle: 'Examples: SWE-bench, Humanity’s Last Exam, LMArena',
    body: (
      <>
        <p>
          Benchmarks and evals are tests for models: they’re how we measure what
          a model can and can’t do.
        </p>
        <p>
          A benchmark is a set of questions or tasks with known answers, like a
          standardized test. Models are scored on it so they can be compared to
          each other. An eval is a broader word for any test of a model,
          including tests for safety. In simple terms, this is the apprentice’s
          exams.
        </p>
        <p>
          For example, SWE-bench tests whether a model can fix real bugs in
          code. One problem with benchmarks is that models can end up seeing
          the test questions during training, so a high score doesn’t always
          mean the model is that capable.
        </p>
      </>
    ),
  },
}

// Rows under "Open Problems in AI" on the home page, in order.
// `id` is the page whose title is shown; `body` is the text under the +.
export const OPEN_PROBLEMS = [
  {
    id: 'memory',
    body: (
      <>
        <p>
          Models only remember what fits in their context window: they forget
          everything when a new chat starts, and they get worse at using
          information buried in a long conversation. Unlike a person, a model
          can’t keep learning from its experiences after training is done.
        </p>
        <p><strong>Current approaches.</strong></p>
        <ul>
          <li>
            <strong>Bigger context windows</strong>, so models can read more at
            once (some now fit over a million tokens).
          </li>
          <li>
            <strong>Summarizing</strong> old parts of a conversation so they
            take up less space.
          </li>
          <li>
            <strong>Saved memories and notes</strong> that a model writes
            itself and reads back in later chats.
          </li>
          <li>
            <strong>Search over past information</strong> (called retrieval),
            so the model only pulls in what it needs.
          </li>
          <li>
            <strong>Continual learning</strong> research, which tries to let
            models keep learning after training without forgetting what they
            already know.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'safety',
    body: (
      <>
        <p>
          Nobody knows yet how to guarantee that a model will always behave
          safely and do what we actually want. Models can be jailbroken, can
          hallucinate, and are hard to see inside, and the stakes rise as
          models get more capable and start taking actions on their own.
        </p>
        <p><strong>Current approaches.</strong></p>
        <ul>
          <li>
            <strong>Post-training</strong> with human feedback and written
            principles (like Constitutional AI) to teach models good behavior.
          </li>
          <li>
            <strong>Red-teaming and evals</strong> to find dangerous behavior
            before a model is released.
          </li>
          <li>
            <strong>Interpretability</strong> research to look inside models
            and catch problems like hidden goals or lying.
          </li>
          <li>
            <strong>Safety filters</strong> that check what goes into and comes
            out of a model and block harmful requests.
          </li>
          <li>
            <strong>Safety policies</strong> where companies commit to stronger
            protections as their models become more capable.
          </li>
        </ul>
      </>
    ),
  },
]
