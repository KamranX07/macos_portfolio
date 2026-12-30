import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

import { NavBar, Welcome, Dock, Home, MobileHome, MobileStatusBar } from "#components";
import { Terminal, Safari, Resume, Finder, Text, Image, Contact, Photos, Archive } from "#windows";

gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <main>
      <NavBar />
      <Welcome />
      <Dock />
      <MobileHome />

      <Terminal />
      <Safari />
      <Resume />
      <Finder />
      <Text />
      <Image />
      <Contact />
      <Home />
      <Photos />
      <Archive />
      <MobileStatusBar />
    </main>
  );
};

export default App