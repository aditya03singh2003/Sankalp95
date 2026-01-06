export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-sankalp-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-sankalp-900">About Sankalp95 Coaching</h1>
            <p className="text-lg md:text-xl text-sankalp-700 mb-8">
              Empowering students to achieve academic excellence and realize their full potential since 2010.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-sankalp-800">Our Mission</h2>
              <p className="text-lg mb-6 text-gray-700">
                At Sankalp95 Coaching, our mission is to provide high-quality education and guidance to students,
                helping them achieve their academic goals and realize their full potential.
              </p>
              <p className="text-lg text-gray-700">
                We believe that every student has unique abilities and learning styles. Our personalized approach
                ensures that each student receives the attention and support they need to excel.
              </p>
            </div>
            <div className="bg-sankalp-100 p-8 rounded-lg shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-sankalp-500 rounded-full flex items-center justify-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-sankalp-800">Our Vision</h3>
              </div>
              <p className="text-gray-700">
                To be the leading educational institution that transforms students into confident, knowledgeable
                individuals ready to face the challenges of competitive exams and future careers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-16 bg-sankalp-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center text-sankalp-800">Our Approach</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Personalized Learning', desc: 'We tailor our teaching methods to match each student\'s learning style and pace.' },
              { title: 'Expert Faculty', desc: 'Our teachers are experienced professionals with deep subject knowledge.' },
              { title: 'Comprehensive Support', desc: 'Beyond academics, we provide mentoring and guidance for overall development.' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-lg shadow-md transition-transform duration-300 hover:scale-105">
                <div className="w-16 h-16 bg-sankalp-500 rounded-full flex items-center justify-center mb-6 mx-auto" />
                <h3 className="text-xl font-semibold mb-4 text-center text-sankalp-800">{item.title}</h3>
                <p className="text-gray-700 text-center">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center text-sankalp-800">Our History</h2>
            <div className="bg-sankalp-50 p-8 rounded-lg shadow-md">
              <p className="text-lg mb-6 text-gray-700">
                Founded in 2010 by <span className="font-semibold text-sankalp-800">Pankaj Chauhan</span>, Sankalp95 Coaching has grown from a small tutoring center to a comprehensive
                educational institution serving hundreds of students each year.
              </p>
              <p className="text-lg mb-6 text-gray-700">
                With a vision to provide quality education accessible to all, Pankaj Chauhan established Sankalp95 
                to bridge the gap between students and their academic goals. His dedication and passion for teaching 
                has helped countless students achieve success in their academic journey.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-8 mt-8">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-sankalp-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">10+</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sankalp-800">Years of Excellence</h4>
                    <p className="text-gray-600">Dedicated to student success</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-sankalp-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">PC</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sankalp-800">Pankaj Chauhan</h4>
                    <p className="text-gray-600">Founder & Director</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
