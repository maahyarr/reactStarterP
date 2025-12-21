import React from 'react'
import { FaArrowRight, FaPlus, FaChevronRight } from "react-icons/fa";

export default function Articles() {
  return (
     <section
          className="articles mt-8 flex flex-col md:flex-row gap-8"
          id="articles"
        >
          <div className="article flex-1 h-auto md:h-125 shadow-lg transition duration-500 hover:bg-yellow-400">
            <img
              src="./assets/images/article_1.jpg"
              alt="Article 1"
              className="w-full h-75 md:h-100 object-cover"
            />
            <div className="article-title flex items-center pl-5 pt-7 gap-4">
              <span className="flex items-center justify-center bg-yellow-400 rounded-full w-8 h-8 shadow-md">
                <FaArrowRight className="text-black text-sm" />
              </span>
              <p className="text-lg">Join test!</p>
            </div>
          </div>
          <div className="article flex-1 h-auto md:h-125 shadow-lg transition duration-500 hover:bg-yellow-400">
            <img
              src="./assets/images/article_2.jpg"
              alt="Article 2"
              className="w-full h-75 md:h-100 object-cover"
            />
            <div className="article-title flex items-center pl-5 pt-7 gap-4">
              <span className="flex items-center justify-center bg-yellow-400 rounded-full w-8 h-8 shadow-md">
                <FaArrowRight className="text-black text-sm" />
              </span>
              <p className="text-lg">Join test!</p>
            </div>
          </div>
          <div className="article flex-1 h-auto md:h-125 shadow-lg transition duration-500 hover:bg-yellow-400">
            <img
              src="./assets/images/article_3.jpg"
              alt="Article 3"
              className="w-full h-75 md:h-100 object-cover"
            />
            <div className="article-title flex items-center pl-5 pt-7 gap-4">
              <span className="flex items-center justify-center bg-yellow-400 rounded-full w-8 h-8 shadow-md">
                <FaArrowRight className="text-black text-sm" />
              </span>
              <p className="text-lg">Join test!</p>
            </div>
          </div>
        </section>
  )
}
