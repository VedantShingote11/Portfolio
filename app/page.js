import Image from "next/image";

export default function Home() {
  return (
    <main className="h-full w-full snap-y snap-mandatory overflow-scroll scroll-smooth no-scrollbar flex flex-col gap-1">

      <section className="w-full snap-start bg-linear-to-br from-slate-100 to-slate-300 flex flex-col items-center justify-center px-10 py-10">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center max-w-7xl">

          <div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-gray-900">
              Hello, I’m <br />
              <span className="text-gray-900">Vedant</span>
            </h1>

            <p className="mt-6 text-gray-700 text-lg leading-relaxed max-w-xl">
              I’m a passionate <span className="text-purple-600 font-semibold">Web Developer</span>
              and <span className="text-purple-600 font-semibold">AI/ML Enthusiast</span> who loves building
              scalable web solutions. I enjoy exploring new technologies and creating
              impactful projects that solve real-world problems.
            </p>

            <div className="mt-6 bg-white/70 backdrop-blur-sm border-l-4 border-purple-600 p-4 rounded-xl shadow-sm max-w-xl">
              <p className="text-gray-900 font-semibold text-lg mb-2">Achievements</p>

              <ul className="text-gray-700 space-y-1 text-[17px]">
                <li>• <span className="text-purple-600 font-medium">International Hackathon Winner</span></li>
                <li>• LeetCode problem solver — <span className="text-purple-600 font-medium">Rating: 1636</span></li>
              </ul>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="rounded-3xl shadow-2xl bg-white p-5 hover:shadow-purple-200 transition-all duration-300">
              <Image
                src="/assets/my-profile.jpg"
                alt="profile"
                width={280}
                height={450}
                className="rounded-2xl object-cover"
                priority
                style={{ width: "100%", maxWidth: "280px", height: "auto", aspectRatio: "280/450" }}
              />
            </div>
          </div>

        </div>

        <div className="flex items-center gap-2 mt-10 cursor-pointer group">
          <p className="text-lg font-medium text-gray-800 group-hover:text-purple-600 transition">
            See my Skills & Projects
          </p>

          <Image
            src="/assets/down.png"
            alt="down"
            width={22}
            height={22}
            className="group-hover:translate-y-1 transition-transform duration-300"
          />
        </div>

      </section>


      <section className="w-full snap-start bg-linear-to-br from-slate-100 to-slate-300
  flex items-start justify-center py-9 px-6">

        <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-gray-900">

          {/* Frameworks & Technologies */}
          <div className="p-5 bg-white/80 backdrop-blur-sm rounded-2xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">Frameworks & Technologies</h2>

            <div className="grid grid-cols-2 gap-3 text-lg">
              {[
                ["react", "React"],
                ["nextjs", "Next.js"],
                ["nodejs", "Node.js"],
                ["express", "Express"],
                ["tailwindcss", "Tailwind CSS"],
                ["typescript", "TypeScript"]
              ].map(([icon, label], i) => (
                <div key={i} className="flex items-center gap-2">
                  <img src={`/assets/${icon}.png`} className="w-7 h-7" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 bg-white/80 backdrop-blur-sm rounded-2xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">Databases</h2>

            <div className="grid grid-cols-2 gap-3 text-lg">
              {[
                ["mysql", "MySQL"],
                ["mongodb", "MongoDB"],
                ["firebase", "Firebase"]
              ].map(([icon, label], i) => (
                <div key={i} className="flex items-center gap-3">
                  <img src={`/assets/${icon}.png`} className="w-7 h-7" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 bg-white/80 backdrop-blur-sm rounded-2xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">Programming Languages</h2>

            <div className="grid grid-cols-2 gap-3 text-lg">
              {[
                ["java", "Java"],
                ["cpp", "C++"],
                ["javascript", "Javascript"],
                ["python", "Python"]
              ].map(([icon, label], i) => (
                <div key={i} className="flex items-center gap-2">
                  <img src={`/assets/${icon}.png`} className="w-7 h-7" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 bg-white/80 backdrop-blur-sm rounded-2xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">Scalable System Tech</h2>

            <div className="grid grid-cols-2 gap-3 text-lg">
              {[
                ["redis", "Redis"],
                ["kafka", "Kafka"],
                ["docker", "Docker"],
                ["socket", "Socket.IO"]
              ].map(([icon, label], i) => (
                <div key={i} className="flex items-center gap-2">
                  <img src={`/assets/${icon}.png`} className="w-7 h-7" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 bg-white/80 backdrop-blur-sm rounded-2xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">Tools & Platforms</h2>

            <div className="grid grid-cols-3 gap-3 text-lg">
              {[
                ["git", "Git"],
                ["github", "GitHub"],
                ["postman", "Postman"]
              ].map(([icon, label], i) => (
                <div key={i} className="flex items-center gap-2">
                  <img src={`/assets/${icon}.png`} className="w-7 h-7" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 bg-white/80 backdrop-blur-sm rounded-2xl shadow-md lg:col-span-3">
            <h2 className="text-xl font-semibold mb-4">Exploring</h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-lg">
              {[
                ["ml", "Machine Learning (ML)"],
                ["rag", "RAG Systems"],
                ["agent", "AI Agents"],
                ["langchain", "LangChain"],
                ["langgraph", "LangGraph"]
              ].map(([icon, label], i) => (
                <div key={i} className="flex items-center gap-2">
                  <img src={`/assets/${icon}.png`} className="w-7 h-7" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>


      <section className="w-full snap-start bg-linear-to-br from-slate-100 to-slate-300 flex items-center justify-center text-5xl py-7">

        <div className="w-full max-w-6xl h-full overflow-scroll scroll-smooth no-scrollbar mx-auto p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-md border border-white/10 flex flex-col gap-7">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="w-full aspect-video rounded-xl overflow-hidden shadow-lg">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/sUso1xtWvE0"
                title="Project Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            <div className="space-y-4 text-gray-900">

              <h2 className="text-2xl font-semibold">Sudhaar</h2>

              <p className="text-gray-700 text-base leading-relaxed">
                <span className="text-purple-600 font-medium">AI-powered waste reporting system</span> where users click a photo, the AI validates it, and it’s sent to the municipal dashboard. Admins assign cleanup drivers with optimized routes, and the cycle closes once the driver marks it completed.

              </p>

              {/* Achievements */}
              <div className="bg-white/70 backdrop-blur-sm p-3 rounded-xl border border-gray-300/60">
                <h3 className="text-lg font-semibold text-purple-600">Achievements</h3>
                <p className="text-gray-800 text-sm mt-1">🏆Thematic Winner — Earth International Hackathon 2025</p>
              </div>

              {/* Tech Stack */}
              <div className="bg-white/70 backdrop-blur-sm p-3 rounded-xl border border-gray-300/60">
                <h3 className="text-lg font-semibold text-purple-600">Tech Stack</h3>
                <p className="text-gray-800 text-sm mt-1">
                  Next.js • Flutter • Firebase • Vision Transformer (ML Model)
                </p>
              </div>
            </div>
          </div>

          <div className="w-full border-t border-gray-600/50 my-8"></div>

          <div className=" flex flex-col gap-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div className="w-full aspect-video rounded-xl overflow-hidden shadow-lg">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/8s_Dzi0VKq0"
                  title="Project Demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>

              <div className="space-y-4 text-gray-900">

                <h2 className="text-2xl font-semibold">E-commerce ordering system using - Apache Kafka</h2>

                <div className="text-gray-700 text-base leading-relaxed">
                  Using <span className="text-purple-600 font-medium">Kafka</span> stimulating amazon order system .
                  <div>Implemented - Producer(User) , Kafka Client , Consumer(Database , Inventory service , Payments service)</div>
                </div>

                <div className="bg-white/70 backdrop-blur-sm p-3 rounded-xl border border-gray-300/60">
                  <h3 className="text-lg font-semibold text-purple-600">Tech Stack</h3>
                  <p className="text-gray-800 text-sm mt-1">
                    Next.js • MongoDB • Kafka • Docker
                  </p>
                </div>


              </div>
            </div>
            <div className="architecture w-full space-y-2">
              <p className="text-lg font-semibold">Architecture</p>

              <div className="w-full">
                <Image
                  src="/assets/kafkaArci.png"
                  alt="architecture"
                  width={1200}
                  height={600}
                  className="w-full h-auto rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>

          <div className="w-full border-t border-gray-600/50 my-8"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="w-full aspect-video rounded-xl overflow-hidden shadow-lg">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/GxdaKvQbAH4"
                title="Project Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            <div className="space-y-4 text-gray-900">

              <h2 className="text-2xl font-semibold">EpiPredict</h2>

              <p className="text-gray-700 text-base leading-relaxed">
                <span className="text-purple-600 font-medium">AI-powered vector-borne disease prediction system</span> that forecasts disease outbreaks using real-time weather factors such as temperature, humidity, and precipitation, and provides state- and district-level analysis for early awareness.
              </p>

              <div className="bg-white/70 backdrop-blur-sm p-3 rounded-xl border border-gray-300/60">
                <h3 className="text-lg font-semibold text-purple-600">Tech Stack</h3>
                <p className="text-gray-800 text-sm mt-1">
                  React • Express • MongoDB • Gradient Boosting / Random Forest (ML Models)
                </p>
              </div>
            </div>
          </div>
        </div>

      </section>

    </main>
  );
}

