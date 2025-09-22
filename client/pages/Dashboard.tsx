import Header from "../components/Header";

export default function Dashboard() {
  const statsCards = [
    {
      title: "HOURS COMPLETED",
      value: "0",
      bgColor: "bg-care-gray-lightest",
    },
    {
      title: "BADGES EARNED",
      value: "0",
      bgColor: "bg-care-gray-lightest",
    },
    {
      title: "CURRENT RANK",
      value: "Beginner",
      bgColor: "bg-care-gray-lighter",
    },
    {
      title: "TOTAL POINTS",
      value: "0",
      bgColor: "bg-gray-100",
    },
  ];

  const filterTabs = ["OPPORTUNITIES", "BADGES", "ACTIVITY", "LEADER BOARD"];

  const opportunityTags = [
    { label: "Online", active: true },
    { label: "In-Person", active: false },
    { label: "Weekends Only", active: false, opacity: true },
    { label: "High Impact", active: true },
    { label: "New NGO", active: false },
  ];

  return (
    <div className="min-h-screen bg-care-green-light">
      <Header />

      <main className="max-w-7xl mx-auto px-8 py-12">
        {/* Dashboard Header */}
        <div className="text-center mb-12">
          <h1 className="font-inter text-4xl font-semibold text-black mb-8">
            DASHBOARD
          </h1>

          <div className="max-w-2xl mx-auto">
            <h2 className="font-inter text-4xl font-bold text-black mb-4">
              Welcome back !
            </h2>
            <p className="font-inter text-lg font-bold text-black">
              Ready to make an impact today? Here's what's waiting for you.
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {statsCards.map((card, index) => (
            <div key={index} className={`${card.bgColor} p-6 rounded-lg`}>
              <div className="text-center">
                <div className="h-24 flex items-center justify-center">
                  {/* Placeholder for card content */}
                  <div className="text-2xl font-bold text-gray-400">
                    {card.value}
                  </div>
                </div>
                <p className="font-inter text-xs font-normal text-black mt-4">
                  {card.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="mb-8">
          <div className="bg-care-green-form h-9 rounded-lg flex">
            {filterTabs.map((tab, index) => (
              <div
                key={tab}
                className="flex-1 flex items-center justify-center"
              >
                <button className="font-inter text-xs font-semibold text-black py-2 px-4 hover:bg-white hover:bg-opacity-20 rounded transition-colors">
                  {tab}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* AI-Recommended Opportunities */}
        <section>
          <div className="mb-6">
            <h3 className="font-inter text-base font-semibold text-black mb-2">
              AI-Recommended Opportunities
            </h3>
            <p className="font-inter text-xs font-semibold text-black">
              Personalized matches based on your skills, interests and
              availability
            </p>
          </div>

          {/* Opportunity Filter Tags */}
          <div className="flex flex-wrap gap-3 mb-8">
            {opportunityTags.map((tag) => (
              <span
                key={tag.label}
                className={`px-4 py-2 rounded font-inter text-xs font-semibold text-black ${
                  tag.active ? "bg-care-green-form" : "bg-care-green-form"
                } ${tag.opacity ? "opacity-70" : ""}`}
              >
                {tag.label}
              </span>
            ))}
          </div>

          {/* Opportunities List Placeholder */}
          <div className="bg-white bg-opacity-50 rounded-lg p-8 text-center">
            <p className="font-inter text-lg text-gray-600">
              Your personalized opportunities will appear here once you complete
              your profile.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
