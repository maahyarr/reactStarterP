import Logo from "./Logo";
import Menu from "./Menu";
import Search from "./Search";
import Title from "./Title";

export default function Header() {
  return (
    <header
      className="bg-linear-to-b from-blue-900/90 via-blue-800/90 to-blue-900 bg-cover bg-center bg-no-repeat min-h-screen text-white py-8"
      style={{ backgroundImage: "url('./assets/images/header_bg.jpg')" }}
    >
      <nav className="custom-container flex items-center justify-between">
        <Logo />
        <Menu />
      </nav>
      <Title/>
      <Search/>
     

      
    </header>
  );
}
