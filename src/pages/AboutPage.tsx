import { Link } from 'react-router';

export function AboutPage() {
  return (
    <section>
      <h1>About</h1>
      <p>Character Catalog built for the RS School React course.</p>
      <p>Author: Abenezer</p>
      <a href="https://rs.school/courses/reactjs">RS School React Course</a>
      <p>
        <Link to="/characters">Back to characters</Link>
      </p>
    </section>
  );
}
