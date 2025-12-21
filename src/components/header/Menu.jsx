import { text } from "@fortawesome/fontawesome-svg-core";
import React from "react";

export default function Menu() {
  const menueItems = [
    {
      text: "contents",
      url: "#articles",
    },
    {
      text: "why HouseSale",
      url: "#why",
    },
    {
      text: "Book people",
      url: "#phone",
    },
    {
      text: "Homes",
      url: "#houses",
    },
    {
      text: "collections",
      url: "#collections",
    },
    {
      text: "about_us",
      url: "#about_us",
    },
  ];
  return (
    <ul className="hidden sm:flex gap-4">
      {menueItems.map((item) => {
        return (
          <li>
            <a href={item.url} className="text-white no-underline">
              {item.text}
            </a>
          </li>
        );
      })}
      {/* <li>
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
      </li> */}
    </ul>
  );
}
