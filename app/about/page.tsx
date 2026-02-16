import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About - Campaign 2026 | Akure South/North",
  description:
    "Learn about our candidate - background, education, community involvement, and commitment to Akure South and North Federal Constituency.",
};

export default function About() {
  const values = [
    {
      title: "Accountability",
      description: "Transparent governance and regular constituency reporting",
      icon: "⚖️",
    },
    {
      title: "Transparency",
      description: "Open communication and accessible leadership",
      icon: "🔍",
    },
    {
      title: "Youth Inclusion",
      description: "Empowering the next generation of leaders",
      icon: "👥",
    },
    {
      title: "Economic Empowerment",
      description: "Supporting local businesses and job creation",
      icon: "💰",
    },
    {
      title: "Community-First Governance",
      description: "Grassroots participation in decision-making",
      icon: "🤝",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-[var(--campaign-blue)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About Our Candidate
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            A son of the soil, dedicated to bridging grassroots needs with
            national policy
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Image Placeholder */}
            <div className="order-2 lg:order-1">
              <div className="aspect-[4/5] bg-gray-200 rounded-2xl shadow-xl flex items-center justify-center">
                <p className="text-gray-500 text-center px-4">
                  Candidate Photo
                  <br />
                  <span className="text-sm">(Community engagement photo)</span>
                </p>
              </div>
            </div>

            {/* Story Content */}
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>

              <div className="space-y-6 text-gray-700 leading-relaxed">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Background
                  </h3>
                  <p>
                    Born and raised in Akure, I have witnessed firsthand the
                    challenges and opportunities facing our community. My
                    journey from humble beginnings to becoming a community
                    leader has been shaped by the values of hard work,
                    integrity, and service to others.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Education
                  </h3>
                  <p>
                    My educational foundation was built in Akure, attending
                    local schools before pursuing higher education. I hold a
                    degree in [Your Field] from [University Name], where I
                    developed a passion for community development and public
                    service. My academic journey taught me the importance of
                    combining theoretical knowledge with practical action.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Professional History
                  </h3>
                  <p>
                    Over the past [X] years, I have worked extensively in [your
                    professional field], gaining valuable experience in
                    [relevant skills]. My professional career has been marked by
                    a commitment to excellence and a focus on creating
                    opportunities for others. As a developer and entrepreneur, I
                    understand the challenges facing small businesses and young
                    professionals in our constituency.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Community Involvement
                  </h3>
                  <p>
                    My commitment to Akure South and North extends beyond my
                    professional life. I have been actively involved in numerous
                    community development initiatives, including youth
                    empowerment programs, education support, and infrastructure
                    advocacy. These experiences have given me deep insights into
                    the real needs of our people and the practical solutions
                    required to address them.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Running Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg border-l-8 border-[var(--campaign-green)]">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Why I Am Running
            </h2>
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                Akure South and North deserve representation that is active,
                accessible, and accountable. For too long, our constituency has
                been underserved, with many promises made but few kept.
              </p>
              <p>
                I am running because I believe in the potential of our people. I
                have seen the talent in our youth, the resilience of our
                entrepreneurs, and the strength of our communities. What we need
                is not just a representative in Abuja, but a bridge between our
                grassroots needs and national policy-making.
              </p>
              <p>
                My track record of community development is not campaign
                rhetoric—it is documented action. From youth empowerment
                programs to education support, from infrastructure advocacy to
                business development, I have consistently demonstrated a
                commitment to practical solutions that create real impact.
              </p>
              <p className="font-semibold text-[var(--campaign-blue)]">
                I am not running to be a politician. I am running to be a
                servant-leader who listens, acts, and delivers for Akure South
                and North.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Values */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Leadership Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide my commitment to serve Akure South and
              North
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow border-t-4 border-[var(--campaign-blue)]"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-lg">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-[var(--campaign-blue)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Build Together?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Join us in creating a brighter future for Akure South and North
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/get-involved"
              className="px-10 py-4 bg-[var(--campaign-green)] text-white font-bold rounded-lg hover:bg-[var(--campaign-green-light)] transition-colors text-lg"
            >
              Get Involved
            </a>
            <a
              href="/achievements"
              className="px-10 py-4 bg-white text-[var(--campaign-blue)] font-bold rounded-lg hover:bg-gray-100 transition-colors text-lg"
            >
              View Achievements
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
