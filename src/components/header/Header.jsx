export default function Header() {
  return (
    <header
      className="bg-linear-to-b from-blue-900/90 via-blue-800/90 to-blue-900 bg-cover bg-center bg-no-repeat min-h-screen text-white py-8"
      style={{ backgroundImage: "url('./assets/images/header_bg.jpg')" }}
    >
      <nav className="custom-container flex items-center justify-between">
        <div className="text-2xl font-bold">
          HOUS<span className="text-yellow-400">ESALE</span>
        </div>
        <ul className="flex gap-4">
          <li>
            <a href="#articles" className="text-white no-underline">
              Contents
            </a>
          </li>
          <li>
            <a href="#why" className="text-white no-underline">
              Why Housesale
            </a>
          </li>
          <li>
            <a href="#phone" className="text-white no-underline">
              Book people
            </a>
          </li>
          <li>
            <a href="#houses" className="text-white no-underline">
              Homes
            </a>
          </li>
          <li>
            <a href="#collections" className="text-white no-underline">
              More collections
            </a>
          </li>
          <li>
            <a href="#about_us" className="text-white no-underline">
              About us
            </a>
          </li>
        </ul>
      </nav>

      <div className="custom-container">
        <div className="mt-28 w-full md:w-3/4">
          <h1 className="text-4xl md:text-6xl font-bold">
            Quality home services, on demand
          </h1>
          <h2 className="text-xl md:text-2xl mt-4">
            Experienced, hand picked professionals to serve you at your doorstep
          </h2>
        </div>
      </div>

      <div className="custom-container">
        <div className="bg-white/30 h-48 mt-8 flex justify-center items-center text-3xl">
          Search box
        </div>
      </div>
    </header>
  );
}
