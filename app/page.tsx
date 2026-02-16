import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const impactHighlights = [
    {
      title: "Youth Empowerment",
      description:
        "Vocational training programs for 500+ youths across Akure South and North",
      icon: "🎓",
    },
    {
      title: "Community Development",
      description:
        "Infrastructure projects connecting rural and urban communities",
      icon: "🏗️",
    },
    {
      title: "Education Support",
      description:
        "Scholarship programs supporting 200+ students in tertiary institutions",
      icon: "📚",
    },
    {
      title: "Business Initiatives",
      description: "SME grants and mentorship for local entrepreneurs",
      icon: "💼",
    },
    {
      title: "Infrastructure Advocacy",
      description: "Road rehabilitation and electrification projects",
      icon: "⚡",
    },
    {
      title: "Health Outreach",
      description: "Free medical programs and health awareness campaigns",
      icon: "🏥",
    },
  ];

  const upcomingEvents = [
    {
      title: "Town Hall Meeting - Akure South",
      date: "March 5, 2026",
      location: "Community Center, Akure South",
    },
    {
      title: "Youth Dialogue Forum",
      date: "March 12, 2026",
      location: "Federal University of Technology, Akure",
    },
    {
      title: "Market Stakeholders Consultation",
      date: "March 18, 2026",
      location: "Oba Market, Akure North",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="hero-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Proven Action.
                <br />
                Real Representation.
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100">
                A son of the soil. A bridge between grassroots and national
                policy. Building today. Securing tomorrow for Akure South and
                Akure North.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/get-involved"
                  className="px-8 py-4 bg-campaign-green text-white font-bold rounded-lg hover:bg-campaign-green-light transition-colors text-center text-lg inline-flex items-center justify-center gap-3"
                >
                  Join the Movement
                </Link>
                <Link
                  href="/get-involved#volunteer"
                  className="px-8 py-4 bg-white text-campaign-blue font-bold rounded-lg hover:bg-gray-100 transition-colors text-center text-lg flex items-center justify-center gap-3"
                >
                  Volunteer
                </Link>
                <Link
                  href="/get-involved#support"
                  className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-campaign-blue transition-colors text-center text-lg"
                >
                  Support Campaign
                </Link>
              </div>
            </div>

            {/* Portrait Placeholder */}
            <div className="relative">
              <div className=" backdrop-blur-sm rounded-2xl p-8 ">
                <div className="  rounded-lg flex items-center justify-center">
                  <Image
                    src="/PHOTO-2025-10-30-15-32-50 Background Removed.png"
                    alt="Candidate Portrait"
                    width={840}
                    height={840}
                    className="rounded-lg object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Highlights Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Track Record of Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Proven commitment to community development and grassroots
              empowerment across Akure South and North
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {impactHighlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow border-t-4 border-campaign-green"
              >
                <div className="text-4xl mb-4">{highlight.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {highlight.title}
                </h3>
                <p className="text-gray-600">{highlight.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/achievements"
              className="inline-block px-8 py-3 bg-campaign-blue text-white font-semibold rounded-lg hover:bg-campaign-blue-light transition-colors"
            >
              View All Achievements
            </Link>
          </div>
        </div>
      </section>

      {/* Video Message Section */}
      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              A Message to Our Constituency
            </h2>
            <p className="text-xl text-gray-600">
              Hear directly about our vision for Akure South and North
            </p>
          </div>

          {/* Video Placeholder */}
          <div className="aspect-video bg-gray-900 rounded-2xl flex items-center justify-center shadow-2xl">
            <div className="text-center text-white">
              <svg
                className="w-20 h-20 mx-auto mb-4 opacity-60"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
              <p className="text-lg">Video Message Placeholder</p>
              <p className="text-sm opacity-60 mt-2">
                60-90 second message to constituents
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Upcoming Engagements
            </h2>
            <p className="text-xl text-gray-600">
              Join us in community dialogues and town halls
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start mb-4">
                  <div className="bg-campaign-green text-white p-3 rounded-lg mr-4">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-campaign-green font-semibold mb-1">
                      {event.date}
                    </p>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {event.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{event.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/activities"
              className="inline-block px-8 py-3 bg-campaign-blue text-white font-semibold rounded-lg hover:bg-campaign-blue-light transition-colors"
            >
              View All Activities
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="section-padding bg-campaign-blue text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Akure Deserves Active Representation
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Join thousands of constituents who believe in practical leadership,
            community development, and grassroots empowerment.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/get-involved"
              className="px-10 py-4 bg-campaign-green text-white font-bold rounded-lg hover:bg-campaign-green-light transition-colors text-lg inline-flex items-center justify-center gap-3"
            >
              Get Involved Today
            </Link>
            <Link
              href="/about"
              className="px-10 py-4 bg-white text-campaign-blue font-bold rounded-lg hover:bg-gray-100 transition-colors text-lg"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
