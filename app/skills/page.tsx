import Link from "next/link";

export default function Skills() {
  return (
    <div>
      <h1>My Portfolio</h1>

     
      <nav>
        <Link href="/">Personal</Link> |{" "}
        <Link href="/education">Education</Link> |{" "}
        <Link href="/skills">Skills</Link> |{" "}
        <Link href="/internship">Internship</Link>
      </nav>

      <hr />

      
      <h2>My Skills</h2>

      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript (Basic)</li>
        <li>React (Basic)</li>
        <li>Node.js (Beginner)</li>
        <li>MS Office</li>
      </ul>
    </div>
  );
}