import React from "react";
import {
  TextField,
  FormGroup,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import NativeSelect from "@mui/material/NativeSelect";

function GetInTouch() {
  return (
    <section>
      <div
        className=" md:py-40 py-10 flex justify-center md:p-0 p-5"
        style={{
          backgroundImage: `url(hero-original.jpg)`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="bg-white flex flex-col justify-center items-center md:px-20 px-5 md:w-1/2">
          <p className="text-red-700 md:text-lg text-base	 font-semibold md:mt-20 mt-5 mb-5">
            GET IN TOUCH
          </p>
          <p className="text-black md:text-5xl text-xl	 font-semibold	mb-5">
            How Can We Help You?
          </p>
          <p className="text-black md:text-xl text-sm	 w-full text-center pb-10">
            For a no-obligation quote, or any other enquiry, please don't
            hesitate to give us a call or simply complete the form below.
          </p>

          <div className="pb-5 w-full">
            <div className="flex justify-between">
              <p className="text-black md:text-xl text-base font-semibold pt-5">
                First Name
              </p>
              <span className="text-xl text-red-700 flex justify-end items-end">
                *
              </span>
            </div>

            <TextField
              className="w-full"
              id="standard-helperText"
              variant="standard"
            />
          </div>

          <div className="pb-5 w-full">
            <div className="flex justify-between">
              <p className="text-black md:text-xl text-base font-semibold pt-5">
                Last Name
              </p>
              <span className="text-xl text-red-700 flex justify-end items-end">
                *
              </span>
            </div>

            <TextField
              className="w-full"
              id="standard-helperText"
              variant="standard"
            />
          </div>

          <div className="pb-5 w-full">
            <div className="flex justify-between">
              <p className="text-black md:text-xl text-base font-semibold pt-5">
                Email
              </p>
              <span className="text-xl text-red-700 flex justify-end items-end">
                *
              </span>
            </div>

            <TextField
              className="w-full"
              id="standard-helperText"
              variant="standard"
            />
          </div>

          <div className="pb-5 w-full">
            <div className="flex justify-between">
              <p className="text-black md:text-xl text-base font-semibold pt-5">
                Phone Number
              </p>
              <span className="text-xl text-red-700 flex justify-end items-end">
                *
              </span>
            </div>

            <TextField
              className="w-full"
              id="standard-helperText"
              variant="standard"
            />
          </div>

          <div className="pb-5 w-full">
            <div className="flex justify-between">
              <p className="text-blackmd:text-xl text-base font-semibold pt-5">
                Company Name
              </p>
              {/* <span className="text-xl text-red-700 flex justify-end items-end">
                  *
                </span> */}
            </div>

            <TextField
              className="w-full"
              id="standard-helperText"
              variant="standard"
            />
          </div>
          <div className="w-full">
            <p className="text-black md:text-xl text-base font-semibold pt-5">
              Service/Sector Interested In
            </p>

            <NativeSelect
              className="w-full border-2	border-black p-2 mb-10"
              defaultValue={30}
              inputProps={{
                name: "age",
                id: "uncontrolled-native",
              }}
            >
              <option value={10}>Multimodal Logistics</option>
              <option value={20}>UK Road Haulage</option>
              <option value={30}>European Haulage</option>
              <option value={30}>Time Critical Haulage</option>
              <option value={30}> Pallet Transport</option>
              <option value={30}> Out of Gauge Transport</option>
              <option value={30}> Out of Gauge Transport</option>
              <option value={30}> Retail & Supply Chain</option>
              <option value={30}> Timber Haulage</option>
              <option value={30}> Raw Materials</option>
              <option value={30}> Waste Haulage</option>
              <option value={30}> Steel Haulage</option>
              <option value={30}> Events, Exhibitions & Trade Shows</option>
            </NativeSelect>
          </div>

          <div className="pb-5 w-full">
            <div className="flex justify-between">
              <p className="text-black md:text-xl text-base font-semibold pt-5">
                Tell us about your requirements
              </p>
              <span className="text-xl text-red-700 flex justify-end items-end">
                *
              </span>
            </div>

            <TextField
              className="w-full"
              id="standard-helperText"
              variant="standard"
              multiline
              rows={4}
            />
          </div>

          <div className="w-full mb-10">
            <FormGroup className="flex pl-2 !text-xs">
              <FormControlLabel
                control={<Checkbox />}
                label={
                  <p className="md:text-xl text-sm	">
                    I consent to my personal information being processed in
                    accordance with Global Transport{" "}
                    <span className="md:text-xl text-sm	 text-red-700">
                      {" "}
                      privacy policy
                    </span>{" "}
                    and terms and conditions.
                  </p>
                }
                className="text-black !text-xs"
              />
            </FormGroup>
            {/* <input className="" type="checkbox" /> */}
          </div>

          <div className="w-full mb-20">
            <FormGroup className="flex pl-2 !text-xs">
              <FormControlLabel
                control={<Checkbox />}
                label={
                  <p className="md:text-xl text-sm	">
                    I consent to receive email marketing news and details of
                    offers
                  </p>
                }
                className="text-black !text-xs"
              />
            </FormGroup>
            {/* <input className="" type="checkbox" /> */}
          </div>

          <div className="flex justify-center items-center w-full h-full -mt-8 mb-20">
            <button
              type="button"
              className="text-white bg-red-700 font-medium md:text-2xl text-md px-5 md:py-2.5 py-1 text-center md:h-14 h-10 md:w-60 w-44"
            >
              Send my request
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GetInTouch;
