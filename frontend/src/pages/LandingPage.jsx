import React, { Suspense, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ShieldAlert,
  Code2,
  Cpu,
  Zap,
  Search,
  LayoutDashboard,
  Menu,
  X,
  ArrowRight,
  Terminal,
  FileCode2,
  FileText,
} from 'lucide-react';
import { motion } from 'framer-motion';

// Dynamically import the WebGL colorful tubes animation
const TubesBackground = React.lazy(() => import('../components/TubesBackground'));

const ANALYZER_CONNECTIONS = [
  {
    id: 'javascript',
    name: 'JavaScript',
    engine: 'ESLint + Escomplex',
    badge: '.js',
    snippet: `const secret = "db_admin_123";\nfunction analyze(input) {\n  eval(input); // JS-EVAL\n}`,
  },
  {
    id: 'python',
    name: 'Python',
    engine: 'Pylint + Radon',
    badge: '.py',
    snippet: `def process(data=[]):\n  try:\n    print(data) # PY-PRINT\n  except:\n    pass # PY-BARE-EXCEPT`,
  },
  {
    id: 'java',
    name: 'Java',
    engine: 'Checkstyle + AST',
    badge: '.java',
    snippet: `public class Core {\n  public void init() {\n    String name = null;\n    name.trim(); // JAVA-NULL\n  }\n}`,
  },
  {
    id: 'complexity',
    name: 'Complexity',
    engine: 'Cyclomatic & LOC',
    badge: 'AST',
    snippet: `// Metrics computed per scan:\n// • Cyclomatic Complexity\n// • Lines of Code & Comment Ratio\n// • Classes & Function Density`,
  },
  {
    id: 'reports',
    name: 'PDF Reports',
    engine: 'Chart & Issue Export',
    badge: 'PDF',
    snippet: `// Exportable diagnostic summary:\n// • Quality Score (0–100)\n// • Severity & Category Charts\n// • Line-by-line Fix Suggestions`,
  },
];

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeAnalyzer, setActiveAnalyzer] = useState('javascript');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const selectedAnalyzer =
    ANALYZER_CONNECTIONS.find((a) => a.id === activeAnalyzer) || ANALYZER_CONNECTIONS[0];

  return (
    <div className="min-h-screen bg-[#000000] text-[#ffffff] font-sans selection:bg-[#22c55e]/30 selection:text-white">
      {/* Navbar */}
      <nav
        className={`fixed top-0 w-full z-50 transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-[#000000]/95 backdrop-blur-md border-[#262626]'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#1a1a1a] border border-[#262626] flex items-center justify-center p-1">
              <img src="/logo.svg" alt="CodeInsight" className="w-full h-full object-contain" />
            </div>
            <span className="font-bold text-[1rem] tracking-[-0.01em] text-[#ffffff]">
              CodeInsight
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-[0.875rem] font-medium text-[#a3a3a3]">
            <a href="#features" className="hover:text-[#ffffff] transition-colors">
              Diagnostics
            </a>
            <a href="#languages" className="hover:text-[#ffffff] transition-colors">
              Analyzers
            </a>
            <a href="#how-it-works" className="hover:text-[#ffffff] transition-colors">
              Pipeline
            </a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className="text-[0.875rem] font-medium text-[#a3a3a3] hover:text-[#ffffff] px-3 py-2 transition-colors"
            >
              Sign in
            </Link>
            <Link to="/signup" className="btn-primary">
              Get Started
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <Link to="/signup" className="btn-primary px-4 py-1.5 text-[0.8rem]">
              Get Started
            </Link>
            <button
              className="text-[#ffffff] p-2 rounded-lg hover:bg-[#1a1a1a]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-x-0 top-16 bg-[#000000] border-b border-[#262626] p-6 flex flex-col gap-4 z-50">
            <a
              href="#features"
              className="text-[#ffffff] text-[0.875rem] font-medium py-1"
              onClick={() => setMobileMenuOpen(false)}
            >
              Diagnostics
            </a>
            <a
              href="#languages"
              className="text-[#ffffff] text-[0.875rem] font-medium py-1"
              onClick={() => setMobileMenuOpen(false)}
            >
              Analyzers
            </a>
            <a
              href="#how-it-works"
              className="text-[#ffffff] text-[0.875rem] font-medium py-1"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pipeline
            </a>
            <div className="flex flex-col gap-2.5 pt-4 border-t border-[#262626]">
              <Link
                to="/login"
                className="btn-secondary w-full justify-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign in
              </Link>
              <Link
                to="/signup"
                className="btn-primary w-full justify-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section with Colorful WebGL Tubes Animation */}
      <section className="relative w-full min-h-screen flex items-center pt-24 pb-16 md:py-24 overflow-hidden">
        {/* 3D Colorful Tubes Background */}
        <Suspense fallback={<div className="absolute inset-0 bg-[#000000]" />}>
          <TubesBackground />
        </Suspense>

        {/* Subtle bottom fade into #000000 canvas */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#000000] to-transparent pointer-events-none z-[1]" />

        {/* Hero Content Overlay */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-12 pointer-events-none">
          <div className="flex-1 text-center lg:text-left pointer-events-auto max-w-2xl">
            <div className="status-badge mb-6 sm:mb-8">
              <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
              <span>All systems normal • Engine ready</span>
            </div>

            <h1 className="text-[2.5rem] sm:text-[3.5rem] lg:text-[4rem] font-bold tracking-[-0.02em] text-[#ffffff] leading-[1.1] mb-6">
              Find the problems.
              <br />
              Before production.
            </h1>

            <p className="text-[1.125rem] sm:text-[1.25rem] text-[#a3a3a3] leading-[1.5] mb-8 sm:mb-10 max-w-xl mx-auto lg:mx-0">
              Analyze JavaScript, Python, and Java code for security risks, bugs, code smells,
              and complexity—in seconds.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 justify-center lg:justify-start">
              <Link to="/upload" className="btn-primary px-7 py-3">
                <Search className="w-4 h-4" />
                Analyze Your Code
              </Link>
              <Link to="/dashboard" className="btn-secondary px-7 py-3">
                <LayoutDashboard className="w-4 h-4" />
                Explore Dashboard
              </Link>
            </div>
          </div>

          {/* Right Floating Diagnostic Card (Outerbase surface + border) */}
          <div className="hidden lg:block w-[390px] pointer-events-auto">
            <div className="bg-[#1a1a1a]/90 backdrop-blur-md border border-[#404040] p-6 rounded-xl relative overflow-hidden animate-float">
              <div className="scanner-line" />

              <div className="flex justify-between items-center mb-6">
                <span className="font-mono text-[0.75rem] tracking-wider text-[#a3a3a3] uppercase">
                  Live Diagnostic
                </span>
                <span className="status-badge py-0.5 px-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                  Active
                </span>
              </div>

              <div className="mb-6">
                <div className="flex justify-between text-[0.875rem] mb-2">
                  <span className="text-[#ffffff] font-medium">Analysis Progress</span>
                  <span className="font-mono text-[#22c55e]">82%</span>
                </div>
                <div className="w-full h-2 bg-[#242424] rounded-full overflow-hidden">
                  <div className="h-full bg-[#22c55e] w-[82%] rounded-full" />
                </div>
              </div>

              <div className="space-y-3 text-[0.875rem]">
                <div className="flex justify-between items-center border-b border-[#262626] pb-2.5">
                  <span className="text-[#ffffff] flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-[#ef4444]" /> Critical
                  </span>
                  <span className="font-mono text-[#ef4444]">01</span>
                </div>
                <div className="flex justify-between items-center border-b border-[#262626] pb-2.5">
                  <span className="text-[#ffffff] flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[#eab308]" /> Warnings
                  </span>
                  <span className="font-mono text-[#eab308]">04</span>
                </div>
                <div className="flex justify-between items-center border-b border-[#262626] pb-2.5">
                  <span className="text-[#ffffff] flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-[#a3a3a3]" /> Code Smells
                  </span>
                  <span className="font-mono text-[#ffffff]">07</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#262626] flex justify-between items-center">
                <span className="text-[0.875rem] text-[#a3a3a3]">Quality Score</span>
                <span className="font-mono text-3xl font-bold text-[#22c55e]">82</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Security & Diagnostics Grid (Outerbase pattern) */}
      <section id="features" className="py-24 px-4 sm:px-6 border-t border-[#262626] bg-[#000000]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16 max-w-2xl"
          >
            <h2 className="text-[2.25rem] sm:text-[3rem] font-bold tracking-[-0.02em] leading-[1.15] text-[#ffffff] mb-4">
              Secure at any scale.
            </h2>
            <p className="text-[1.125rem] sm:text-[1.25rem] text-[#a3a3a3] leading-[1.5]">
              Deep static analysis across security, reliability, performance, and complexity.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 border border-[#262626] rounded-xl bg-[#000000]">
              <ShieldAlert className="w-6 h-6 text-[#ffffff] mb-4" />
              <h3 className="text-[0.875rem] font-medium text-[#ffffff] mb-2">Security</h3>
              <p className="text-[1rem] text-[#a3a3a3] leading-[1.6]">
                Detect hardcoded secrets, eval() sinks, and unsafe patterns before merge.
              </p>
            </div>

            <div className="p-6 border border-[#262626] rounded-xl bg-[#000000]">
              <Activity className="w-6 h-6 text-[#ffffff] mb-4" />
              <h3 className="text-[0.875rem] font-medium text-[#ffffff] mb-2">Bug Detection</h3>
              <p className="text-[1rem] text-[#a3a3a3] leading-[1.6]">
                Catch null dereferences, empty exception handlers, and unreachable branches.
              </p>
            </div>

            <div className="p-6 border border-[#262626] rounded-xl bg-[#000000]">
              <Zap className="w-6 h-6 text-[#ffffff] mb-4" />
              <h3 className="text-[0.875rem] font-medium text-[#ffffff] mb-2">Performance</h3>
              <p className="text-[1rem] text-[#a3a3a3] leading-[1.6]">
                Surface inefficient loops, memory leaks, and redundant computations early.
              </p>
            </div>

            <div className="p-6 border border-[#262626] rounded-xl bg-[#000000]">
              <Cpu className="w-6 h-6 text-[#ffffff] mb-4" />
              <h3 className="text-[0.875rem] font-medium text-[#ffffff] mb-2">Complexity</h3>
              <p className="text-[1rem] text-[#a3a3a3] leading-[1.6]">
                Measure cyclomatic complexity, method length, and comment-to-code ratio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Analyzer & Language Connection Grid (Outerbase pattern) */}
      <section id="languages" className="py-24 px-4 sm:px-6 border-t border-[#262626] bg-[#000000]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 max-w-2xl">
            <h2 className="text-[2.25rem] sm:text-[3rem] font-bold tracking-[-0.02em] leading-[1.15] text-[#ffffff] mb-4">
              Bring your own codebase.
            </h2>
            <p className="text-[1.125rem] sm:text-[1.25rem] text-[#a3a3a3] leading-[1.5]">
              Native AST and linter pipelines for JavaScript, Python, and Java.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
            {ANALYZER_CONNECTIONS.map((item) => {
              const isActive = activeAnalyzer === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveAnalyzer(item.id)}
                  className={`text-left p-5 rounded-xl border transition-colors flex flex-col justify-between min-h-[130px] ${
                    isActive
                      ? 'bg-[#242424] border-[#404040] text-[#ffffff]'
                      : 'bg-[#1a1a1a] border-[#262626] text-[#a3a3a3] hover:border-[#404040] hover:text-[#ffffff]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-4">
                    <span className="font-mono text-[0.75rem] px-2 py-0.5 rounded bg-[#000000] border border-[#262626] text-[#ffffff]">
                      {item.badge}
                    </span>
                    {isActive && <ArrowRight className="w-4 h-4 text-[#22c55e]" />}
                  </div>
                  <div>
                    <div className="text-[0.875rem] font-medium text-[#ffffff]">{item.name}</div>
                    <div className="text-[0.75rem] text-[#a3a3a3] mt-0.5">{item.engine}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Analyzer Preview Panel */}
          <div className="bg-[#1a1a1a] border border-[#404040] rounded-xl overflow-hidden">
            <div className="px-5 py-3 border-b border-[#262626] flex items-center justify-between">
              <span className="text-[0.875rem] font-medium text-[#ffffff]">
                {selectedAnalyzer.name} — {selectedAnalyzer.engine}
              </span>
              <Link
                to="/upload"
                className="text-[0.75rem] text-[#22c55e] hover:underline flex items-center gap-1"
              >
                Run in Editor <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="p-5 overflow-x-auto bg-[#000000]">
              <pre className="font-mono text-[0.875rem] text-[#a3a3a3] leading-relaxed">
                {selectedAnalyzer.snippet}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Pipeline Section */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 border-t border-[#262626] bg-[#000000]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 max-w-2xl">
            <h2 className="text-[2.25rem] sm:text-[3rem] font-bold tracking-[-0.02em] leading-[1.15] text-[#ffffff] mb-4">
              What will you discover?
            </h2>
            <p className="text-[1.125rem] sm:text-[1.25rem] text-[#a3a3a3] leading-[1.5]">
              Three steps from raw source code to actionable diagnostic reports.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border border-[#262626] rounded-xl bg-[#1a1a1a]">
              <FileCode2 className="w-6 h-6 text-[#ffffff] mb-4" />
              <h3 className="text-[0.875rem] font-medium text-[#ffffff] mb-2">1. Input Source</h3>
              <p className="text-[1rem] text-[#a3a3a3] leading-[1.6]">
                Paste code into the Monaco editor or upload `.js`, `.py`, and `.java` files.
              </p>
            </div>

            <div className="p-6 border border-[#262626] rounded-xl bg-[#1a1a1a]">
              <Activity className="w-6 h-6 text-[#22c55e] mb-4" />
              <h3 className="text-[0.875rem] font-medium text-[#ffffff] mb-2">
                2. Execute Analyzers
              </h3>
              <p className="text-[1rem] text-[#a3a3a3] leading-[1.6]">
                CodeInsight runs native linters and complexity engines against your AST.
              </p>
            </div>

            <div className="p-6 border border-[#262626] rounded-xl bg-[#1a1a1a]">
              <FileText className="w-6 h-6 text-[#ffffff] mb-4" />
              <h3 className="text-[0.875rem] font-medium text-[#ffffff] mb-2">
                3. Inspect & Export
              </h3>
              <p className="text-[1rem] text-[#a3a3a3] leading-[1.6]">
                Review severity charts, line-level fix suggestions, and export PDF reports.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 sm:px-6 border-t border-[#262626] text-center bg-[#000000]">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-[2.25rem] sm:text-[3rem] font-bold tracking-[-0.02em] leading-[1.15] text-[#ffffff] mb-4">
            Ready to inspect your code?
          </h2>
          <p className="text-[1.125rem] text-[#a3a3a3] leading-[1.5] mb-8">
            Create an account to save scan history and generate shareable PDF diagnostics.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/signup" className="btn-primary px-8 py-3">
              Get Started Now
            </Link>
            <Link to="/login" className="btn-secondary px-7 py-3">
              Sign in
            </Link>
          </div>
        </div>
      </section>

      {/* Outerbase Multi-Column Footer */}
      <footer className="border-t border-[#262626] bg-[#000000] py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#1a1a1a] border border-[#262626] flex items-center justify-center p-1">
                <img src="/logo.svg" alt="CodeInsight" className="w-full h-full object-contain" />
              </div>
              <span className="font-bold text-[#ffffff]">CodeInsight</span>
            </div>
            <div className="status-badge">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
              <span>All systems normal</span>
            </div>
            <p className="text-[0.75rem] text-[#a3a3a3]">
              © {new Date().getFullYear()} CodeInsight Platform
            </p>
          </div>

          <div>
            <h4 className="text-[0.875rem] font-medium text-[#ffffff] mb-3">Product</h4>
            <ul className="space-y-2 text-[0.875rem] text-[#a3a3a3]">
              <li>
                <a href="#features" className="hover:text-[#ffffff] transition-colors">
                  Diagnostics
                </a>
              </li>
              <li>
                <a href="#languages" className="hover:text-[#ffffff] transition-colors">
                  Analyzers
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#ffffff] transition-colors">
                  Pipeline
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[0.875rem] font-medium text-[#ffffff] mb-3">Workspace</h4>
            <ul className="space-y-2 text-[0.875rem] text-[#a3a3a3]">
              <li>
                <Link to="/dashboard" className="hover:text-[#ffffff] transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/upload" className="hover:text-[#ffffff] transition-colors">
                  New Scan
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-[#ffffff] transition-colors">
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[0.875rem] font-medium text-[#ffffff] mb-3">Account</h4>
            <ul className="space-y-2 text-[0.875rem] text-[#a3a3a3]">
              <li>
                <Link to="/login" className="hover:text-[#ffffff] transition-colors">
                  Sign in
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-[#ffffff] transition-colors">
                  Create account
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
