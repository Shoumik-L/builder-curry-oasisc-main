import Header from "../components/Header";

export default function PostOpportunity() {
  const requiredSkills = [
    "Teaching & Education",
    "Healthcare & Medical",
    "Technology & IT",
    "Social Work",
    "Environmental Conservation",
    "Marketing & Communications",
    "Sports & Recreation",
    "Finance & Accounting",
    "Fundraising",
    "Research & Analysis",
    "Arts & Creative",
  ];

  return (
    <div className="min-h-screen bg-care-green-light">
      <Header />

      <main className="max-w-5xl mx-auto px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="font-inria text-4xl font-normal text-black mb-6">
            Post a Volunteer Opportunity
          </h1>
          <p className="font-inria text-xl text-care-blue-light max-w-2xl mx-auto">
            Connect with passionate volunteers who match your organization's
            mission and needs.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-care-green-section rounded-lg shadow-lg p-8">
          <form className="space-y-12">
            {/* Form Header */}
            <div className="text-center mb-8">
              <h2 className="font-inria text-2xl font-normal text-black mb-4">
                Create Volunteer Opportunity
              </h2>
              <p className="font-inria text-base text-black">
                Provide details about your organization and the volunteer role
                to attract the right candidates.
              </p>
            </div>

            {/* Organization Information */}
            <section>
              <h3 className="font-inria text-xl font-normal text-black mb-6">
                Organization Information
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-inria text-base text-black mb-2">
                    Organization Name *
                  </label>
                  <input
                    type="text"
                    className="w-full h-12 px-4 bg-care-green-form rounded border-none"
                  />
                </div>

                <div>
                  <label className="block font-inria text-base text-black mb-2">
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    className="w-full h-12 px-4 bg-care-green-form rounded border-none"
                  />
                </div>

                <div>
                  <label className="block font-inria text-base text-black mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    className="w-full h-12 px-4 bg-care-green-form rounded border-none"
                  />
                </div>

                <div>
                  <label className="block font-inria text-base text-black mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full h-12 px-4 bg-care-green-form rounded border-none"
                  />
                </div>
              </div>
            </section>

            {/* Volunteer Details */}
            <section>
              <h3 className="font-inria text-xl font-normal text-black mb-6">
                Volunteer Details
              </h3>

              <div className="space-y-6">
                <div>
                  <label className="block font-inria text-base text-black mb-2">
                    Role Title *
                  </label>
                  <input
                    type="text"
                    className="w-full h-12 px-4 bg-care-green-form rounded border-none"
                  />
                </div>

                <div>
                  <label className="block font-inria text-base text-black mb-2">
                    Role Description
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 bg-care-green-form rounded border-none resize-none"
                  />
                </div>
              </div>
            </section>

            {/* Location & Opportunity Details */}
            <section>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-inria text-base text-black mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    className="w-full h-12 px-4 bg-care-green-form rounded border-none"
                  />
                </div>

                <div>
                  <label className="block font-inria text-base text-black mb-2">
                    Opportunity Type
                  </label>
                  <select className="w-full h-12 px-4 bg-care-green-form rounded border-none">
                    <option>Select Type</option>
                    <option>Online</option>
                    <option>In-Person</option>
                    <option>Hybrid</option>
                  </select>
                </div>

                <div>
                  <label className="block font-inria text-base text-black mb-2">
                    Time Commitment
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., 4 hours per week"
                    className="w-full h-12 px-4 bg-care-green-form rounded border-none"
                  />
                </div>

                <div>
                  <label className="block font-inria text-base text-black mb-2">
                    Urgency Level
                  </label>
                  <select className="w-full h-12 px-4 bg-care-green-form rounded border-none">
                    <option>Select Urgency</option>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Urgent</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Required Skills */}
            <section>
              <h3 className="font-inria text-2xl font-normal text-black mb-8">
                Required Skills And Qualifications
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {requiredSkills.map((skill) => (
                  <label
                    key={skill}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <input type="checkbox" className="w-4 h-4" />
                    <span className="font-inria text-lg text-black">
                      {skill}
                    </span>
                  </label>
                ))}
              </div>
            </section>

            {/* Impact & Additional Information */}
            <section>
              <h3 className="font-inria text-2xl font-normal text-black mb-6">
                Impact & Additional Information
              </h3>

              <div>
                <label className="block font-inria text-lg text-black mb-4">
                  Expected Impact & Benefits for Volunteers
                </label>
                <textarea
                  rows={6}
                  placeholder="Describe the impact volunteers will make and what they'll gain from this experience..."
                  className="w-full px-4 py-4 bg-care-green-form rounded border-none resize-none"
                />
              </div>
            </section>

            {/* Submit Button */}
            <div className="text-center pt-8">
              <button
                type="submit"
                className="bg-gradient-to-r from-green-400 to-care-blue-light rounded-lg px-12 py-4 font-inria text-xl font-semibold text-black hover:opacity-90 transition-opacity"
              >
                Post Opportunity
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
