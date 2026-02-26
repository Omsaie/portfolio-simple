import Link from "next/link";

export default function Internship() {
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

     
      <h2>Full Stack Learning Internship</h2>

      <p>During my Full Stack Internship, I learned the following concepts:</p>

      <ul>
        <li>HTML & CSS Fundamentals</li>
        <li>JavaScript Basics</li>
        <li>DOM Manipulation</li>
        <li>React Basics</li>
        <li>Node.js Introduction</li>
        <li>next.js</li>
        <li>Creating Simple Projects</li>
      </ul>
    </div>
  );
}