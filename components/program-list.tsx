import Link from "next/link";
import { PROGRAM_DETAILS, PROGRAMS } from "@/lib/constants";

export function ProgramList() {
  return (
    <ul className="program-list">
      {PROGRAMS.map((program) => (
        <li key={program} className="program-list-row">
          <strong>{program}</strong>
          <p>{PROGRAM_DETAILS[program].description}</p>
          <Link href={{ pathname: "/book", query: { program } }} className="public-text-link">
            <span aria-hidden="true">Book</span>
            <span className="sr-only">Book {program}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
