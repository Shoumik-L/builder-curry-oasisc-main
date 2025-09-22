import Header from "../components/Header";

export default function VolunteerSignup() {
  const skillsAndExpertise = [
    "Teaching & Education",
    "Marketing & Communications",
    "Healthcare & Medicine",
    "Environmental Conservation",
    "Sports & Recreation",
    "Construction and Manual Labor",
    "Research & Analysis",
    "Event Management",
    "Fundraising",
    "Technology & IT",
    "Social Work",
    "Finance & Accounting",
    "Counselling & Support",
    "Legal & Advocacy",
    "Arts & Creativity",
  ];

  const areasOfInterest = [
    "Children & Youth",
    "Elderly Care",
    "Poverty & Homelessness",
    "Disability Support",
    "Art & Culture",
    "Human Rights",
    "Environment & Climate",
    "Health & Wellness",
    "Community Development",
    "Mental Health",
    "Tech for good",
    "Animal Welfare",
    "Education & Literacy",
    "Women's Empowerment",
    "Food Security",
    "Disaster Relief",
  ];

  return (
    <div className="min-h-screen bg-care-green-light">
      <Header />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 md:py-12">
        {/* Page Header */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="font-inter text-xl md:text-2xl lg:text-3xl font-bold text-black mb-4">
            JOIN OUR COMMUNITY OF CHANGEMAKERS
          </h1>
          <p className="font-inter text-sm md:text-base text-black mb-6 md:mb-8">
            Create your volunteer profile and let AI connect you with
            opportunities that match your passion and skills
          </p>

          <div className="mb-6 md:mb-8">
            <h2 className="font-inter text-lg md:text-xl font-bold text-black mb-2">
              Volunteer Profile Setup
            </h2>
            <p className="font-inter text-sm md:text-base text-black">
              Tell us about yourself so we can find the perfect volunteering
              matches for you
            </p>
          </div>
        </div>

        {/* Form */}
        <form className="space-y-8 md:space-y-12">
          {/* Basic Information */}
          <section>
            <h3 className="font-inter text-lg md:text-xl font-bold text-black mb-6 md:mb-8 text-center">
              Basic Information
            </h3>

            <div className="grid sm:grid-cols-2 gap-4 md:gap-8">
              {/* Full Name */}
              <div>
                <label className="block font-inter text-base md:text-lg text-black mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  placeholder="Enter Full Name"
                  className="w-full h-12 md:h-14 px-4 bg-care-green-form rounded border-none font-inter text-sm md:text-base"
                />
              </div>

              {/* Age */}
              <div>
                <label className="block font-inter text-base md:text-lg text-black mb-2">
                  Age
                </label>
                <input
                  type="number"
                  placeholder="Your Age"
                  className="w-full h-12 md:h-12 px-4 bg-care-green-form rounded border-none font-inter text-sm md:text-base"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block font-inter text-base md:text-lg text-black mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="your@gmail.com"
                  className="w-full h-12 md:h-14 px-4 bg-care-green-form bg-opacity-75 rounded border-none font-inter text-sm md:text-base"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block font-inter text-base md:text-lg text-black mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="xxxxxxxxxx"
                  className="w-full h-12 md:h-13 px-4 bg-care-green-form rounded border-none font-inter text-sm md:text-base"
                />
              </div>

              {/* Location */}
              <div className="sm:col-span-2">
                <label className="block font-inter text-base md:text-lg text-black mb-2">
                  Location
                </label>
                <input
                  type="text"
                  placeholder="City,State,Country"
                  className="w-full h-12 md:h-14 px-4 bg-care-green-form rounded border-none font-inter text-sm md:text-base"
                />
              </div>

              {/* Availability */}
              <div className="sm:col-span-2">
                <label className="block font-inter text-base md:text-lg text-black mb-2">
                  Availability
                </label>
                <p className="font-inter text-sm md:text-base text-black mb-4">
                  How many hours can you volunteer per week?
                </p>
                <select className="w-full h-12 md:h-13 px-4 bg-care-green-form rounded border-none font-inter text-sm md:text-base">
                  <option>Select your Availability</option>
                  <option>1-5 hours</option>
                  <option>6-10 hours</option>
                  <option>11-20 hours</option>
                  <option>20+ hours</option>
                </select>
              </div>
            </div>
          </section>

          {/* Skills & Interests */}
          <section>
            <h3 className="font-inter text-xl font-bold text-black mb-8 text-center">
              Skills & Interests
            </h3>

            {/* Skills & Expertise */}
            <div className="mb-8">
              <h4 className="font-inter text-lg text-black mb-6 text-center">
                Skills & Expertise
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {skillsAndExpertise.map((skill) => (
                  <label
                    key={skill}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <input type="checkbox" className="w-4 h-4" />
                    <span className="font-inter text-lg text-black">
                      {skill}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Areas of Interest */}
            <div>
              <h4 className="font-inter text-lg text-black mb-6 text-center">
                Areas of Interest
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {areasOfInterest.map((area) => (
                  <label
                    key={area}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <input type="checkbox" className="w-4 h-4" />
                    <span className="font-inter text-lg text-black">
                      {area}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </section>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-gradient-to-r from-green-400 to-care-blue-light rounded-lg px-12 py-4 font-inter text-xl font-semibold text-black hover:opacity-90 transition-opacity"
            >
              Complete Profile
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
