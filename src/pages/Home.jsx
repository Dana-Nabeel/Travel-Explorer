import { useSearchParams } from "react-router-dom";
import Hero from "../components/Hero";
import Destinations from "../components/Destinations";
import Banner from "../components/Banner";
import Experiences from "../components/Experiences";
import Quotes from "../components/Quotes";
import Inspiration from "../components/Inspiration";
import usePageTitle from "../hooks/usePageTitle";

export default function Home({ introDelay }) {
  usePageTitle();
  const [, setParams] = useSearchParams();

  // Experiences cards filter the destinations grid, then bring it into view
  const pickCategory = (c) => {
    setParams({ cat: c }, { preventScrollReset: true });
    document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Hero introDelay={introDelay} />
      <Destinations />
      <Banner />
      <Experiences onPick={pickCategory} />
      <Quotes />
      <Inspiration />
    </>
  );
}
