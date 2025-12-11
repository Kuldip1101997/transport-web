import React from "react";

function OurServices() {
  return (
    <section className="md:min-h-fit h-auto">
      <div
        className="h-4/5	"
        style={{
          backgroundImage: `url(service-european.jpg)`,
          backgroundSize: "100% 50%",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="flex flex-col justify-center items-center h-4/6	 p-8">
          <p className=" text-red-600 md:text-lg text-sm		font-normal	pt-7	">
            OUR SERVICES
          </p>
          <p className="text-white md:text-3xl	text-2xl	md:font-bold  font-medium		py-4	">
            What can we do for you?
          </p>
          <p className="text-white md:text-xl text-base		font-medium	md:w-1/2 text-center pb-7	">
            We pride ourselves on our exceptional service. Each consignment is
            planned, managed and tracked, to ensure your delivery is handled
            with care, accuracy and speed. Wherever and whenever you need us,
            we’ve always got you covered.
          </p>
        </div>
        <div className="md:px-10 px-3 md:flex ">
          <div className="md:w-1/3	bg-white hover:border-4 hover:border-red-700">
            <div
              className="md:h-96	h-64 flex  justify-end items-end  p-8	w-full"
              style={{
                backgroundImage: `url(Logistics-scaled.jpg)`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}
            >
              <p className="text-white md:text-3xl text-xl	md:font-bold	font-medium	">
                European Haulage & Fieight Service
              </p>
            </div>
            <div className="p-10">
              <p className="md:text-2xl	text-sm	 text-black	">
                We offer an efficient logistics service for customers
                transporting loads to and from mainland Europe.
              </p>
              <div className="py-2">
                <button
                  type="button"
                  className="text-black md:text-2xl	text-base	font-medium	"
                >
                  View Service
                </button>
              </div>
            </div>
          </div>
          <div className="md:w-1/3	bg-white hover:border-4 hover:border-red-700">
            <div
              className="md:h-96	h-64	flex  justify-end items-end  p-8	w-full"
              style={{
                backgroundImage: `url(Transport-Services.jpg)`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}
            >
              <p className="text-white md:text-3xl text-xl	md:font-bold	font-medium	">
                European Haulage & Fieight Service
              </p>
            </div>
            <div className="p-10">
              <p className="md:text-2xl	text-sm	 text-black	">
                The sheer size of our network means we have the capability to
                transport almost any type of cargo across the UK.
              </p>
              <div className="py-2">
                <button
                  type="button"
                  className="text-black md:text-2xl	text-base	font-medium	"
                >
                  View Service
                </button>
              </div>
            </div>
          </div>
          <div className="md:w-1/3	bg-white hover:border-4 hover:border-red-700">
            <div
              className="md:h-96	h-64	flex  justify-end items-end  p-8	w-full"
              style={{
                backgroundImage: `url(time-critical.jpg)`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}
            >
              <p className="text-white md:text-3xl text-xl	md:font-bold	font-medium	">
                European Haulage & Fieight Service
              </p>
            </div>
            <div className="p-10">
              <p className="md:text-2xl	text-sm	 text-black	">
                We can assist with same day, next day and time critical haulage,
                including weekend and night-time deliveries.
              </p>
              <div className="py-2">
                <button
                  type="button"
                  className="text-black md:text-2xl	text-base	font-medium	"
                >
                  View Service
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center md:py-6	pb-6">
          <button
            type="button"
            className="text-white bg-red-700 font-medium 	md:text-2xl	text-md	 px-5 md:py-2.5 py-1 text-center md:h-16	h-10 	md:w-56	w-44	 "
          >
            View All Services
          </button>
        </div>
      </div>
    </section>
  );
}

export default OurServices;
