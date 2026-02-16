import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Activities & Engagements - Campaign 2026 | Akure South/North",
  description:
    "Latest community engagements, town halls, market visits, and stakeholder consultations across Akure South and North Federal Constituency.",
};

export default function Activities() {
  const activities = [
    {
      title: "Town Hall Meeting with Stakeholders",
      date: "February 10, 2026",
      location: "Community Center, Akure South",
      category: "Town Hall",
      description:
        "Extensive consultation with community leaders, youth representatives, and business owners discussing infrastructure needs, security concerns, and economic development priorities for the constituency.",
      attendees: "200+ participants",
      image: null,
    },
    {
      title: "Youth Leadership Summit",
      date: "February 5, 2026",
      location: "Federal University of Technology, Akure",
      category: "Youth Engagement",
      description:
        "Interactive session with university students and young professionals focusing on employment opportunities, skills development, and youth participation in governance.",
      attendees: "300+ youths",
      image: null,
    },
    {
      title: "Market Women Consultation",
      date: "January 28, 2026",
      location: "Oba Market, Akure North",
      category: "Market Visit",
      description:
        "Direct engagement with market women and traders to understand challenges facing small businesses, including access to credit, market infrastructure, and security.",
      attendees: "150+ traders",
      image: null,
    },
    {
      title: "Community Health Outreach",
      date: "January 20, 2026",
      location: "Iju/Itaogbolu",
      category: "Health Initiative",
      description:
        "Free medical screening and consultation program in partnership with healthcare professionals. Provided medications and health education to rural community members.",
      attendees: "250+ beneficiaries",
      image: null,
    },
    {
      title: "Education Stakeholders Forum",
      date: "January 15, 2026",
      location: "Akure South LGA Secretariat",
      category: "Education",
      description:
        "Strategic meeting with school principals, teachers unions, and PTAs to discuss education infrastructure, teacher welfare, and scholarship programs.",
      attendees: "100+ educators",
      image: null,
    },
    {
      title: "Farmers' Association Meeting",
      date: "January 10, 2026",
      location: "Oba-Ile Community",
      category: "Agriculture",
      description:
        "Consultation with farmers on agricultural challenges, including access to fertilizers, improved seedlings, and farm-to-market roads. Discussed support programs for mechanized farming.",
      attendees: "80+ farmers",
      image: null,
    },
    {
      title: "Community Development Meeting",
      date: "December 28, 2025",
      location: "Akure North",
      category: "Community Development",
      description:
        "Assessment of community infrastructure needs including roads, electricity, water supply, and waste management. Received petitions from 12 community development associations.",
      attendees: "180+ residents",
      image: null,
    },
    {
      title: "Faith-Based Organizations Roundtable",
      date: "December 20, 2025",
      location: "Akure",
      category: "Faith Engagement",
      description:
        "Interfaith dialogue with religious leaders discussing community values, youth mentorship, and partnership opportunities for social welfare programs.",
      attendees: "45+ leaders",
      image: null,
    },
    {
      title: "Artisan and Craftsmen Workshop",
      date: "December 15, 2025",
      location: "Akure South",
      category: "Economic Empowerment",
      description:
        "Engagement with artisans including mechanics, welders, carpenters, and fashion designers on skills upgrade programs and access to working capital.",
      attendees: "120+ artisans",
      image: null,
    },
    {
      title: "Women Leaders' Summit",
      date: "December 10, 2025",
      location: "Akure",
      category: "Women Empowerment",
      description:
        "Empowerment session with women leaders focusing on political participation, economic opportunities, and support systems for women-owned businesses.",
      attendees: "200+ women",
      image: null,
    },
  ];

  const upcomingEvents = [
    {
      title: "Town Hall - Akure South Ward Consultation",
      date: "March 5, 2026",
      location: "Various Wards, Akure South",
      description:
        "Ward-by-ward consultation tour to hear directly from constituents on local priorities and challenges.",
    },
    {
      title: "Youth Entrepreneurship Workshop",
      date: "March 12, 2026",
      location: "Tech Hub, Akure",
      description:
        "Skills development and business planning workshop for young entrepreneurs with guest speakers from successful startups.",
    },
    {
      title: "Infrastructure Assessment Tour",
      date: "March 18, 2026",
      location: "Akure North",
      description:
        "Assessment tour of roads, bridges, and public facilities to document infrastructure needs for advocacy.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-[var(--campaign-blue)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Activities & Community Engagements
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Active. Accessible. Accountable. Documenting our continuous
            engagement with constituents across Akure South and North
          </p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="section-padding bg-[var(--campaign-green)] bg-opacity-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Upcoming Engagements
            </h2>
            <p className="text-xl text-gray-600">
              Join us in these upcoming community events
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow border-t-4 border-[var(--campaign-green)]"
              >
                <div className="bg-[var(--campaign-green)] text-white inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4">
                  UPCOMING
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {event.title}
                </h3>
                <div className="space-y-2 text-gray-600">
                  <div className="flex items-center">
                    <svg
                      className="w-5 h-5 mr-2 text-[var(--campaign-green)]"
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
                    <span className="font-semibold">{event.date}</span>
                  </div>
                  <div className="flex items-center">
                    <svg
                      className="w-5 h-5 mr-2 text-[var(--campaign-green)]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span>{event.location}</span>
                  </div>
                </div>
                <p className="text-gray-600 mt-4">{event.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Activities */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Recent Activities
            </h2>
            <p className="text-xl text-gray-600">
              Chronological documentation of community engagements
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {activities.map((activity, index) => (
              <article
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-gray-100"
              >
                {/* Image Placeholder */}
                <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center relative">
                  <svg
                    className="w-16 h-16 text-white opacity-40"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  <div className="absolute top-4 right-4">
                    <span className="bg-[var(--campaign-blue)] text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {activity.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-600 mb-3">
                    <svg
                      className="w-4 h-4 mr-2"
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
                    <span className="font-semibold">{activity.date}</span>
                    <span className="mx-2">•</span>
                    <svg
                      className="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span>{activity.location}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {activity.title}
                  </h3>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {activity.description}
                  </p>

                  <div className="bg-gray-50 rounded-lg p-3 border-l-4 border-[var(--campaign-blue)]">
                    <p className="text-sm font-semibold text-[var(--campaign-blue)]">
                      {activity.attendees}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-[var(--campaign-blue)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Want to Attend or Organize a Community Meeting?
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            We welcome invitations to community events, town halls, and
            stakeholder consultations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-10 py-4 bg-[var(--campaign-green)] text-white font-bold rounded-lg hover:bg-[var(--campaign-green-light)] transition-colors text-lg"
            >
              Contact Us
            </a>
            <a
              href="/get-involved"
              className="px-10 py-4 bg-white text-[var(--campaign-blue)] font-bold rounded-lg hover:bg-gray-100 transition-colors text-lg"
            >
              Join Our Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
