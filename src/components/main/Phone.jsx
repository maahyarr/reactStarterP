import React from "react";

export default function Phone() {
  return (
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
  );
}
