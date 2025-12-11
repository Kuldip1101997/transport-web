import React from "react";

function MultimodalLogistics() {
  return (
    <div className=" min-h-screen bg-white">
      <section
        className="md:h-96 h-auto bg-custom-bg"
        style={{
          backgroundImage: `url(ross-sneddon-b.jpg)`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="md:h-96 h-auto bg-custom-bg">
          <div className=" flex-col justify-center items-start ">
            <p className="text-white pt-10 md:pr-0 pr-10	md:pl-20 pl-10  md:text-left">
              <a className="px-1  md:text-base text-xs">Home</a>
              <span className="pl-2 pr-2">|</span>
              <a className="px-1  md:text-base text-xs font-medium">
                Multimodal Logistics
              </a>
            </p>
          </div>
          <div className="flex flex-col justify-center items-center md:p-0 p-8">
            <p className="text-white md:text-xl	 text-4xl text-center font-medium md:pt-20 mb-5">
              OUR SERVICES
            </p>
            <p className="text-white md:text-5xl text-4xl text-center md:font-bold font-medium  mb-5">
              Multimodal Logistics
            </p>
            <p className="text-white md:text-xl text-base	 text-center md:w-1/2 md:mb-0 mb-5">
              By leveraging the strength of our partnerships, we are able to
              facilitate imports and exports that require more than one mode of
              transport.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MultimodalLogistics;
