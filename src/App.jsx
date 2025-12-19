import "./App.css";
import { FaArrowRight, FaPlus, FaChevronRight } from "react-icons/fa";

function App() {
  return (
    <>
      <header
        className="bg-gradient-to-b from-blue-900/90 via-blue-800/90 to-blue-900 bg-cover bg-center bg-no-repeat min-h-screen text-white py-8"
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
              Experienced, hand picked professionals to serve you at your
              doorstep
            </h2>
          </div>
        </div>

        <div className="custom-container">
          <div className="bg-white/30 h-48 mt-8 flex justify-center items-center text-3xl">
            Search box
          </div>
        </div>
      </header>

      <main className="custom-container">
        <section
          className="articles mt-8 flex flex-col md:flex-row gap-8"
          id="articles"
        >
          <div className="article flex-1 h-auto md:h-[500px] shadow-lg transition duration-500 hover:bg-yellow-400">
            <img
              src="./assets/images/article_1.jpg"
              alt="Article 1"
              className="w-full h-[300px] md:h-[400px] object-cover"
            />
            <div className="article-title flex items-center pl-5 pt-7 gap-4">
              <span className="flex items-center justify-center bg-yellow-400 rounded-full w-8 h-8 shadow-md">
                <FaArrowRight className="text-black text-sm" />
              </span>
              <p className="text-lg">Join test!</p>
            </div>
          </div>
          <div className="article flex-1 h-auto md:h-[500px] shadow-lg transition duration-500 hover:bg-yellow-400">
            <img
              src="./assets/images/article_2.jpg"
              alt="Article 2"
              className="w-full h-[300px] md:h-[400px] object-cover"
            />
            <div className="article-title flex items-center pl-5 pt-7 gap-4">
              <span className="flex items-center justify-center bg-yellow-400 rounded-full w-8 h-8 shadow-md">
                <FaArrowRight className="text-black text-sm" />
              </span>
              <p className="text-lg">Join test!</p>
            </div>
          </div>
          <div className="article flex-1 h-auto md:h-[500px] shadow-lg transition duration-500 hover:bg-yellow-400">
            <img
              src="./assets/images/article_3.jpg"
              alt="Article 3"
              className="w-full h-[300px] md:h-[400px] object-cover"
            />
            <div className="article-title flex items-center pl-5 pt-7 gap-4">
              <span className="flex items-center justify-center bg-yellow-400 rounded-full w-8 h-8 shadow-md">
                <FaArrowRight className="text-black text-sm" />
              </span>
              <p className="text-lg">Join test!</p>
            </div>
          </div>
        </section>

        <section
          className="why_housesale mt-20 flex flex-col lg:flex-row"
          id="why"
        >
          <div className="why_housesale_box flex-2 lg:w-2/3">
            <h2 className="text-3xl mb-9">Why housesale company?</h2>

            <div className="why_info flex items-center gap-8 mb-8 text-gray-700">
              <img src="./assets/images/why1.png" alt="" className="w-24" />
              <div>
                <p className="text-xl mb-2">Transparent pricing</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing.</p>
              </div>
            </div>
            <div className="why_info flex items-center gap-8 mb-8 text-gray-700">
              <img src="./assets/images/why2.png" alt="" className="w-24" />
              <div>
                <p className="text-xl mb-2">Experts only</p>
                <p>Lorem ipsum dolor sit amet, adipisicing.</p>
              </div>
            </div>
            <div className="why_info flex items-center gap-8 mb-8 text-gray-700">
              <img src="./assets/images/why3.png" alt="" className="w-24" />
              <div>
                <p className="text-xl mb-2">Fully equipped</p>
                <p>Lorem ipsum dolor sit. Lorem, ipsum dolor.</p>
              </div>
            </div>
          </div>
          <div className="why_housesale_image flex-1 lg:w-1/3 relative">
            <img
              src="./assets/images/why_img.jpg"
              alt=""
              className="w-full h-[300px] lg:h-auto object-cover"
            />
          </div>
        </section>

        <section
          className="phone bg-amber-50 p-8 md:p-12 flex flex-col text-xl mt-8"
          id="phone"
        >
          <h2 className="mt-0 mb-1">Book professionals from your phone</h2>
          <p className="text-gray-700">
            Enter your mobile number to get the professionals help
          </p>

          <div className="phone_input_box w-full md:w-96 relative mt-4">
            <input
              type="tel"
              placeholder="Fill your mobile number"
              className="w-full p-3"
            />
            <button className="absolute right-2 top-2 px-5 py-2 bg-yellow-400 border-none">
              Send
            </button>
          </div>
        </section>

        <section className="houses_section" id="houses">
          <h2 className="mt-12">More ideas and inspiration</h2>
          <div className="houses flex flex-wrap justify-between mt-4">
            <img
              src="./assets/images/why_img.jpg"
              alt="a house"
              className="w-full md:w-[24%] h-96 object-cover /mb-5"
            />
            <img
              src="./assets/images/article_3.jpg"
              alt="a house"
              className="w-full md:w-[24%] h-96 object-cover /mb-5"
            />
            <img
              src="./assets/images/article_2.jpg"
              alt="a house"
              className="w-full md:w-[24%] h-96 object-cover /mb-5"
            />
            <img
              src="./assets/images/article_1.jpg"
              alt="a house"
              className="w-full md:w-[24%] h-96 object-cover /mb-5"
            />
            <img
              src="./assets/images/article_2.jpg"
              alt="a house"
              className="w-full md:w-[24%] h-96 object-cover /mb-5"
            />
            <img
              src="./assets/images/article_3.jpg"
              alt="a house"
              className="w-full md:w-[24%] h-96 object-cover /mb-5"
            />
            <img
              src="./assets/images/why_img.jpg"
              alt="a house"
              className="w-full md:w-[24%] h-96 object-cover /mb-5"
            />
            <img
              src="./assets/images/article_1.jpg"
              alt="a house"
              className="w-full md:w-[24%] h-96 object-cover /mb-5"
            />
          </div>
        </section>

        <section className="collections_section" id="collections">
          <h2 className="mt-12">More ideas and inspiration</h2>
          <div className="collections flex flex-col lg:flex-row justify-between mt-8 mb-8 text-gray-700">
            <div className="description w-full lg:w-[48%]">
              <p className="mb-4">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ullam
                dolores nemo facilis vero quidem nam, cumque, quibusdam nulla
                repellat consectetur velit vitae magni voluptates repudiandae
                deleniti voluptate perferendis voluptatum ea.
              </p>
              <p className="mb-4">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Ducimus, delectus nobis facilis quos in tempore rerum inventore
                maxime ipsum ab quisquam esse natus. Sequi voluptatem hic,
                voluptatum perspiciatis unde repellendus! Soluta, eius debitis
                dignissimos sed ullam ipsa necessitatibus, exercitationem
                architecto sunt similique quo corrupti minus maxime nostrum modi
                dolorem molestiae optio. Aut laudantium, ipsam exercitationem
                nostrum ducimus sed dolore repreilis consequatur dolore
                temporibus ducimus sunt maiores ullam? Aspernatur blanditiis ex
                molestias? nesciunt praesentium aspernatur numquam voluptatum
                perferendis hic, labore ipsum inventore accusantium tempore
                consequatur? Harum, autem. Beatae maxime quibusdam eos dicta
                impedit odio sit veniam similique placeat, laudantium reiciendis
                corporis doloremque, quisquam voluptatum obcaecati suscipit
                provident ad porro, asperiores cum dolorem aliquid ex iure.
              </p>
              <button className="bg-yellow-400 border-none py-4 px-10 mx-auto lg:mx-0 block">
                More collections
              </button>
            </div>

            <div className="collection_images w-full lg:w-[48%] flex flex-col md:flex-row justify-between mt-8 lg:mt-0">
              <img
                src="./assets/images/article_1.jpg"
                alt="collection"
                className="w-full md:w-[30%] object-cover /object-right"
              />
              <img
                src="./assets/images/article_2.jpg"
                alt="collection"
                className="w-full md:w-[30%] object-cover /object-right"
              />
              <img
                src="./assets/images/article_3.jpg"
                alt="collection"
                className="w-full md:w-[30%] object-cover /object-right"
              />
            </div>
          </div>
        </section>

        <section></section>
      </main>

      <footer id="about_us" className="mt-24 bg-blue-900 text-gray-700 py-8">
        <div className="custom-container">
          <ul className="flex flex-wrap justify-between">
            <li>
              <a href="#" className="text-white no-underline">
                Daily services
              </a>
            </li>
            <li>
              <a href="#" className="text-white no-underline">
                Assembly services
              </a>
            </li>
            <li>
              <a href="#" className="text-white no-underline">
                Customer services
              </a>
            </li>
            <li>
              <a href="#" className="text-white no-underline">
                Contact us
              </a>
            </li>
            <li>
              <a href="#" className="text-white no-underline">
                Near me
              </a>
            </li>
            <li>
              <a href="#" className="text-white no-underline">
                Careers
              </a>
            </li>
            <li>
              <a href="#" className="text-white no-underline">
                Gift cards
              </a>
            </li>
            <li>
              <a href="#" className="text-white no-underline">
                About us
              </a>
            </li>
            <li>
              <a href="#" className="text-white no-underline">
                Contact us
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}

export default App;
