import React from "react";
import Link from "next/link";
// import Image from "next/legacy/image";
import { useState } from "react";
import { useRouter } from "next/router";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import { MdNavigateNext } from "react-icons/md";
// import { styled, alpha } from "@mui/material/styles";
// import Menu, { MenuProps } from "@mui/material/Menu";
// import MenuItem from "@mui/material/MenuItem";
// import EditIcon from "@mui/icons-material/Edit";
// import Divider from "@mui/material/Divider";
// import ArchiveIcon from "@mui/icons-material/Archive";
// import FileCopyIcon from "@mui/icons-material/FileCopy";
// import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Button from "@mui/material/Button";
import { MenuBookSharp } from "@mui/icons-material";
// import Popover from "@mui/material/Popover";
// import Box from "@mui/material/Box";
// import List from "@mui/material/List";
// import ListItemButton from "@mui/material/ListItemButton";
// import ListItemIcon from "@mui/material/ListItemIcon";
// import ListItemText from "@mui/material/ListItemText";

// import InboxIcon from "@mui/icons-material/Inbox";
// import DraftsIcon from "@mui/icons-material/Drafts";

const languageList = [
  { label: " Ipswich 01473 254 717", id: "ip" },
  { label: "Hull 01482 291 880", id: "hu" },
  { label: "Liverpool 0151 3636 717", id: "li" },
  { label: " Europe 03330 095277", id: "eu" },
];
const menuItems = [
  {
    href: "/home",
    title: "home",
    id: "home",
    active: false,
  },
  {
    href: "home#services",
    title: "Services",
    id: "home",
    active: false,
    // sub: [
    //   { title: "Customs Services", active: false, href: "customs-services" },
    //   {
    //     title: "Multimodal Logistics",
    //     active: false,
    //     href: "multimodal-logistics",
    //   },
    //   { title: "UK Road Haulage", active: false },
    //   { title: "European Haulage & Freight Services", active: false },
    //   { title: "Time-Critical Haulage & Express Logistics", active: false },
    //   { title: "Pallet Transport", active: false },
    //   { title: "Out of Gauge Transport", active: false },
    // ],
  },
  {
    href: "home#about",
    title: "About",
    id: "home",
    active: false,
    // sub: [
    //   { title: "Meet The Team", active: false, href: "meet-the-team" },
    //   {
    //     title: "How We Work",
    //     active: false,
    //     submenu: [
    //       {
    //         title: "Houlier Partners & SubContractors",
    //         active: true,
    //         href: "haulier-partners",
    //       },
    //       { title: "Return Loads", active: true, href: "return-loads" },
    //       { title: "Full Loads", active: true, href: "full-loads" },
    //       { title: "Part Loads", active: true, href: "part-loads" },
    //     ],
    //   },
    // ],
  },

  // {
  //   href: "/programme",
  //   title: "Sectors",
  //   id: "sectors",
  //   active: false,
  //   sub: [
  //     {
  //       title: "Retail & Supply Chain",
  //       active: false,
  //       href: "retail-supply-chain",
  //     },
  //     { title: "Timber Haulage", active: false },
  //     { title: "Raw Materials", active: false },
  //     { title: "Waste Haulage", active: false },
  //     { title: "Steel Haulage", active: false },
  //     { title: "Exhibitions & Events", active: false },
  //   ],
  // },

  // {
  //   href: "/programme",
  //   title: "Locations",
  //   id: "locations",
  //   active: false,
  //   sub: [
  //     {
  //       title: "Ipswich",
  //       active: false,
  //       submenu: [
  //         { title: "Felixstowe", active: true },
  //         { title: "Tilbury & London Gateway", active: true },
  //       ],
  //     },
  //     {
  //       title: "Hull",
  //       active: false,
  //       submenu: [{ title: "Immingham", active: true }],
  //     },
  //     { title: "Liverpool", active: false },
  //     { title: "Europe", active: false },
  //   ],
  // },

  // {
  //   href: "/programme",
  //   title: "Info Hub",
  //   id: "infoHub",
  //   active: false,
  //   sub: [
  //     { title: "Company News", active: false },
  //     { title: "Industry News", active: false },
  //     { title: "Insights & Guides", active: false },
  //   ],
  // },

  {
    href: "/contact",
    title: "Contact",
    id: "contact",
    active: false,
  },
];

const Navbar = (props) => {
  const [selectedIndex, setSelectedIndex] = React.useState(1);
  const { constant, initial, setInitial } = props;
  const [navbar, setNavbar] = useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [menus, setMenus] = useState(menuItems);
  const open = Boolean(anchorEl);
  const handleClick = (event, menu) => {
    console.log(menu);
    menuItems.forEach((ele) => {
      console.log(ele.id === menu.id);
      if (ele.id === menu.id) {
        menu.active = true;
      } else {
        menu.active = false;
      }
      console.log(menuItems);
    });
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const [anchorEl2, setAnchorEl2] = React.useState(null);
  const open2 = Boolean(anchorEl2);
  const handleClick2 = (event) => {
    setAnchorEl2(event.currentTarget);
  };
  const handleClose2 = () => {
    setAnchorEl2(null);
  };
  const handleListItemClick = (event, index) => {
    setSelectedIndex(index);
  };

  const router = useRouter();

  const onTagsChange = (event, values) => {
    localStorage.setItem("language", JSON.stringify(values));
    setInitial(values);
  };

  const selecOpt = (menu) => {
    menu.active = !menu.active;

    const m = menus.map((ele) => {
      console.log(ele?.id === menu.id);
      if (ele?.id === menu.id) {
        ele.active = true;
      } else {
        ele.active = false;
      }
      return ele;
    });
    console.log(m);
    setMenus([...menus]);
  };

  const selecSubOpt = (sub, menu) => {
    sub.active = !sub.active;

    const m = menu.map((ele) => {
      if (ele?.title === sub.title) {
        ele.active = true;
      } else {
        ele.active = false;
      }
      return ele;
    });
    console.log(m);
    setMenus([...menus]);
  };

  const removeOpt = (menu) => {
    const m = menus.map((ele) => {
      ele.active = false;

      return ele;
    });
    console.log(m);
    setMenus([...menus]);
  };

  const removeSubOpt = (sub, menu) => {
    const m = menus?.map((ele) => {
      ele.active = false;
      const sm = ele?.sub?.map((el) => {
        el.active = false;

        return el;
      });
      return ele;
    });

    console.log(m);
    setMenus([...menus]);
  };

  return (
    <nav className="bg-slate-800 px-2 sm:px-4 py-2.5   w-full z-20 top-0 left-0 border-b border-gray-200 shadow md:h-28 h-16">
      <div className="container flex flex-wrap items-center justify-between mx-auto">
        <div className="flex justify-center items-center  ">
          <div className={`flex justify-center items-center `}>
            <img
              className="md:w-auto w-48 object-contain"
              src="/transportwebsite_logo.png"
            />
            {/* <p className="text-white uppercase text-4xl	font-bold	">
              global best trans
            </p> */}
          </div>
        </div>
        <div className="md:hidden flex md:order-2">
          <button
            onClick={() => setNavbar(!navbar)}
            data-collapse-toggle="navbar-sticky"
            type="button"
            className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
            aria-controls="navbar-sticky"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-6 h-6"
              aria-hidden="true"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                clipRule="evenodd"
              ></path>
            </svg>
          </button>
        </div>
        <div className="flex justify-between  w-full md:w-auto">
          <div
            className={`flex-1 justify-self-center  md:block pb-0 md:mt-0 ${
              navbar ? "block" : "hidden"
            }`}
          >
            <ul className="flex flex-col p-2 md:p-4 mt-4 border border-gray-100 rounded-lg bg-slate-800 md:flex-row md:space-x-8 md:mt-0 md:text-sm md:font-medium md:border-0 ">
              {menus.map((menu, i) => (
                <li key={i} className="flex items-center">
                  <Link
                    href={menu?.href}
                    onMouseEnter={() => selecOpt(menu)}
                    // onMouseLeave={() => removeOpt(menu)}

                    endIcon={
                      menu.sub !== undefined && <KeyboardArrowDownIcon />
                    }
                    className="uppercase text-sm md:text-md py-2 pl-3 pr-4 text-white flex rounded md:bg-transparent  md:p-0 relative"
                    onClick={() => setNavbar(!navbar)}
                  >
                    {menu?.title}
                  </Link>

                  {menu?.active && (
                    <div className="bg-white  absolute top-16 shadow-md z-50 cursor-pointer	w-80">
                      {menu.sub?.map((s) => (
                        <div
                          className="flex justify-between items-center px-3 hover:bg-black hover:text-white relative"
                          // onClick={() => selecSubOpt(s, menu.sub)}
                          onClick={() => {
                            if (s?.href) {
                              router?.push(s?.href);
                              removeSubOpt(menu);
                            }
                          }}
                          onMouseEnter={() => selecSubOpt(s, menu.sub)}
                          // onMouseLeave={() => removeOpt(menu)}
                        >
                          <p className="  hover:text-white py-3  ">{s.title}</p>
                          {s?.submenu !== undefined && (
                            <MdNavigateNext className="hover:text-white" />
                          )}

                          {s?.submenu !== undefined && s.active && (
                            <div
                              className="bg-white  absolute -right-80  w-80 top-0 shadow-md z-50 cursor-pointer	"
                              onMouseLeave={() => removeSubOpt(menu)}
                            >
                              {/* {s?.submenu?.map((sm,in) => (
                                <div key={in}
                                  className="flex justify-between items-center px-3 hover:bg-black hover:text-white text-black"
                                  onClick={() => {
                                    router?.push(sm?.href);
                                    removeSubOpt(menu);
                                  }}
                                >
                                  <p className="  hover:text-white py-3  text-black">
                                    {sm.title}
                                  </p>
                                </div>
                              ))} */}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              ))}
              <li className="md:block hidden">
                <button
                  onClick={() => router.push("/contact")}
                  type="button"
                  className="text-white bg-red-700  focus:ring-4 focus:outline-none font-medium  text-sm px-5 py-3.5 text-center mr-3 md:mr-0 h-"
                >
                  Request Quote
                </button>
              </li>
              <li className="block md:hidden">
                {" "}
                <button
                  onClick={() => router.push("/contact")}
                  type="button"
                  className="text-white bg-red-700  focus:ring-4 focus:outline-none font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-3 md:mr-0 "
                >
                  Request Quote
                </button>
              </li>
            </ul>
            <div className="block md:hidden w-">
              {/* <Autocomplete
                disablePortal
                id="combo-box-demo"
                isOptionEqualToValue={(option, value) =>
                  option.label === value.label
                }
                options={languageList}
                sx={{ width: 400 }}
                value={initial}
                renderInput={(params) => (
                  <TextField {...params} label="View Our Offices" />
                )}
                className="text-white border-white  focus:ring-4  focus:outline-none font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-3 md:mr-0 !w-48 "
              /> */}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
