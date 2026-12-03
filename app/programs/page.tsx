import type { Metadata } from "next";
import { ProgramList } from "@/components/program-list";

export const metadata: Metadata = {
  title: "Swimming Programs",
  description: "Find swimming lessons for toddlers, children, teens, and adults in Embu, plus competitive training and water treading.",
};

export default function ProgramsPage() {
  return (
    <div className="public-page">
      <section className="site-width public-section" aria-labelledby="programs-title">
        <header className="public-page-intro">
          <p className="public-kicker">Lessons in Embu</p>
          <h1 id="programs-title" className="public-heading public-heading-large">Swimming programs</h1>
          <p>Start with the basics, build up to longer swims, or work on the skills you need for your next race.</p>
        </header>
        <ProgramList />
      </section>
    </div>
  );
}
