import Navbar from "../components/Navbar";
import TypingHero from "../components/TypingHero";
import AnimatedWaves from "../components/AnimatedWaves";
import Landing from "../components/Landing";
import Chatbot from "../components/Chatbot";

export default function Home() {
  return (
    <main className="homepage-container">
      <AnimatedWaves />
      <Navbar />
      <section className="hero-section">
        <TypingHero />
        <div className="subheading">
          METRICS EVERY PRO MUST KNOW
        </div>
      </section>
      <Landing/>
      <Chatbot/>
    </main>
  );
}
