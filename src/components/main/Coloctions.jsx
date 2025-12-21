import React from "react";

export default function Coloctions() {
  return (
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
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus,
            delectus nobis facilis quos in tempore rerum inventore maxime ipsum
            ab quisquam esse natus. Sequi voluptatem hic, voluptatum
            perspiciatis unde repellendus! Soluta, eius debitis dignissimos sed
            ullam ipsa necessitatibus, exercitationem architecto sunt similique
            quo corrupti minus maxime nostrum modi dolorem molestiae optio. Aut
            laudantium, ipsam exercitationem nostrum ducimus sed dolore
            repreilis consequatur dolore temporibus ducimus sunt maiores ullam?
            Aspernatur blanditiis ex molestias? nesciunt praesentium aspernatur
            numquam voluptatum perferendis hic, labore ipsum inventore
            accusantium tempore consequatur? Harum, autem. Beatae maxime
            quibusdam eos dicta impedit odio sit veniam similique placeat,
            laudantium reiciendis corporis doloremque, quisquam voluptatum
            obcaecati suscipit provident ad porro, asperiores cum dolorem
            aliquid ex iure.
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
  );
}
