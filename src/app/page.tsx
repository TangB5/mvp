import Collaborate from "./component/COLLABORAT";
import Gallery from "./component/GALLERI";
import Hero from "./component/HERO";
import Proverbs from "./component/PROVERBS";

export default function Home() {
  return (
      <>
         <Hero/>
         <Proverbs/>
         <Gallery/>
         <Collaborate/>
        </>
  )
}