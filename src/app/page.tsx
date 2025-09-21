import React from 'react'

const Home: React.FC = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <section className="max-w-3xl w-full bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="p-8 text-center">
          <h1 className="text-3xl font-bold mb-4">Welcome to SimplePay</h1>
          <p className="text-gray-600 mb-6">
            A simple and secure way to send and receive payments online.
          </p>
          <div className="flex justify-center gap-4">
            <a href="#get-started" className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
              Get Started
            </a>
            <a href="#learn-more" className="px-6 py-2 border border-gray-300 rounded-lg">
              Learn More
            </a>
          </div>
        </div>

        <div className="w-full">
          <img
            src="/rezo.jpeg"
            alt="SimplePay Illustration"
            className="w-full h-64 object-cover"
          />
        </div>
      </section>

      <footer className="mt-8 text-gray-500 text-sm">
        © {new Date().getFullYear()} SimplePay — All rights reserved
      </footer>
    </main>
  )
}

export default Home
