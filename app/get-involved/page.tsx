"use client";

import { useState } from "react";

export default function GetInvolved() {
  const [volunteerForm, setVolunteerForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    interests: [] as string[],
    availability: "",
  });

  const [newsletterEmail, setNewsletterEmail] = useState("");

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle volunteer form submission
    console.log("Volunteer form:", volunteerForm);
    alert("Thank you for volunteering! We will contact you soon.");
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter submission
    console.log("Newsletter email:", newsletterEmail);
    alert("Thank you for subscribing to our newsletter!");
    setNewsletterEmail("");
  };

  const volunteerOpportunities = [
    {
      title: "Field Organizer",
      icon: "📢",
      description:
        "Help organize community meetings, town halls, and campaign events",
    },
    {
      title: "Social Media Ambassador",
      icon: "📱",
      description:
        "Share campaign updates and engage with constituents on social media",
    },
    {
      title: "Voter Registration",
      icon: "✅",
      description:
        "Assist with voter registration drives and education about the electoral process",
    },
    {
      title: "Community Liaison",
      icon: "🤝",
      description:
        "Connect campaign with your community and facilitate grassroots engagement",
    },
    {
      title: "Data Entry",
      icon: "💻",
      description:
        "Help with campaign data management and constituent outreach coordination",
    },
    {
      title: "Event Support",
      icon: "🎪",
      description: "Assist with event logistics, setup, and coordination",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-[var(--campaign-blue)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Get Involved</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Be part of the movement for active representation and community
            development in Akure South and North
          </p>
        </div>
      </section>

      {/* Ways to Get Involved */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ways to Get Involved
            </h2>
            <p className="text-xl text-gray-600">
              Every contribution matters in building a better future for our
              constituency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[var(--campaign-blue)] bg-opacity-5 p-8 rounded-xl border-t-4 border-[var(--campaign-blue)] hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">👥</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Volunteer
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Join our team of volunteers helping with community outreach,
                events, and grassroots mobilization.
              </p>
              <a
                href="#volunteer"
                className="inline-block px-6 py-3 bg-[var(--campaign-blue)] text-white font-semibold rounded-lg hover:bg-[var(--campaign-blue-light)] transition-colors"
              >
                Sign Up
              </a>
            </div>

            <div className="bg-[var(--campaign-green)] bg-opacity-5 p-8 rounded-xl border-t-4 border-[var(--campaign-green)] hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">💚</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Support</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Financial contributions help us reach more communities and
                expand our programs.
              </p>
              <a
                href="#support"
                className="inline-block px-6 py-3 bg-[var(--campaign-green)] text-white font-semibold rounded-lg hover:bg-[var(--campaign-green-light)] transition-colors"
              >
                Contribute
              </a>
            </div>

            <div className="bg-[var(--campaign-gold)] bg-opacity-5 p-8 rounded-xl border-t-4 border-[var(--campaign-gold)] hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">📧</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Stay Updated
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Subscribe to our newsletter for campaign updates, event
                invitations, and community news.
              </p>
              <a
                href="#newsletter"
                className="inline-block px-6 py-3 bg-[var(--campaign-gold)] text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
              >
                Subscribe
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Volunteer Opportunities
            </h2>
            <p className="text-xl text-gray-600">
              Find the role that matches your skills and availability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {volunteerOpportunities.map((opportunity, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-3">{opportunity.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {opportunity.title}
                </h3>
                <p className="text-gray-600">{opportunity.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer Form */}
      <section id="volunteer" className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-t-4 border-[var(--campaign-blue)]">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Volunteer Application
            </h2>
            <p className="text-gray-600 mb-8">
              Fill out this form and our team will contact you with volunteer
              opportunities that match your interests.
            </p>

            <form onSubmit={handleVolunteerSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--campaign-blue)] focus:border-transparent"
                    value={volunteerForm.name}
                    onChange={(e) =>
                      setVolunteerForm({
                        ...volunteerForm,
                        name: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--campaign-blue)] focus:border-transparent"
                    value={volunteerForm.email}
                    onChange={(e) =>
                      setVolunteerForm({
                        ...volunteerForm,
                        email: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--campaign-blue)] focus:border-transparent"
                    value={volunteerForm.phone}
                    onChange={(e) =>
                      setVolunteerForm({
                        ...volunteerForm,
                        phone: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Location (Ward/Community) *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--campaign-blue)] focus:border-transparent"
                    value={volunteerForm.location}
                    onChange={(e) =>
                      setVolunteerForm({
                        ...volunteerForm,
                        location: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Areas of Interest
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {volunteerOpportunities.map((opp) => (
                    <label key={opp.title} className="flex items-center">
                      <input
                        type="checkbox"
                        className="mr-2 w-4 h-4 text-[var(--campaign-blue)]"
                        value={opp.title}
                      />
                      <span className="text-gray-700">{opp.title}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Availability
                </label>
                <select
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--campaign-blue)] focus:border-transparent"
                  value={volunteerForm.availability}
                  onChange={(e) =>
                    setVolunteerForm({
                      ...volunteerForm,
                      availability: e.target.value,
                    })
                  }
                >
                  <option value="">Select your availability</option>
                  <option value="weekdays">Weekdays</option>
                  <option value="weekends">Weekends</option>
                  <option value="both">Both Weekdays & Weekends</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-[var(--campaign-blue)] text-white font-bold rounded-lg hover:bg-[var(--campaign-blue-light)] transition-colors text-lg"
              >
                Submit Application
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Support Campaign */}
      <section
        id="support"
        className="section-padding bg-[var(--campaign-green)] bg-opacity-5"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Support the Campaign
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Your financial support helps us reach more communities, expand our
            programs, and ensure active representation for Akure South and
            North.
          </p>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-t-4 border-[var(--campaign-green)]">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Campaign Account Details
            </h3>

            <div className="space-y-4 text-left max-w-md mx-auto mb-8">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Bank Name</p>
                <p className="text-lg font-semibold text-gray-900">
                  [Bank Name]
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Account Name</p>
                <p className="text-lg font-semibold text-gray-900">
                  Campaign 2026
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Account Number</p>
                <p className="text-2xl font-bold text-[var(--campaign-green)]">
                  0123456789
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-600">
              All contributions are in compliance with electoral laws. For
              transparency, donors may be acknowledged publicly unless otherwise
              requested.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section id="newsletter" className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[var(--campaign-blue)] to-[var(--campaign-blue-light)] rounded-2xl shadow-xl p-8 md:p-12 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">
              Stay Connected with Our Campaign
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Get updates on events, policy initiatives, and ways to get
              involved
            </p>

            <form
              onSubmit={handleNewsletterSubmit}
              className="max-w-md mx-auto"
            >
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-[var(--campaign-green)] text-white font-bold rounded-lg hover:bg-[var(--campaign-green-light)] transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* WhatsApp Connect */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Join Our WhatsApp Community
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Get real-time updates and connect directly with our campaign team
          </p>
          <a
            href="https://wa.me/[YourNumber]"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-10 py-4 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors text-lg"
          >
            <svg
              className="w-6 h-6 mr-3"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Join WhatsApp Community
          </a>
        </div>
      </section>
    </div>
  );
}
