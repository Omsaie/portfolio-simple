import Link from "next/link";

export default function Education() {
  return (
    <div>
      <h1>My Portfolio</h1>

      {/* Navigation Menu */}
      <nav>
        <Link href="/">Personal</Link> |{" "}
        <Link href="/education">Education</Link> |{" "}
        <Link href="/skills">Skills</Link> |{" "}
        <Link href="/internship">Internship</Link>
      </nav>

      <hr />

      {/* Education Details */}
      <h2>Education Details</h2>

      <ul>
        <li>
          B.E (Computer science) 
        </li>

        <li>
          PUC - Guru Nanak PU College, Bidar (64%)
        </li>

        <li>
          SSLC - Completed
        </li>
      </ul>
    </div>
  );
}