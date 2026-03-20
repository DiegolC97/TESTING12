import Link from 'next/link'

export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-teal-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-block mb-8 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200 transition-colors"
          >
            ← Back to Home
          </Link>
          
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-8">
            About TESTEST
          </h1>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              This is a modern Next.js application bootstrapped with the latest
              technologies and best practices. The project is configured with:
            </p>
            
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-6">
              <li>Next.js 14 with App Router</li>
              <li>TypeScript for type safety</li>
              <li>Tailwind CSS for styling</li>
              <li>ESLint and Prettier for code quality</li>
              <li>Optimized configuration for production</li>
            </ul>
            
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              The project structure follows modern React and Next.js conventions,
              making it easy to scale and maintain as your application grows.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                Features
              </h2>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>• Server-side rendering</li>
                <li>• Static site generation</li>
                <li>• API routes</li>
                <li>• Image optimization</li>
                <li>• Font optimization</li>
              </ul>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                Developer Tools
              </h2>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>• Hot module replacement</li>
                <li>• TypeScript support</li>
                <li>• ESLint integration</li>
                <li>• Prettier formatting</li>
                <li>• Path aliases (@/*)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}