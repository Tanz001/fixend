import { useParams } from "react-router-dom";
import { useState } from "react";
import { projects } from "./projectsdata";

export function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  const [mainMedia, setMainMedia] = useState(project?.images?.[0]);

  if (!project)
    return (
      <div className="p-10 text-gray-900 dark:text-white">Project not found.</div>
    );

  const isVideo = (file) =>
    file.endsWith(".mp4") || file.endsWith(".webm") || file.endsWith(".ogg");

  return (
    <div className="p-6 max-w-5xl mx-auto text-gray-900 dark:text-gray-100">
      {/* Render Video or Image */}
      <div className="w-full h-[400px] mb-4 rounded-lg overflow-hidden">
        {isVideo(mainMedia) ? (
          <video
            src={mainMedia}
            controls
            autoPlay
            loop
            muted
            className="w-full h-full object-contain rounded-lg"
          />
        ) : (
          <img
            src={mainMedia}
            alt=""
            className="w-full h-full object-contain rounded-lg"
          />
        )}
      </div>

      {/* Thumbnails */}
      <div className="flex gap-3 overflow-x-auto mb-4">
        {project.images.map((img, i) => (
          <div key={i} onClick={() => setMainMedia(img)} className="cursor-pointer">
            {isVideo(img) ? (
              <video
                src={img}
                muted
                className={`h-20 w-32 object-cover rounded-md border-2 ${
                  img === mainMedia ? "border-primary" : "border-transparent"
                }`}
              />
            ) : (
              <img
                src={img}
                alt=""
                className={`h-20 w-32 object-cover rounded-md border-2 ${
                  img === mainMedia ? "border-primary" : "border-transparent"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Title and Summary */}
      <h1 className="text-3xl font-bold mb-2">{project.title}</h1>

      <div className="mb-6 space-y-4">
        <p className="text-lg text-gray-700 dark:text-gray-300">{project.summary}</p>

        <div>
          <h3 className="text-xl font-semibold mb-2">Key Features</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
            {project.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tech Stack */}
      <h2 className="text-xl font-semibold mb-2">Tech Stack</h2>
      <div className="flex gap-2 flex-wrap">
        {project.tech.map((tech, i) => (
          <span
            key={i}
            className="bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-1 rounded-full text-sm"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
