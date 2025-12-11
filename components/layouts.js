/* eslint-disable react-hooks/exhaustive-deps */
import Produced from "./produced";
import Footer from "./footer";
import Navbar from "./navbar";
import Fab from "@material-ui/core/Fab";
import NavigationIcon from "@mui/icons-material/Navigation";
import { useEffect, useState, useContext } from "react";
import { Context } from "../pages/_app";
// import constant from "./constant";

const Layout = ({ children, loader, toaster, constant }) => {
  const [initial, setInitial] = useContext(Context);
  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <div>
        <div className="md:min-h-screen flex-1 flex-col bg-white relative">
          <div className="fixed w-full z-50">
            <Navbar
              constant={constant}
              setInitial={setInitial}
              initial={initial}
            />
          </div>
          <div className="flex flex-col md:flex-row z-0 md:pt-28 pt-16">
            <main className={"flex-1"}>{children}</main>
          </div>
          {/* <Produced constant={constant} />
          <div className="fixed right-5 bottom-5">
            <Fab variant="round" onClick={goToTop}>
              <NavigationIcon />
              {constant?.gototop}
            </Fab>
          </div> */}
        </div>
        <Footer constant={constant} />
      </div>
    </>
  );
};

export default Layout;
