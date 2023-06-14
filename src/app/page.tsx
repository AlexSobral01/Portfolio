import Header from "./components/header";
import AboutMe from "./components/aboutMe";
import Introduce from "./components/introduce";

export default function Home() {
  return (
    <>
      <Header />
      <main className="md:absolute md:left-96 ml-20 md:p-5 mr-5 md:mr-0">
        <Introduce />
        <AboutMe />
      </main>
    </>
  )
}
