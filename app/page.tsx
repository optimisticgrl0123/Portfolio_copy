import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen">
      <ScrollyCanvas />
      <Experience />
      <Projects />
      <footer className="py-12 text-center text-gray-500 text-sm">
        <div className="mb-4 space-x-6">
          <span>7415339981</span>
          <span>shweta.0610singh0610@gmail.com</span>
        </div>
        © {new Date().getFullYear()} Shweta Singh.
      </footer>
    </main>
  );
}
