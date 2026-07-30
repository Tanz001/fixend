import { useNavigate } from "react-router-dom";
 import { projects } from "./projectsdata"; // Assuming projects data is exported from this file

export function Projects() {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-muted/10">

        <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Our <span className="tech-gradient bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
Here’s a glimpse of the awesome projects we’ve built with passion and purpose.            </p>
          </div>

      <div className="container mx-auto px-4">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div key={project.slug} className="relative group rounded-xl overflow-hidden cursor-pointer">
              <img
                src={project.images[0]}
                alt=""
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                <button
                  onClick={() => navigate(`/projects/${project.slug}`)}
                  className="bg-white text-black px-4 py-2 rounded-lg font-semibold hover:bg-gray-100"
                >
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
