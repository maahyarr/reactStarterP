import Articles from "./Articles";
import Coloctions from "./Coloctions";
import Gallery from "./Gallery";
import Phone from "./Phone";
import Why from "./Why";
export default function Main() {
  return (
    <main className="custom-container">
      <Articles />
      <Why />

      <Phone />

      <Gallery />
      <Coloctions />

      <section></section>
    </main>
  );
}
