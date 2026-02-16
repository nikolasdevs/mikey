import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Media & Press - Campaign 2026 | Akure South/North",
  description:
    "Campaign videos, press features, interviews, and media coverage of our work in Akure South and North Federal Constituency.",
};

export default function Media() {
  const videos = [
    {
      title: "Campaign Launch - Full Speech",
      duration: "15:30",
      date: "February 2026",
      description:
        "Official campaign launch address outlining vision and priorities for Akure South and North.",
    },
    {
      title: "Youth Empowerment Documentary",
      duration: "8:45",
      date: "January 2026",
      description:
        "Documentary showcasing our youth empowerment and vocational training programs.",
    },
    {
      title: "Community Development Highlights",
      duration: "5:20",
      date: "January 2026",
      description:
        "Visual documentation of infrastructure and community development projects.",
    },
    {
      title: "Market Women Testimonials",
      duration: "6:15",
      date: "December 2025",
      description:
        "Testimonies from beneficiaries of our SME support and market women empowerment programs.",
    },
  ];

  const pressFeatures = [
    {
      outlet: "The Nation Newspaper",
      title:
        "Rising Political Star: Community Development as Campaign Strategy",
      date: "February 8, 2026",
      excerpt:
        "Unlike typical politicians who emerge only during elections, [Candidate Name] has been actively engaged in community development for years...",
    },
    {
      outlet: "Vanguard",
      title: "Akure South/North: New Generation of Leadership",
      date: "January 25, 2026",
      excerpt:
        "The constituency is witnessing a different approach to political campaigning—one backed by documented community impact...",
    },
    {
      outlet: "Ondo State Television",
      title: "Youth Empowerment: A Model for Constituency Development",
      date: "January 15, 2026",
      excerpt:
        "Special report on vocational training programs that have benefited over 500 youths in Akure South and North...",
    },
    {
      outlet: "ThisDay Newspaper",
      title:
        "Technology and Politics: Developer Brings Innovation to Campaigns",
      date: "December 2025",
      excerpt:
        "As a software developer, [Candidate Name] brings a unique perspective to problem-solving in governance...",
    },
  ];

  const interviews = [
    {
      platform: "Channels Television",
      title: "Politics Today - Interview",
      date: "February 5, 2026",
      topic:
        "Discussing legislative priorities and constituency development agenda",
    },
    {
      platform: "Ondo State Broadcasting Service",
      title: "Morning Show",
      date: "January 20, 2026",
      topic: "Youth empowerment and job creation strategies",
    },
    {
      platform: "Nigeria Info FM",
      title: "Political Platform",
      date: "January 10, 2026",
      topic: "Community engagement and grassroots leadership",
    },
  ];

  const gallery = [
    "Town Hall Meetings",
    "Market Visits",
    "School Outreach",
    "Community Development Projects",
    "Youth Engagement Sessions",
    "Healthcare Outreach",
    "Stakeholder Consultations",
    "Infrastructure Tours",
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-campaign-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Media & Press</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Campaign videos, press coverage, and visual documentation of our
            community engagement and development work
          </p>
        </div>
      </section>

      {/* Campaign Videos */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Campaign Videos
            </h2>
            <div className="w-24 h-1 bg-campaign-green"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videos.map((video, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-gray-100"
              >
                {/* Video Placeholder */}
                <div className="aspect-video bg-gray-900 flex items-center justify-center relative group cursor-pointer">
                  <svg
                    className="w-20 h-20 text-white opacity-80 group-hover:opacity-100 transition-opacity"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <div className="absolute bottom-4 right-4 bg-black bg-opacity-80 text-white px-3 py-1 rounded text-sm font-semibold">
                    {video.duration}
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-sm text-campaign-blue font-semibold mb-2">
                    {video.date}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {video.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {video.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Features */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Press Features & Articles
            </h2>
            <div className="w-24 h-1 bg-[var(--campaign-green)]"></div>
          </div>

          <div className="space-y-6">
            {pressFeatures.map((feature, index) => (
              <article
                key={index}
                className="bg-white p-6 md:p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border-l-4 border-[var(--campaign-blue)]"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="mb-2 md:mb-0">
                    <span className="text-sm font-bold text-[var(--campaign-blue)] uppercase">
                      {feature.outlet}
                    </span>
                  </div>
                  <span className="text-sm text-gray-600">{feature.date}</span>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-700 leading-relaxed mb-4 italic">
                  &quot;{feature.excerpt} &quot;
                </p>

                <button className="text-[var(--campaign-blue)] font-semibold hover:text-[var(--campaign-blue-light)] transition-colors">
                  Read Full Article →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interviews */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Media Interviews
            </h2>
            <div className="w-24 h-1 bg-[var(--campaign-green)]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {interviews.map((interview, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-[var(--campaign-green)]"
              >
                <div className="flex items-center mb-4">
                  <div className="bg-[var(--campaign-blue)] bg-opacity-10 p-3 rounded-lg">
                    <svg
                      className="w-8 h-8 text-[var(--campaign-blue)]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                      />
                    </svg>
                  </div>
                </div>

                <h4 className="text-sm font-bold text-[var(--campaign-green)] mb-2">
                  {interview.platform}
                </h4>

                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {interview.title}
                </h3>

                <p className="text-sm text-gray-600 mb-3">{interview.date}</p>

                <p className="text-gray-700 text-sm">{interview.topic}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Photo Gallery
            </h2>
            <div className="w-24 h-1 bg-[var(--campaign-green)]"></div>
            <p className="text-xl text-gray-600 mt-4">
              Visual documentation of community engagement and development
              activities
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {gallery.map((category, index) => (
              <div
                key={index}
                className="aspect-square bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden relative group cursor-pointer"
              >
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                  <div className="text-center text-white p-4">
                    <svg
                      className="w-12 h-12 mx-auto mb-3 opacity-80"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <p className="font-bold text-lg">{category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campaign Flyers */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Campaign Materials
            </h2>
            <div className="w-24 h-1 bg-[var(--campaign-green)]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {["Campaign Flyers", "Policy Briefs", "Constituency Reports"].map(
              (material, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-gray-200"
                >
                  <div className="aspect-[3/4] bg-gradient-to-br from-[var(--campaign-blue)] to-[var(--campaign-green)] flex items-center justify-center relative">
                    <div className="absolute top-4 left-4 bg-white/90 rounded-md px-2 py-1">
                      <Image
                        src="/MikeyLogo.jpg"
                        alt="Candidate campaign logo"
                        width={84}
                        height={28}
                        className="h-6 w-auto object-contain"
                      />
                    </div>
                    <svg
                      className="w-20 h-20 text-white opacity-40"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {material}
                    </h3>
                    <button className="w-full px-6 py-3 bg-[var(--campaign-blue)] text-white font-semibold rounded-lg hover:bg-[var(--campaign-blue-light)] transition-colors">
                      Download PDF
                    </button>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Media Contact */}
      <section className="section-padding bg-[var(--campaign-blue)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Media Inquiries
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            For press interviews, media kits, or campaign coverage requests
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-10 py-4 bg-[var(--campaign-green)] text-white font-bold rounded-lg hover:bg-[var(--campaign-green-light)] transition-colors text-lg"
            >
              Contact Media Team
            </a>
            <a
              href="mailto:media@campaign2026.com"
              className="px-10 py-4 bg-white text-[var(--campaign-blue)] font-bold rounded-lg hover:bg-gray-100 transition-colors text-lg"
            >
              media@campaign2026.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
