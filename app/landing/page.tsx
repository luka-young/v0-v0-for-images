import { Button } from "@/components/ui/button"
import { ArrowRight, Upload, Sparkles, Palette, Share2, BookOpen, Presentation, Lightbulb } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F5F1E8]">
      {/* Header */}
      <header className="border-b border-[#4A5568]/10 bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/logos/opengamma-logo.png" alt="OpenGamma" width={40} height={40} className="w-10 h-10" />
            <span className="text-2xl font-bold text-[#4A5568]">OpenGamma</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-[#4A5568] hover:text-[#4A90C8] transition-colors">
              Features
            </Link>
            <Link href="#use-cases" className="text-[#4A5568] hover:text-[#4A90C8] transition-colors">
              Use Cases
            </Link>
            <Link href="/editor" className="text-[#4A5568] hover:text-[#4A90C8] transition-colors">
              Editor
            </Link>
          </nav>
          <Link href="/editor">
            <Button className="bg-[#4A90C8] hover:bg-[#3A7FB8] text-white">Try OpenGamma</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-6xl md:text-7xl font-bold text-[#4A5568] mb-6 text-balance">Present Anything</h1>
        <p className="text-xl md:text-2xl text-[#4A5568]/80 mb-8 max-w-3xl mx-auto leading-relaxed">
          Your AI-powered presentation partner, grounded in the information you trust, built with the latest AI models.
        </p>
        <Link href="/editor">
          <Button size="lg" className="bg-[#4A90C8] hover:bg-[#3A7FB8] text-white text-lg px-8 py-6 h-auto">
            Try OpenGamma
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-[#4A5568] text-center mb-16">Your AI-Powered Presentation Partner</h2>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Feature 1 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#4A5568]/10">
            <div className="w-16 h-16 bg-[#4A90C8]/10 rounded-xl flex items-center justify-center mb-6">
              <Upload className="w-8 h-8 text-[#4A90C8]" />
            </div>
            <h3 className="text-2xl font-bold text-[#4A5568] mb-4">Upload your sources</h3>
            <p className="text-[#4A5568]/80 leading-relaxed">
              Upload PDFs, documents, images, or paste your content directly. OpenGamma will analyze and transform your
              information into stunning presentations with AI-powered design suggestions.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#4A5568]/10">
            <div className="w-16 h-16 bg-[#4A90C8]/10 rounded-xl flex items-center justify-center mb-6">
              <Sparkles className="w-8 h-8 text-[#4A90C8]" />
            </div>
            <h3 className="text-2xl font-bold text-[#4A5568] mb-4">Instant slide generation</h3>
            <p className="text-[#4A5568]/80 leading-relaxed">
              With all of your sources in place, OpenGamma gets to work and becomes a personalized AI expert, creating
              professional slides that capture your key messages perfectly.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#4A5568]/10">
            <div className="w-16 h-16 bg-[#4A90C8]/10 rounded-xl flex items-center justify-center mb-6">
              <Palette className="w-8 h-8 text-[#4A90C8]" />
            </div>
            <h3 className="text-2xl font-bold text-[#4A5568] mb-4">Visual editing made easy</h3>
            <p className="text-[#4A5568]/80 leading-relaxed">
              Fine-tune every element with our intuitive visual editor. Drag, resize, and style elements directly on the
              canvas. Change colors, fonts, and layouts with simple clicks.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#4A5568]/10">
            <div className="w-16 h-16 bg-[#4A90C8]/10 rounded-xl flex items-center justify-center mb-6">
              <Share2 className="w-8 h-8 text-[#4A90C8]" />
            </div>
            <h3 className="text-2xl font-bold text-[#4A5568] mb-4">Export and share</h3>
            <p className="text-[#4A5568]/80 leading-relaxed">
              Export your presentations as HTML, PDF, or PowerPoint. Share them online with a single link or download
              for offline presentations. Your slides, your way.
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="w-16 h-16 bg-[#4A90C8]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-[#4A90C8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-[#4A5568] mb-4">
            We value your privacy and do not use your personal data to train OpenGamma.
          </h2>
          <p className="text-[#4A5568]/80 leading-relaxed">
            OpenGamma does not use your personal data, including your source uploads, queries, and the responses from
            the model for training.
          </p>
        </div>
      </section>

      {/* Use Cases Section */}
      <section id="use-cases" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-[#4A5568] text-center mb-16">How people are using OpenGamma</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Use Case 1 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#4A5568]/10">
            <div className="w-12 h-12 bg-[#4A90C8]/10 rounded-lg flex items-center justify-center mb-6">
              <BookOpen className="w-6 h-6 text-[#4A90C8]" />
            </div>
            <h3 className="text-xl font-bold text-[#4A5568] mb-3">Power study</h3>
            <p className="text-[#4A5568]/80 mb-4 leading-relaxed">
              Upload lecture recordings, textbook chapters, and research papers. Create engaging study presentations
              that help you learn faster and retain more.
            </p>
            <p className="text-[#4A90C8] font-semibold">Learn faster and deeper.</p>
          </div>

          {/* Use Case 2 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#4A5568]/10">
            <div className="w-12 h-12 bg-[#4A90C8]/10 rounded-lg flex items-center justify-center mb-6">
              <Presentation className="w-6 h-6 text-[#4A90C8]" />
            </div>
            <h3 className="text-xl font-bold text-[#4A5568] mb-3">Organize your thinking</h3>
            <p className="text-[#4A5568]/80 mb-4 leading-relaxed">
              Upload your source material and let OpenGamma create a polished presentation outline, complete with key
              talking points and supporting evidence.
            </p>
            <p className="text-[#4A90C8] font-semibold">Present with confidence.</p>
          </div>

          {/* Use Case 3 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#4A5568]/10">
            <div className="w-12 h-12 bg-[#4A90C8]/10 rounded-lg flex items-center justify-center mb-6">
              <Lightbulb className="w-6 h-6 text-[#4A90C8]" />
            </div>
            <h3 className="text-xl font-bold text-[#4A5568] mb-3">Spark new ideas</h3>
            <p className="text-[#4A5568]/80 mb-4 leading-relaxed">
              Upload brainstorming notes, market research, and competitor analysis. Create compelling pitch decks that
              showcase your vision and win stakeholders.
            </p>
            <p className="text-[#4A90C8] font-semibold">Unlock your creative potential.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-[#4A5568] text-center mb-16">What people are saying</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#F5F1E8] rounded-xl p-8 border border-[#4A5568]/10">
              <p className="text-[#4A5568] mb-6 leading-relaxed">
                "OpenGamma is a glimpse into AI's future in the workplace"
              </p>
              <p className="text-[#4A5568]/60 font-semibold">Tech Review</p>
            </div>

            <div className="bg-[#F5F1E8] rounded-xl p-8 border border-[#4A5568]/10">
              <p className="text-[#4A5568] mb-6 leading-relaxed">
                "It's one of the most compelling and completely flabbergasting demonstrations of AI's potential yet."
              </p>
              <p className="text-[#4A5568]/60 font-semibold">Business Insider</p>
            </div>

            <div className="bg-[#F5F1E8] rounded-xl p-8 border border-[#4A5568]/10">
              <p className="text-[#4A5568] mb-6 leading-relaxed">
                "OpenGamma is a beautiful way to walk through information space"
              </p>
              <p className="text-[#4A5568]/60 font-semibold">Design Weekly</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-[#4A5568] mb-6">Ready to transform your presentations?</h2>
        <p className="text-xl text-[#4A5568]/80 mb-8">
          Start creating stunning slides with AI-powered assistance today.
        </p>
        <Link href="/editor">
          <Button size="lg" className="bg-[#4A90C8] hover:bg-[#3A7FB8] text-white text-lg px-8 py-6 h-auto">
            Get Started Free
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#4A5568]/10 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Image src="/logos/opengamma-logo.png" alt="OpenGamma" width={32} height={32} className="w-8 h-8" />
              <span className="text-lg font-bold text-[#4A5568]">OpenGamma</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-[#4A5568]/60">
              <Link href="#" className="hover:text-[#4A90C8] transition-colors">
                Privacy
              </Link>
              <Link href="#" className="hover:text-[#4A90C8] transition-colors">
                Terms
              </Link>
              <Link href="#" className="hover:text-[#4A90C8] transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
