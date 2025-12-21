import React from 'react'

export default function Why() {
  return (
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
              className="w-full h-75 lg:h-auto object-cover"
            />
          </div>
        </section>
  )
}
