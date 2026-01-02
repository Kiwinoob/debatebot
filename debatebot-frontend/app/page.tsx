import Link from "next/link";
import TopicInput from "@/app/components/topic-input";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-900">
              🎭 DebateBot Arena
            </h1>
            <Link
              href="/history"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              View Past Debates
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            AI vs AI Debate Platform
          </h2>
          <p className="text-xl text-gray-600">
            Watch two AI personalities debate any topic in real-time
          </p>
        </div>

        {/* Topic Input */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h3 className="text-2xl font-semibold mb-6 text-center">
            Start a New Debate
          </h3>
          <TopicInput />
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="text-3xl mb-3">🤖</div>
            <h4 className="font-semibold text-lg mb-2">Dual AI Personas</h4>
            <p className="text-gray-600 text-sm">
              Pragmatist vs Idealist - two distinct reasoning styles
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="text-3xl mb-3">⚡</div>
            <h4 className="font-semibold text-lg mb-2">Real-Time Debate</h4>
            <p className="text-gray-600 text-sm">
              Watch arguments unfold live with WebSocket streaming
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="text-3xl mb-3">🗳️</div>
            <h4 className="font-semibold text-lg mb-2">Vote & Engage</h4>
            <p className="text-gray-600 text-sm">
              Cast your vote for the most convincing argument
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
