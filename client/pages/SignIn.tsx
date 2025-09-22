import Header from "../components/Header";

export default function SignIn() {
  return (
    <div className="min-h-screen bg-care-green-light">
      <Header />

      <main className="max-w-md mx-auto px-8 py-24">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="font-inter text-2xl font-bold text-center text-black mb-8">
            Sign In to Care Crew
          </h1>

          <form className="space-y-6">
            <div>
              <label className="block font-inter text-sm font-medium text-black mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-care-blue-light focus:border-transparent"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block font-inter text-sm font-medium text-black mb-2">
                Password
              </label>
              <input
                type="password"
                className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-care-blue-light focus:border-transparent"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-care-purple text-white font-inter text-lg font-medium py-3 rounded-lg hover:bg-opacity-90 transition-colors"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="font-inter text-sm text-gray-600">
              Don't have an account?{" "}
              <a
                href="/volunteer-signup"
                className="text-care-blue-light hover:underline"
              >
                Join as a volunteer
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
