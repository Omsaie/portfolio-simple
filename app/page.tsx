import Link from "next/link";

export default function Home() {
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

      <h2>Personal Details</h2>
      <p>Name: OM SAI</p>
      <p>Phone: 8088696297</p>
      <p>Location: Bidar, Karnataka</p>
      <p>Languages: Kannada, Hindi, English, Marathi</p>
    </div>
  );
}