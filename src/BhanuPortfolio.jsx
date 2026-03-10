import React from "react";

// Bhanu Prakash - Professional Portfolio Component (React + Tailwind CSS)
export default function BhanuPortfolio() {
  const projects = [
    {
      title: "Image Classification with CNNs",
      desc: "Real-world image datasets par CNNs train kiye with TensorFlow/Keras. Data augmentation use karke 92%+ accuracy achieve ki.",
      tags: ["TensorFlow", "Keras", "Python", "ML"]
    },
    {
      title: "Loan Approval Prediction",
      desc: "Logistic regression & decision trees use karke financial model banaya. Cleaned data, 85%+ accuracy. scikit-learn & pandas.",
      tags: ["scikit-learn", "pandas", "Python"]
    },
    {
      title: "Contact Keeper (MERN)",
      desc: "MongoDB, Express, React, Node.js use karke Contact Management web app. JWT auth aur secure password hashing ke saath.",
      tags: ["MongoDB", "Express.js", "React", "Node.js", "JWT"]
    },
    {
      title: "Amazon-Style E-Commerce Clone (Frontend)",
      desc: "Responsive frontend-only e-commerce clone with product listings, cart UI, and modern React practices.",
      tags: ["React", "HTML", "CSS"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Bhanu Prakash</h1>
            <p className="text-sm text-gray-600">3rd Year CSE • AI & ML Enthusiast • Full-stack / ML Projects</p>
          </div>
          <div className="space-x-3">
            <a href="/BhanuPrakash--JIETAUML22113%20(1).pdf" target="_blank" rel="noopener noreferrer" className="inline-block px-4 py-2 border rounded-lg text-sm">
              Resume (PDF)
            </a>
            <a href="https://github.com/bhanuprakash0312" target="_blank" rel="noreferrer" className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm">GitHub</a>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-extrabold mb-3">Hi, I'm Bhanu. I build web apps & AI solutions.</h2>
            <p className="text-gray-700 mb-4">I specialize in React, Node.js, Express, MongoDB, Python, and AI/ML projects. I enjoy building full-stack applications and machine learning pipelines for real-world use cases.</p>
            <div className="flex gap-3">
              <a href="#projects" className="px-4 py-2 bg-indigo-600 text-white rounded-lg">See Projects</a>
              <a href="mailto:bhanuprajapat742@gmail.com" className="px-4 py-2 border rounded-lg">Contact</a>
            </div>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow">
            <h3 className="font-semibold mb-2">Key Skills</h3>
            <div className="flex flex-wrap gap-2">
              {['JavaScript','React','Node.js','Express','MongoDB','Python','AI/ML','Deep Learning','Data Mining'].map(skill => (
                <span key={skill} className="px-3 py-1 border rounded-full text-sm">{skill}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="mt-12">
          <h3 className="text-2xl font-bold mb-4">Selected Projects</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map(p => (
              <article key={p.title} className="bg-white p-5 rounded-2xl shadow-sm">
                <h4 className="font-semibold text-lg">{p.title}</h4>
                <p className="text-gray-600 mt-2">{p.desc}</p>
                <div className="flex gap-2 mt-4">
                  {p.tags.map(t => <span key={t} className="text-xs px-2 py-1 border rounded-md">{t}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-white p-5 rounded-2xl shadow-sm">
            <h4 className="font-semibold">Experience & Projects</h4>
            <ul className="mt-3 list-disc pl-5 text-gray-700">
              <li>Backend APIs with Node.js, Express, MongoDB (CRUD, authentication, JWT).</li>
              <li>React frontends with hooks, state management, and API integration.</li>
              <li>AI & ML pipelines in Python — essay generation, classification models, and automation.</li>
            </ul>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm">
            <h4 className="font-semibold">Education</h4>
            <p className="mt-3 text-gray-700">B.Tech 3rd Year — Computer Science & Engineering (Specialization: AI & ML)</p>
          </div>
        </section>

        <section className="mt-12 bg-white p-6 rounded-2xl shadow-sm">
          <h4 className="font-semibold mb-3">Get in touch</h4>
          <p className="text-gray-700 mb-4">Email: <a href="mailto:bhanuprajapat742@gmail.com" className="underline">bhanuprajapat742@gmail.com</a> • Location: Jodhpur, Rajasthan</p>
          <div className="flex gap-3">
            <a href="http://www.linkedin.com/in/bhanu-prakash-44657a284" target="_blank" rel="noreferrer" className="px-4 py-2 border rounded">LinkedIn</a>
          </div>
        </section>

        <footer className="mt-12 text-center text-sm text-gray-500">Built by Bhanu Prakash · Portfolio</footer>
      </main>
    </div>
  );
}
