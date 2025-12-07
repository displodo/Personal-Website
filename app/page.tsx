import Header from "@/components/Header";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <>
      <Header />

      <main className="max-w-5xl mx-auto p-6">
        <section className="mb-12">
          <h1 className="text-4xl font-bold mb-4">
            Firmware • Embedded • FPGA
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Electrical engineering student focused on embedded firmware,
            RTOS systems, and FPGA digital design using Verilog.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-6">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
