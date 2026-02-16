import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Policy Agenda - Campaign 2026 | Akure South/North",
  description:
    "Policy priorities and legislative agenda for Akure South and North Federal Constituency - youth employment, education, infrastructure, healthcare, and economic empowerment.",
};

export default function Agenda() {
  type ColorKey = "blue" | "green" | "orange" | "purple" | "red" | "pink";

  const policyPillars: Array<{
    title: string;
    icon: string;
    color: ColorKey;
    priorities: string[];
  }> = [
    {
      title: "Youth Employment & Skill Development",
      icon: "🎓",
      color: "blue",
      priorities: [
        "Establish constituency job placement center linking youths with employment opportunities",
        "Partner with private sector to create internship and apprenticeship programs",
        "Expand vocational training centers in both Akure South and North",
        "Create annual youth entrepreneurship fund with grants up to ₦5 million per beneficiary",
        "Advocate for youth inclusion in federal employment and contracts",
        "Establish ICT hubs for digital skills training and remote work opportunities",
      ],
    },
    {
      title: "SME & Local Business Support",
      icon: "💼",
      color: "green",
      priorities: [
        "Facilitate access to low-interest loans through CBN intervention programs",
        "Organize quarterly business development workshops for entrepreneurs",
        "Create constituency business directory to connect local businesses with opportunities",
        "Advocate for tax relief and business-friendly policies for MSMEs",
        "Establish mentorship program pairing successful entrepreneurs with startups",
        "Push for improved power supply and infrastructure for industrial areas",
      ],
    },
    {
      title: "Infrastructure & Urban Development",
      icon: "🏗️",
      color: "orange",
      priorities: [
        "Prioritize federal funding for rehabilitation of major roads linking communities",
        "Advocate for rural electrification projects in underserved areas",
        "Push for drainage and flood control infrastructure in prone areas",
        "Support development of modern market facilities with adequate sanitation",
        "Facilitate federal intervention in housing development for low-income earners",
        "Ensure constituency inclusion in national infrastructure programs",
      ],
    },
    {
      title: "Education & Scholarships",
      icon: "📚",
      color: "purple",
      priorities: [
        "Expand scholarship program to cover 200+ students annually",
        "Advocate for federal intervention in renovation of dilapidated school buildings",
        "Establish constituency education endowment fund",
        "Support teachers with training opportunities and welfare programs",
        "Facilitate JAMB/WAEC preparation programs in partnership with educators",
        "Push for inclusion of constituency schools in federal education programs",
      ],
    },
    {
      title: "Healthcare Access",
      icon: "🏥",
      color: "red",
      priorities: [
        "Advocate for upgrade of primary health centers in both local governments",
        "Establish quarterly free medical outreach programs",
        "Facilitate access to National Health Insurance Scheme (NHIS) for constituents",
        "Support healthcare workers with training and equipment",
        "Push for maternal and child health programs",
        "Advocate for federal funding of healthcare infrastructure",
      ],
    },
    {
      title: "Women & Family Empowerment",
      icon: "👩‍👧‍👦",
      color: "pink",
      priorities: [
        "Create women entrepreneurship fund with focus on market women",
        "Establish skills acquisition centers specifically for women",
        "Support widows and vulnerable women with monthly welfare programs",
        "Advocate for gender-responsive policies at the national level",
        "Facilitate women's participation in political and economic decision-making",
        "Partner with women groups for community development initiatives",
      ],
    },
  ];

  const colorClasses: Record<ColorKey, string> = {
    blue: "border-blue-500 bg-blue-50",
    green: "border-green-600 bg-green-50",
    orange: "border-orange-500 bg-orange-50",
    purple: "border-purple-500 bg-purple-50",
    red: "border-red-500 bg-red-50",
    pink: "border-pink-500 bg-pink-50",
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-[var(--campaign-blue)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Legislative Agenda & Policy Priorities
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Clear, practical priorities for Akure South and North Federal
            Constituency. No long political essays—just actionable plans.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 border-l-8 border-[var(--campaign-green)]">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Our Commitment to You
            </h2>
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                This agenda is built from months of direct consultation with
                constituents across Akure South and North. These are not
                campaign promises—they are commitments backed by a proven track
                record of community development.
              </p>
              <p>
                As your representative, I will work within the National Assembly
                to ensure our constituency gets its fair share of federal
                resources while advocating for policies that directly benefit
                our communities.
              </p>
              <p className="font-semibold text-[var(--campaign-blue)]">
                Every policy priority listed here is achievable with active
                representation and grassroots support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Pillars */}
      {policyPillars.map((pillar, index) => (
        <section
          key={index}
          className={`section-padding ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <span className="text-5xl mr-4">{pillar.icon}</span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  {pillar.title}
                </h2>
              </div>
              <div className="w-32 h-1 bg-[var(--campaign-green)]"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:gap-6 gap-4">
              {pillar.priorities.map((priority, priorityIndex) => (
                <div
                  key={priorityIndex}
                  className={`p-6 rounded-lg border-l-4 ${colorClasses[pillar.color]}`}
                >
                  <div className="flex items-start">
                    <span className="flex-shrink-0 w-8 h-8 bg-[var(--campaign-blue)] text-white rounded-full flex items-center justify-center font-bold mr-4 mt-1">
                      {priorityIndex + 1}
                    </span>
                    <p className="text-gray-800 leading-relaxed text-lg">
                      {priority}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Implementation Timeline */}
      <section className="section-padding bg-[var(--campaign-green)] bg-opacity-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Implementation Timeline
            </h2>
            <p className="text-xl text-gray-600">
              Phased approach to achieving our policy priorities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-[var(--campaign-blue)]">
              <div className="text-[var(--campaign-blue)] font-bold text-xl mb-4">
                FIRST 6 MONTHS
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Foundation Phase
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-[var(--campaign-green)] mr-2">✓</span>
                  <span>Establish constituency office and feedback system</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--campaign-green)] mr-2">✓</span>
                  <span>Launch scholarship and youth programs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--campaign-green)] mr-2">✓</span>
                  <span>Begin infrastructure needs assessment</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--campaign-green)] mr-2">✓</span>
                  <span>Initiate healthcare outreach programs</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-[var(--campaign-green)]">
              <div className="text-[var(--campaign-green)] font-bold text-xl mb-4">
                6-24 MONTHS
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Execution Phase
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-[var(--campaign-green)] mr-2">✓</span>
                  <span>Secure federal infrastructure projects</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--campaign-green)] mr-2">✓</span>
                  <span>Launch SME support programs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--campaign-green)] mr-2">✓</span>
                  <span>Expand vocational training centers</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--campaign-green)] mr-2">✓</span>
                  <span>Upgrade primary healthcare centers</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-[var(--campaign-gold)]">
              <div className="text-[var(--campaign-gold)] font-bold text-xl mb-4">
                2-4 YEARS
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Consolidation Phase
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-[var(--campaign-green)] mr-2">✓</span>
                  <span>Complete major infrastructure projects</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--campaign-green)] mr-2">✓</span>
                  <span>Sustain and expand all programs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--campaign-green)] mr-2">✓</span>
                  <span>Establish endowment funds for sustainability</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--campaign-green)] mr-2">✓</span>
                  <span>Comprehensive constituency development</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Accountability Promise */}
      <section className="section-padding bg-[var(--campaign-blue)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Accountability Promise
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Every quarter, I will publish a detailed progress report on these
            priorities. You will know exactly what has been achieved, what is in
            progress, and any challenges faced.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/get-involved"
              className="px-10 py-4 bg-[var(--campaign-green)] text-white font-bold rounded-lg hover:bg-[var(--campaign-green-light)] transition-colors text-lg"
            >
              Support This Agenda
            </a>
            <a
              href="/achievements"
              className="px-10 py-4 bg-white text-[var(--campaign-blue)] font-bold rounded-lg hover:bg-gray-100 transition-colors text-lg"
            >
              View Track Record
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
