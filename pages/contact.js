import React, { useRef, useState } from "react";
import CallIcon from "@mui/icons-material/Call";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import WatchLaterIcon from "@mui/icons-material/WatchLater";
import GetInTouch from "@/components/get-in-touch";
import {
  TextField,
  FormGroup,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import NativeSelect from "@mui/material/NativeSelect";
import { Carousel } from "react-responsive-carousel";
import emailjs from "@emailjs/browser";
const contact = (props) => {
  const { constant } = props;
  const [isEmpty, setIsEmpty] = useState(false);
  const [isValid, setIsValid] = useState(true);
  const [userDetail, setUserDetail] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    companyName: "",
    serviceInterested: "",
    requirements: "",
    privacyPolicy: false,
    news: false,
  });

  const validateEmail = (text) => {
    setUserDetail({
      ...userDetail,
      email: text.target.value,
    });
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsValid(pattern.test(text.target.value));
  };

  const checkIsEmpty = () => {
    if (
      !(
        userDetail.firstName &&
        userDetail.lastName &&
        userDetail.email &&
        userDetail.phoneNumber &&
        userDetail.companyName &&
        userDetail.requirements
      )
    ) {
      setIsEmpty(true);
    }
  };

  const submit = (e) => {
    checkIsEmpty();
    e.preventDefault();

    emailjs.send(
      "service_7anoheh",
      "template_xj5ha5i",
      {
        firstName: userDetail.firstName,
        lastName: userDetail.lastName,
        email: userDetail.email,
        phoneNumber: userDetail.phoneNumber,
        companyName: userDetail.companyName,
        requirements: userDetail.requirements,
      },
      "aEslakmhpTIRPuzOk"
    );

    setUserDetail({
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      companyName: "",
      serviceInterested: "",
      requirements: "",
      privacyPolicy: false,
    });
    props.toaster({
      type: "success",
      message: "succesfully saved",
    });
  };

  return (
    <div className=" min-h-screen bg-white">
      {/* <section
        className="md:h-96 h-auto bg-custom-bg"
        style={{
          backgroundImage: `url(hero-original.jpg)`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="md:h-96 h-auto bg-custom-bg">
          <div className=" flex-col justify-center items-start ">
            <p className="text-white pt-10 md:pl-20 pl-0 text-center md:text-left">
              <a className="px-1  md:text-base text-xs">Home</a>|
              <a className="px-1  md:text-base text-xs font-medium		">
                Contact Us
              </a>
            </p>
          </div>
          <div className="flex flex-col justify-center items-center md:p-0 p-8 md:mt-32">
            <p className="text-white md:text-lg text-sm font-medium md:mt-10 mt-0">
              SECTORS
            </p>
            <p className="text-white md:text-5xl text-4xl	 text-center	md:font-bold font-medium  mb-5">
              Contact Us
            </p>
            <p className="text-white md:text-xl text-base	 text-center md:w-1/2 md:mb-0 mb-5">
              Waller Transport Services is always on hand to deliver your load.
              With access to an extensive network of vehicles, at any time, we
              guarantee we will have the right solution for you.
            </p>
          </div>
          <div className="flex justify-center items-center w-full mt-9">
            <button
              type="button"
              className="text-white bg-red-700 font-medium md:text-2xl	text-md		 px-5 md:py-2.5 py-1 text-center  md:h-14 h-10	md:w-52	w-36  "
            >
              About Waller
            </button>
          </div>
        </div>
      </section> */}

      <section>
        <div
          className=" pt-10 md:pb-20 pb-10 flex justify-center  p-5"
          style={{
            backgroundImage: `url(hero-original.jpg)`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
        >
          <form
            onSubmit={submit}
            className="bg-white flex flex-col justify-center items-center md:px-20 px-5 md:w-1/2"
          >
            <p className="text-red-700 md:text-xl text-base	 font-semibold  mt-5 uppercase">
              Contact Us
            </p>
            <p className="text-black md:text-3xl text-xl font-semibold">
              How Can We Help You?
            </p>
            <p className="text-black md:text-lg text-sm	 w-full text-center mt-3">
              For a no-obligation quote, or any other enquiry, please don't
              hesitate to give us a call or simply complete the form below.
            </p>

            <div className="pb-2 w-full">
              <div className="flex justify-between">
                <p className="text-black md:text-base  font-semibold pt-2">
                  First Name
                </p>
                <span className="text-xl text-red-700 flex justify-end items-end">
                  *
                </span>
              </div>

              <input
                className=" w-full border-b  border-gray-400 outline-none bg-white text-black"
                name="Name"
                required
                value={userDetail.firstName}
                onChange={(text) => {
                  setUserDetail({
                    ...userDetail,
                    firstName: text.target.value,
                  });
                }}
              />
              {isEmpty && userDetail.firstName === "" && (
                <p className="text-red-700 mt-1">First Name is required</p>
              )}
            </div>

            <div className="pb-2 w-full">
              <div className="flex justify-between">
                <p className="text-black md:text-base font-semibold pt-2">
                  Last Name
                </p>
                <span className="text-xl text-red-700 flex justify-end items-end">
                  *
                </span>
              </div>

              <input
                className=" w-full border-b  border-gray-400 outline-none bg-white text-black"
                value={userDetail.lastName}
                onChange={(text) => {
                  setUserDetail({
                    ...userDetail,
                    lastName: text.target.value,
                  });
                }}
              />
              {isEmpty && userDetail.lastName === "" && (
                <p className="text-red-700 mt-1">Last Name is required</p>
              )}
            </div>

            <div className="pb-2 w-full">
              <div className="flex justify-between">
                <p className="text-black md:text-base font-semibold pt-2">
                  Email
                </p>
                <span className="text-xl text-red-700 flex justify-end items-end">
                  *
                </span>
              </div>
              <input
                className=" w-full border-b  border-gray-400 outline-none bg-white text-black"
                type="email"
                value={userDetail.email}
                onChange={validateEmail}
              />
              {isEmpty && userDetail.email === "" && (
                <p className="text-red-700 mt-1">Email Address is required</p>
              )}
              {!isValid && userDetail.email !== "" && (
                <p className="text-red-700 mt-1">Email is Incorrect</p>
              )}
            </div>

            <div className="pb-2 w-full">
              <div className="flex justify-between">
                <p className="text-black md:text-base font-semibold pt-2">
                  Phone Number
                </p>
                <span className="text-xl text-red-700 flex justify-end items-end">
                  *
                </span>
              </div>

              <input
                className=" w-full border-b  border-gray-400 outline-none bg-white text-black"
                type="number"
                value={userDetail.phoneNumber}
                onChange={(text) => {
                  setUserDetail({
                    ...userDetail,
                    phoneNumber: text.target.value,
                  });
                }}
              />
              {isEmpty && userDetail.phoneNumber === "" && (
                <p className="text-red-700 mt-1">Phone Number is required</p>
              )}
            </div>

            <div className="pb-2 w-full">
              <div className="flex justify-between">
                <p className="text-black md:text-base font-semibold pt-2">
                  Company Name
                </p>
                {/* <span className="text-xl text-red-700 flex justify-end items-end">
                  *
                </span> */}
              </div>

              <input
                className=" w-full border-b  border-gray-400 outline-none bg-white text-black"
                value={userDetail.companyName}
                onChange={(text) => {
                  setUserDetail({
                    ...userDetail,
                    companyName: text.target.value,
                  });
                }}
              />
              {isEmpty && userDetail.companyName === "" && (
                <p className="text-red-700 mt-1">Company Name is required</p>
              )}
            </div>

            {/* <div className="w-full">
              <p className="text-black md:ext-base font-semibold pt-2">
                Service/Sector Interested In
              </p>

              <select
                className=" w-full border-b  border-gray-400 outline-none bg-white"
                value={userDetail.serviceInterested}
                onChange={(text) => {
                  setUserDetail({
                    ...userDetail,
                    serviceInterested: text.target.value,
                  });
                }}
              >
                <option>Multimodal Logistics</option>
                <option>UK Road Haulage</option>
                <option>European Haulage</option>
                <option>Time Critical Haulage</option>
                <option>Pallet Transport</option>
                <option>Out of Gauge Transport</option>
                <option>Out of Gauge Transport</option>
                <option>Retail & Supply Chain</option>
                <option>Timber Haulage</option>
                <option>Raw Materials</option>
                <option>Waste Haulage</option>
                <option>Steel Haulage</option>
                <option>Events, Exhibitions & Trade Shows</option>
              </select>
            </div> */}

            <div className="pb-2 w-full">
              <div className="flex justify-between">
                <p className="text-black md:text-base font-semibold pt-2">
                  Tell us about your requirements
                </p>
                <span className="text-xl text-red-700 flex justify-end items-end">
                  *
                </span>
              </div>

              <input
                className=" w-full border-b  border-gray-400 outline-none bg-white text-black "
                rows={4}
                value={userDetail.requirements}
                onChange={(text) => {
                  setUserDetail({
                    ...userDetail,
                    requirements: text.target.value,
                  });
                }}
              />
              {isEmpty && userDetail.requirements === "" && (
                <p className="text-red-700 mt-1">Requirement is required</p>
              )}
            </div>

            {/* <div className="w-full mb-10">
              <div className=" flex items-baseline">
                <input
                  className="bg-white"
                  type="checkbox"
                  checked={userDetail.privacyPolicy}
                  onChange={(text) => {
                    setUserDetail({
                      ...userDetail,
                      privacyPolicy: text.target.checked,
                    });
                  }}
                />
                <p className="md:text-xl text-sm pl-5 text-black">
                  I consent to my personal information being processed in
                  accordance with Global Transport
                  <span className="md:text-xl text-sm	 text-red-700">
                    privacy policy
                  </span>
                  and terms and conditions.
                </p>
              </div>
          
            </div> */}

            {/* <div className="w-full mb-20">
              <div className="flex items-baseline">
                <input
                  className="bg-white"
                  type="checkbox"
                  checked={userDetail.news}
                  onChange={(text) => {
                    setUserDetail({
                      ...userDetail,
                      news: text.target.checked,
                    });
                  }}
                />
                <p className="md:text-xl text-sm pl-5 text-black">
                  I consent to receive email marketing news and details of
                  offers
                </p>
              </div>
             
            </div> */}

            <div className="flex justify-center items-center w-full h-full mt-3 mb-5">
              <button
                // onClick={() => (window.location = "mailto:yourmail@domain.com")}
                onClick={submit}
                type="submit"
                className="text-white bg-red-700 font-medium md:text-xl text-md px-5 md:py-2.5 py-1 text-center md:h-14 h-10 md:w-52 w-44"
              >
                Send my request
              </button>
            </div>
          </form>
        </div>
      </section>

      <section>
        <div className="flex justify-center items-center ">
          <p className="text-black md:text-5xl text-center text-2xl font-medium md:ml-16  md:py-10	py-0">
            Our Offices
          </p>
        </div>

        <div className="md:px-10 px-5 md:grid mb-5 w-full grid-cols-6 ">
          <div className="col-span-2  ">
            <div className="md:p-5">
              <div className=" w-full	bg-white md:mx-2 mx-0 shadow-md  md:mb-0">
                <div
                  className="md:h-48 h-52	flex  justify-end items-end  p-8	w-full"
                  style={{
                    backgroundImage: `url(offices_img.png)`,
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat",
                  }}
                ></div>
                <div className="p-5 text-center md:text-left">
                  <p className="  text-black md:text-2xl text-xl font-medium">
                    OFFICE
                  </p>
                  <hr className="border-b-1  border-red-700 my-1.5" />
                  <p className="text-black md:text-xl text-sm font-bold">
                    Shitesi
                  </p>
                  <p className="text-black md:text-xl text-sm font-normal	">
                    GLOBAL BEST TRANS
                  </p>
                  <p className="text-black md:text-xl text-sm font-bold	">
                    NIPT
                  </p>
                  <p className="text-black md:text-xl text-sm font-normal	">
                    M23107202R
                  </p>
                  <p className="text-black md:text-xl text-sm font-bold	">
                    Adresa
                  </p>
                  <p className="text-black md:text-xl text-sm font-normal	">
                    NJESIA ADMINISTATIVE BRADASHESH, FSHATI KUSARTH
                  </p>
                  <p className="text-black md:text-xl text-sm font-bold	">
                    Qyteti/Shteti
                  </p>
                  <p className="text-black md:text-xl text-sm font-normal	">
                    Elbasan, ALB
                  </p>
                </div>
                <div className=" p-5  md:text-start text-center">
                  <p className="text-black md:text-3xl text-lg font-bold hover:border-b	 border-black	">
                    0203 490 9290
                  </p>
                  <p className="text-black md:text-2xl text-sm hover:border-b	 border-black">
                    0773 751 8194
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 col-span-2 md:pt-5 px-5">
            <div className="md:h-auto h-52 	flex  justify-end	w-full md:p-0">
              <div className="w-full md:h-[40rem] h-56">
                <img src="/truck.jpg" className="h-full w-full object-cover" />
              </div>
              {/* <Carousel
                autoPlay
                infiniteLoop
                interval="2000"
                autoFocus
                className=""
                dynamicHeight
                showThumbs={false}
              >
                <div className="w-full md:h-[40rem] h-56">
                  <img
                    src="/truck_logo.jpg"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="w-full md:h-[40rem] h-56">
                  <img
                    src="/truck_logo1.jpg"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="w-full   md:h-[40rem] h-56">
                  <img
                    src="/truck_logo2.jpg"
                    className="h-full w-full object-cover"
                  />
                </div>
              </Carousel> */}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default contact;
