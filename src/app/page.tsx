import Header from "./components/header";
import AboutMe from "./components/aboutMe";
import Introduce from "./components/introduce";
import Projects from "./components/projects"

export default function Home() {
  return (
    <>
      <Header />
      <main className="md:absolute md:left-96 ml-12 md:p-5 mr-5 md:mr-0">
        <Introduce />
        <AboutMe />
        <div></div>
        <Projects />
      </main>
    </>
  )
}
