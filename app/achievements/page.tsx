import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Achievements - Campaign 2026 | Akure South/North",
  description:
    "Track record of community development, youth empowerment, education support, and infrastructure advocacy in Akure South and North Federal Constituency.",
};

export default function Achievements() {
  const achievements = {
    "Youth & Employment": [
      {
        title: "Vocational Training Programs",
        description:
          "Sponsored comprehensive vocational training for 120+ youths across Akure South and North in skills including fashion design, welding, plumbing, and digital marketing.",
        date: "2024 - 2025",
        impact: "120+ youths trained",
        image: null,
      },
      {
        title: "Youth Enterprise Support",
        description:
          "Provided startup grants and business mentorship to 45 young entrepreneurs in the constituency.",
        date: "2024",
        impact: "45 businesses supported",
        image: null,
      },
      {
        title: "ICT Skills Development",
        description:
          "Established computer training center offering free courses in web development, graphic design, and digital literacy.",
        date: "2023 - Present",
        impact: "200+ beneficiaries",
        image: null,
      },
    ],
    Education: [
      {
        title: "Tertiary Education Scholarships",
        description:
          "Annual scholarship program supporting 80+ students in tertiary institutions across Nigeria, covering tuition and accommodation.",
        date: "2022 - Present",
        impact: "80+ students annually",
        image: null,
      },
      {
        title: "Secondary School Support",
        description:
          "Donated educational materials, textbooks, and equipment to 15 secondary schools in Akure South and North.",
        date: "2023",
        impact: "15 schools, 3,000+ students",
        image: null,
      },
      {
        title: "JAMB/UTME Tutorial Program",
        description:
          "Free tutorial classes for 200+ students preparing for university entrance examinations.",
        date: "2024",
        impact: "200+ students, 85% success rate",
        image: null,
      },
    ],
    "Community Development": [
      {
        title: "Rural Road Rehabilitation",
        description:
          "Advocated and co-funded rehabilitation of 5km rural roads connecting farming communities to market centers.",
        date: "2023",
        impact: "5km roads, 8 communities",
        image: null,
      },
      {
        title: "Community Hall Construction",
        description:
          "Built modern community hall in Akure North for meetings, events, and skills training programs.",
        date: "2024",
        impact: "500-person capacity",
        image: null,
      },
      {
        title: "Borehole Projects",
        description:
          "Installed 12 solar-powered boreholes in underserved communities ensuring clean water access.",
        date: "2023 - 2024",
        impact: "12 boreholes, 10,000+ residents",
        image: null,
      },
    ],
    "Economic Empowerment": [
      {
        title: "SME Grants Program",
        description:
          "Distributed ₦15 million in grants to 60 small and medium enterprises, particularly women-owned businesses.",
        date: "2024",
        impact: "₦15M, 60 businesses",
        image: null,
      },
      {
        title: "Market Women Support",
        description:
          "Provided interest-free loans and business training to 100+ market women across major markets.",
        date: "2023 - 2024",
        impact: "100+ beneficiaries",
        image: null,
      },
      {
        title: "Agricultural Support",
        description:
          "Distributed improved seedlings, fertilizers, and farming equipment to 200+ farmers.",
        date: "2024",
        impact: "200+ farmers",
        image: null,
      },
    ],
    "Social Impact": [
      {
        title: "Free Medical Outreach",
        description:
          "Quarterly medical outreach programs providing free health screenings, medications, and consultations.",
        date: "2023 - Present",
        impact: "2,000+ patients treated",
        image: null,
      },
      {
        title: "Widows & Vulnerable Support",
        description:
          "Monthly support program providing food items and financial assistance to widows and vulnerable persons.",
        date: "2022 - Present",
        impact: "150+ families monthly",
        image: null,
      },
      {
        title: "Youth Sports Development",
        description:
          "Organized annual football tournament and provided sports equipment to community teams.",
        date: "2023 - Present",
        impact: "20+ teams, 300+ youths",
        image: null,
      },
    ],
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-[var(--campaign-blue)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Track Record of Proven Action
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Documented achievements in community development, youth empowerment,
            and grassroots impact across Akure South and North
          </p>
        </div>
      </section>

      {/* Achievements by Category */}
      {Object.entries(achievements).map(([category, items], categoryIndex) => (
        <section
          key={category}
          className={`section-padding ${categoryIndex % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {category}
              </h2>
              <div className="w-24 h-1 bg-[var(--campaign-green)]"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {items.map((achievement, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-gray-100"
                >
                  {/* Image Placeholder */}
                  <div className="aspect-video bg-gradient-to-br from-[var(--campaign-blue)] to-[var(--campaign-blue-light)] flex items-center justify-center">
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
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-semibold text-[var(--campaign-green)] bg-green-50 px-3 py-1 rounded-full">
                        {achievement.date}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {achievement.title}
                    </h3>

                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {achievement.description}
                    </p>

                    <div className="bg-[var(--campaign-blue)] bg-opacity-5 rounded-lg p-4 border-l-4 border-[var(--campaign-blue)]">
                      <p className="text-sm font-semibold text-[var(--campaign-blue)] uppercase mb-1">
                        Impact
                      </p>
                      <p className="font-bold text-gray-900">
                        {achievement.impact}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Statistics Section */}
      <section className="section-padding bg-[var(--campaign-blue)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Impact by Numbers
            </h2>
            <p className="text-xl text-blue-100">
              Measurable results that matter to our community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold mb-2">500+</div>
              <p className="text-xl text-blue-100">Youths Empowered</p>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold mb-2">200+</div>
              <p className="text-xl text-blue-100">Students Supported</p>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold mb-2">12</div>
              <p className="text-xl text-blue-100">Water Projects</p>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-bold mb-2">₦15M+</div>
              <p className="text-xl text-blue-100">Business Grants</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            This Is Just the Beginning
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            With your support and official representation, we can do so much
            more for Akure South and North
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/agenda"
              className="px-10 py-4 bg-[var(--campaign-blue)] text-white font-bold rounded-lg hover:bg-[var(--campaign-blue-light)] transition-colors text-lg"
            >
              View Our Agenda
            </a>
            <a
              href="/get-involved"
              className="px-10 py-4 bg-[var(--campaign-green)] text-white font-bold rounded-lg hover:bg-[var(--campaign-green-light)] transition-colors text-lg"
            >
              Join the Movement
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
