import { Link } from "react-router-dom";
import Header from "../components/Header";

export default function Homepage() {
  return (
    <div className="min-h-screen bg-care-green-light">
      <Header />

      {/* Main Content */}
      <main className="px-4 md:px-8 py-8 md:py-16">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 md:space-y-8 text-center lg:text-left">
            {/* Hero Title */}
            <h1
              className="font-jockey text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-tight"
              style={{
                background:
                  "radial-gradient(50% 50% at 50% 50%, #170B58 0%, #548BE3 50%, #AEB6D8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Find Your Perfect
              <br />
              <span className="font-jockey">Volunteering Opportunity</span>
            </h1>

            {/* Description */}
            <p className="font-jockey text-base md:text-lg lg:text-xl text-gray-700 max-w-md mx-auto lg:mx-0">
              AI matches you with NGOs and online volunteering roles based on
              your skills, interests, and availability. Make a difference while
              growing your impact.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/volunteer-signup"
                className="bg-gradient-to-r from-green-400 to-care-blue-light rounded-lg px-6 md:px-8 py-3 font-inter text-lg md:text-xl font-semibold text-black hover:opacity-90 transition-opacity text-center"
              >
                Get Started
              </Link>
              <Link
                to="/learn-more"
                className="bg-white bg-opacity-70 rounded-lg px-6 md:px-8 py-3 font-inter text-lg md:text-xl font-semibold text-care-blue-accent hover:bg-opacity-80 transition-colors text-center"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Right side - empty space for balance */}
          <div className="hidden lg:block">
            {/* This space balances the layout on desktop */}
          </div>
        </div>

        {/* Why Choose Care Crew Section */}
        <section className="max-w-7xl mx-auto mt-16 md:mt-24">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-jersey text-2xl md:text-3xl lg:text-4xl font-normal text-black mb-4 md:mb-6">
              Why Choose Care Crew ?
            </h2>
            <p className="font-inter text-lg md:text-xl lg:text-2xl font-bold text-black max-w-4xl mx-auto px-4">
              Our platform combines cutting-edge technology with human
              compassion to create meaningful connections.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* AI-Powered Matching */}
            <div className="bg-care-gray-light p-6 md:p-8 rounded-lg flex flex-col items-center text-center space-y-4 min-h-[280px]">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-gray-300 rounded-lg flex items-center justify-center flex-shrink-0">
                {/* AI Icon */}
                <svg
                  className="w-6 h-6 md:w-8 md:h-8 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="font-inter text-lg md:text-xl font-bold text-black mb-2">
                  AI-Powered Matching
                </h3>
                <p className="font-inter text-sm font-bold text-black">
                  Smart algorithms match you with perfect opportunities based on
                  skills and interests
                </p>
              </div>
            </div>

            {/* Earn Badges & Rewards */}
            <div className="bg-care-gray-light p-6 md:p-8 rounded-lg flex flex-col items-center text-center space-y-4 min-h-[280px]">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-gray-300 rounded-lg flex items-center justify-center flex-shrink-0">
                {/* Badge Icon */}
                <svg
                  className="w-6 h-6 md:w-8 md:h-8 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="font-inter text-lg md:text-xl font-bold text-black mb-2">
                  Earn Badges & Rewards
                </h3>
                <p className="font-inter text-sm font-bold text-black">
                  Unlock achievements and climb the leaderboard as you make an
                  impact
                </p>
              </div>
            </div>

            {/* Track Your Impact */}
            <div className="bg-care-gray-light p-6 md:p-8 rounded-lg flex flex-col items-center text-center space-y-4 min-h-[280px] sm:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-gray-300 rounded-lg flex items-center justify-center flex-shrink-0">
                {/* Chart Icon */}
                <svg
                  className="w-6 h-6 md:w-8 md:h-8 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="font-inter text-lg md:text-xl font-bold text-black mb-2">
                  Track Your Impact
                </h3>
                <p className="font-inter text-sm font-semibold text-black">
                  See real-time statistics of your contributions and community
                  growth
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
