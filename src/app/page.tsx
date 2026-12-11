
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Cpu,
  Gauge,
  Layers3,
  LockKeyhole,
  Menu,
  MessageSquareText,
  PiggyBank,
  Repeat2,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "Smarter model selection",
    description:
      "Find cheaper AI models that deliver the quality your workload actually needs.",
  },
  {
    icon: Layers3,
    title: "Prompt caching",
    description:
      "Identify repeated context and discover opportunities to reduce input token costs.",
  },
  {
    icon: Zap,
    title: "Batch API savings",
    description:
      "Take advantage of lower batch pricing for requests that don't need an instant response.",
  },
  {
    icon: Repeat2,
    title: "Intelligent routing",
    description:
      "Route simple tasks to smaller models while keeping complex tasks on capable models.",
  },
  {
    icon: Gauge,
    title: "Real cost breakdown",
    description:
      "Understand your spending across models, workloads and optimization strategies.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent recommendations",
    description:
      "See the reasoning behind recommendations instead of trusting unexplained AI estimates.",
  },
];

const steps = [
  {
    number: "01",
    title: "Describe your workload",
    description:
      "Enter your current AI models, request volumes and token usage. Or simply describe everything in plain English.",
  },
  {
    number: "02",
    title: "Analyze your costs",
    description:
      "Our cost engine evaluates model alternatives, caching, batch pricing and intelligent routing.",
  },
  {
    number: "03",
    title: "Discover your savings",
    description:
      "Get a detailed report with recommendations, monthly savings and an annual cost projection.",
  },
];

const faqs = [
  {
    question: "What is an LLM Cost Optimizer?",
    answer:
      "It helps you understand your current LLM API spending and identify potential savings through cheaper suitable models and pricing optimizations.",
  },
  {
    question: "Is this tool free?",
    answer:
      "Yes. The cost analysis tool is designed to be free to use without requiring an account.",
  },
  {
    question: "Which AI providers are supported?",
    answer:
      "The optimizer is designed to support OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek and hosted open-weight models.",
  },
  {
    question: "Is my data stored?",
    answer:
      "Workload analysis can be performed without an account. If you choose to save a report, your email and report information are stored to provide that service. Public reports exclude personal contact information.",
  },
  {
    question: "How accurate are the savings estimates?",
    answer:
      "Estimates use published model pricing and documented optimization assumptions. Actual costs depend on your workload, usage patterns, provider pricing and model quality requirements.",
  },
];

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
        <TrendingDown size={21} strokeWidth={2.5} />
      </div>
      <span className="text-xl font-bold tracking-tight text-slate-950">
        token<span className="text-teal-600">wise</span>
      </span>
    </a>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo />

        <div className="hidden items-center gap-9 md:flex">
          <a href="#features" className="text-sm font-medium text-slate-600 hover:text-teal-700">
            Features
          </a>
          <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-teal-700">
            How it works
          </a>
          <a href="#faq" className="text-sm font-medium text-slate-600 hover:text-teal-700">
            FAQ
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#how-it-works"
            className="hidden text-sm font-semibold text-slate-700 sm:block"
          >
            Learn more
          </a>
          <a
            href="#get-started"
            className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
          >
            Start optimizing <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>
    </header>
  );
}

function DashboardPreview() {
  const bars = [
    { name: "Model downgrade", value: "$620", height: "85%" },
    { name: "Prompt caching", value: "$280", height: "48%" },
    { name: "Batch pricing", value: "$190", height: "32%" },
    { name: "Smart routing", value: "$140", height: "24%" },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-5 rounded-[40px] bg-teal-200/30 blur-3xl" />

      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-900/10 sm:p-7">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">
              OPTIMIZATION REPORT
            </p>
            <h3 className="mt-1 text-lg font-bold text-slate-950">
              Monthly cost overview
            </h3>
          </div>
          <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-700">
            Example data
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Current spend</p>
            <p className="mt-2 text-2xl font-bold text-slate-950">$2,400</p>
            <p className="mt-1 text-xs text-slate-500">Per month</p>
          </div>
          <div className="rounded-xl bg-teal-50 p-4">
            <p className="text-xs text-teal-700">Potential savings</p>
            <p className="mt-2 text-2xl font-bold text-teal-700">$1,230</p>
            <p className="mt-1 text-xs text-teal-700">51.25% reduction</p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-slate-100 p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-800">
              Savings opportunities
            </p>
            <span className="text-xs text-slate-400">Illustrative</span>
          </div>

          <div className="mt-5 space-y-4">
            {bars.map((bar) => (
              <div key={bar.name}>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="font-medium text-slate-600">{bar.name}</span>
                  <span className="font-semibold text-slate-900">{bar.value}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-teal-500"
                    style={{ width: bar.height }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-950 p-4 text-white">
          <div>
            <p className="text-xs text-slate-400">Potential annual savings</p>
            <p className="mt-1 text-2xl font-bold">$14,760</p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-500">
            <TrendingDown size={22} />
          </div>
        </div>

        <p className="mt-3 text-center text-[10px] text-slate-400">
          Illustrative figures only. Actual savings depend on workload and pricing.
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-gradient-to-b from-teal-50/70 via-white to-white">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-teal-100/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-4 py-2 shadow-sm">
              <Sparkles size={15} className="text-teal-600" />
              <span className="text-xs font-semibold text-teal-800">
                Smarter AI spending starts here
              </span>
            </div>

            <h1 className="max-w-xl text-5xl leading-[1.1] font-bold tracking-tight text-slate-950 sm:text-6xl lg:text-[66px]">
              Stop overpaying for{" "}
              <span className="text-teal-600">AI APIs.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-slate-600 sm:text-lg">
              Discover cheaper AI models, optimize token usage and reduce your
              LLM API bills. Get a clear picture of what you could save.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#get-started"
                className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-teal-600/20 transition hover:-translate-y-0.5 hover:bg-teal-700"
              >
                Calculate my savings <ArrowRight size={18} />
              </a>
              <a
                href="#how-it-works"
                className="rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-semibold text-slate-700 transition hover:border-teal-300"
              >
                See how it works
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-slate-500">
              <span className="flex items-center gap-2">
                <Check size={15} className="text-teal-600" /> Free to use
              </span>
              <span className="flex items-center gap-2">
                <Check size={15} className="text-teal-600" /> No login required
              </span>
              <span className="flex items-center gap-2">
                <Check size={15} className="text-teal-600" /> Transparent estimates
              </span>
            </div>
          </div>

          <DashboardPreview />
        </div>
      </section>

      {/* Providers */}
      <section className="border-y border-slate-100 py-9">
        <div className="mx-auto max-w-7xl px-5 text-center lg:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase">
            Designed for workloads across leading AI providers
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-x-10 gap-y-5 text-sm font-bold text-slate-500">
            <span>OpenAI</span>
            <span>ANTHROPIC</span>
            <span>Google Gemini</span>
            <span>Mistral</span>
            <span>DeepSeek</span>
            <span>Meta Llama</span>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold tracking-widest text-teal-700 uppercase">
            The problem
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Your AI bill is growing. It doesn't have to.
          </h2>
          <p className="mt-5 leading-7 text-slate-600">
            Not every request needs your most expensive model. Yet many teams
            pay premium prices for tasks that cheaper models can handle.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: PiggyBank,
              title: "Expensive models everywhere",
              description:
                "Simple extraction and classification tasks often consume expensive frontier model tokens.",
            },
            {
              icon: MessageSquareText,
              title: "Repeated tokens",
              description:
                "Large system prompts and shared context can create unnecessary repeated input costs.",
            },
            {
              icon: TrendingDown,
              title: "Missed savings",
              description:
                "Teams overlook caching, batch discounts and intelligent model routing opportunities.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Icon size={23} />
                </div>
                <h3 className="mt-6 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-teal-700 uppercase">
              What you get
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Every opportunity to spend smarter.
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              Understand your AI spending and explore practical ways to
              optimize it without blindly sacrificing quality.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-teal-200 hover:shadow-lg"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 font-bold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest text-teal-700 uppercase">
            Simple process
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            From AI spending to smarter savings.
          </h2>
          <p className="mt-5 leading-7 text-slate-600">
            No complicated setup. No account required. Just understand your
            workload and discover opportunities.
          </p>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="relative">
              <span className="text-5xl font-bold text-teal-100">
                {step.number}
              </span>
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-500">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="get-started" className="px-5 pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-slate-950 px-7 py-16 text-center sm:px-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-500 text-white">
            <Sparkles size={24} />
          </div>
          <h2 className="mx-auto mt-7 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your next AI bill could be a lot smaller.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">
            Understand your current spending and discover smarter ways to use
            AI models.
          </p>
          <a
            href="#how-it-works"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-teal-500 px-7 py-4 text-sm font-bold text-white transition hover:bg-teal-400"
          >
            Start optimizing for free <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-slate-100 py-24">
        <div className="mx-auto max-w-3xl px-5">
          <div className="text-center">
            <span className="text-xs font-bold tracking-widest text-teal-700 uppercase">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-950">
              Frequently asked questions
            </h2>
          </div>

          <div className="mt-12 divide-y divide-slate-200">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group py-6" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold text-slate-900">
                  {faq.question}
                  <ChevronDown
                    size={19}
                    className="shrink-0 text-slate-400 transition group-open:rotate-180"
                  />
                </summary>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-9 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <Logo />
            <p className="mt-3 text-xs text-slate-500">
              Make every AI token count.
            </p>
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} TokenWise. Built for smarter AI spending.
          </p>
        </div>
      </footer>
    </main>
  );
}
