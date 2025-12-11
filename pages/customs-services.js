import React from "react";
import WeWorkWith from "@/components/we-work-with";
import {
  TextField,
  FormGroup,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import NativeSelect from "@mui/material/NativeSelect";
import InfoHub from "@/components/info-hub";
import SectorSolutions from "@/components/sector-solutions";
import GetInTouch from "@/components/get-in-touch";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

function CustomsServices() {
  return (
    <div className=" min-h-screen bg-white">
      <section
        className="md:h-96 h-auto"
        style={{
          backgroundImage: `url(hero-original.jpg)`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className=" flex-col justify-center items-start ">
          <p className="text-white pt-10 md:pl-20 pl-0 text-center md:text-left">
            <a className="px-1  md:text-base text-xs">Home</a>|
            <a className="px-1  md:text-base text-xs font-medium		">
              Customs Service
            </a>
          </p>
        </div>
        <div className="flex flex-col justify-center items-center md:p-0 p-8">
          <p className="text-white md:text-lg text-sm font-medium md:mt-10 mt-0">
            OUR SERVICES
          </p>
          <p className="text-white text-5xl text-center	md:font-bold font-medium  mb-5">
            Customs Services
          </p>
          <p className="text-white md:text-xl text-base	 text-center md:w-1/2 md:mb-0 mb-5">
            It can be difficult to handle when importing and exporting goods
            internationally. That's why you need a team of experts who know what
            they're doing—and that's exactly what you'll get with Global
            Transport's dedicated customs clearance service.
          </p>
        </div>
        <div className="flex justify-center items-center w-full h-full  md:hidden pb-10">
          <button
            type="button"
            className="text-white bg-red-700 font-medium md:text-2xl	text-md	 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-72	w-52 "
          >
            Make a Quick Enguiry
          </button>
        </div>
      </section>
      <div className="md:flex justify-center items-center w-full h-full -mt-8 hidden">
        <button
          type="button"
          className="text-white bg-red-700 font-medium md:text-2xl	text-md	 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-72	w-52 "
        >
          Make a Quick Enguiry
        </button>
      </div>

      <section>
        <div className="grid md:grid-cols-2 grid-cols-1">
          <div className="flex flex-col justify-center md:h-full h-auto  p-10">
            <p className="text-black md:text-5xl text-2xl font-medium">
              Are You Compliant With the New Customs Clearance Rules?
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              All the new regulations that govern animal, plan and associated
              products are in full force, meaning that certification and
              physical checks are needed for:
            </p>
            <div className="pb-5">
              <p className="text-black md:text-xl text-base py-5">
                All meat and meat products.
              </p>
              <hr className="border-b-2  border-gray-200 my-1.5" />
            </div>
            <div className="pb-5">
              <p className="text-black md:text-xl text-base py-5">
                Animal by-products.
              </p>
              <hr className="border-b-2  border-gray-200 my-1.5" />
            </div>
            <div className="pb-5">
              <p className="text-black md:text-xl text-base py-5">
                Regulated plants and plant products
              </p>
              <hr className="border-b-2  border-gray-200 my-1.5" />
            </div>
            <div className="pb-5">
              <p className="text-black md:text-xl text-base py-5">
                High-risk food not of animal origin
              </p>
              <hr className="border-b-2  border-gray-200 my-1.5" />
            </div>
            <div>
              <p className="text-black md:text-xl text-base py-5">
                All fish & composite products
              </p>
            </div>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              High-priority plants and plant product checks have also now been
              transferred from the place of destination to designated BCPs and
              control points.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              VAT-registered importers can use postponed VAT accounting and will
              not be compelled to do so unless they import non-controlled goods
              and either use Delayed Declarations or use Simplified Customs
              Declarations for Imports and make an Entry in Declarants Records.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              Traders using the legacy plant health systems (eDomero and PEACH)
              should have now transitioned to IPAFFS and Plant Health Export
              Service (PHES).
            </p>
          </div>
          <div className=" md:h-screen h-auto w-full md:pt-10 md:pr-10 md:pb-10 md:pl-10 pt-0 pr-10 pb-0 pl-10">
            <img
              className=" md:h-screen h-80 w-full md:mt-32 mt-0"
              src="/Image-3-scaled.jpeg"
            />
          </div>
        </div>
      </section>

      <section>
        <div className="grid md:grid-cols-2 grid-cols-1 md:h-screen ">
          <div className=" md:h-screen h-auto w-full ">
            <img
              className=" md:h-screen h-80 w-full md:pt-10 md:pr-10 md:pb-10 md:pl-10 pt-5 pr-10 pb-0 pl-10"
              src="/thumbnail_AdobeStock.jpg"
            />
          </div>
          <div className="flex flex-col justify-center md:h-full h-auto  md:pt-10 md:pl-10 md:pr-10 md:pb-10 pt-10 pl-10 pr-10 pb-0">
            <p className="text-black md:text-5xl text-2xl font-semibold	">
              A 360° Point to Point Service
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              What we offer in terms of customs navigation is a complete point
              to point service for anyone importing goods into the United
              Kingdom. From the moment goods leave their point of origin, we’ll
              use our team of experts and experience to ensure smooth passage
              through customs and onto the UK mainland.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              The assistance we provide can literally make the difference
              between successful delivery and goods being held up by red tape,
              with your company reputation being impacted. If anyone can get
              your goods where they need to be on time, it’s us.
            </p>
            <div className="flex justify-start w-full">
              <button
                type="button"
                className="text-white bg-red-700 font-medium md:text-2xl text-md px-5 md:py-2.5 py-1 text-center  h-14 	md:w-9/12 w-68  "
              >
                Click here for our UK customs clearance guide
              </button>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="grid md:grid-cols-2 grid-cols-1 md:h-screen ">
          <div className="flex flex-col justify-center md:h-full h-auto  p-10">
            <p className="text-black md:text-5xl text-xl	 font-semibold	">
              The Waller Transport Team Will Get You There
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              It would be true to say that the new rules are complex, but
              whether talking about custom duty payments, customs broker
              procedures, or anything else relating to importing from the EU,
              you can rely on us to ensure the smooth passage of your goods into
              the UK.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              So, if you’re having trouble understanding the new guidelines and
              are worried about remaining compliant and avoiding unnecessary
              delays, get in touch with the European team today by calling us on
              03330 095277.
            </p>
          </div>
          <div className=" md:h-screen h-auto w-full ">
            <img
              className=" md:h-screen h-80 w-full md:pt-10 md:pl-10 md:pr-10 md:pb-10 pt-0 pl-10 pr-10 pb-0"
              src="Haulage-Company-UK.png"
            />
          </div>
        </div>
      </section>

      <WeWorkWith />

      <GetInTouch />

      <SectorSolutions />

      {/* <InfoHub /> */}
    </div>
  );
}

export default CustomsServices;
