"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Linkedin, Twitter } from "lucide-react"

export function Team() {
  const teamMembers = [
    {
      name: "Ankith Subramanya",
      role: "Co-founder & CEO",
      image: "/placeholder.svg?height=200&width=200",
      bio: "Previously a software engineer at Scale AI, where he built the infrastructure for contributor growth and Gen AI data labelling operations. He holds a bachelors degree in Computer Science from the University of Illinois at Urbana-Champaign.",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Ananth Subramanya",
      role: "Co-founder & CTO",
      image: "/placeholder.svg?height=200&width=200",
      bio: "CTO of MangoDesk. Previously founded Lumio, a software firm with seven-figure revenue, serving Fortune 500 clients and enterprises. He holds a bachelors degree in Computer Science from the University of Wisconsin-Madison.",
      linkedin: "#",
      twitter: "#",
    },
  ]

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Meet Our Founders</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experienced entrepreneurs and engineers dedicated to revolutionizing talent acquisition through AI.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-white"
            >
              <CardContent className="p-8 text-center">
                {/* Photo */}
                <div className="relative mb-6">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-40 h-40 rounded-full mx-auto object-cover shadow-lg group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 w-40 h-40 rounded-full mx-auto bg-gradient-to-br from-yellow-400/20 to-orange-500/20 group-hover:opacity-100 opacity-0 transition-opacity duration-300"></div>
                </div>

                {/* Info */}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-yellow-600 font-medium mb-6 text-lg">{member.role}</p>
                <p className="text-gray-600 leading-relaxed mb-8">{member.bio}</p>

                {/* Social Links */}
                <div className="flex justify-center space-x-4">
                  <a
                    href={member.linkedin}
                    className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-yellow-100 hover:text-yellow-600 transition-colors"
                  >
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a
                    href={member.twitter}
                    className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-yellow-100 hover:text-yellow-600 transition-colors"
                  >
                    <Twitter className="w-6 h-6" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission Statement */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-3xl p-8 lg:p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">Our Mission</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              To democratize access to global talent by leveraging AI technology that eliminates bias, reduces hiring
              time, and ensures perfect matches between candidates and roles. We believe that the right talent should
              find the right opportunity, regardless of geographical boundaries.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
