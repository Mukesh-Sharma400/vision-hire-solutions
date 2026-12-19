import styled from "styled-components";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { routes } from "@/app/data/site";
import { DASHBOARDS, useAuth } from "./Providers";

export const MenuDropdown = ({ menuOpened, setMenuOpened }) => {
  const menuRef = useRef();
  const router = useRouter();
  const pathName = usePathname();
  const [screenWidth, setScreenWidth] = useState(null);

  const { user } = useAuth();

  const handleRouteClick = ({ route }) => {
    setMenuOpened(false);
    router.push(route);
  };

  useEffect(() => {
    const handleDocumentClick = (event) => {
      if (
        menuOpened &&
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setMenuOpened(false);
      }
    };

    const handleScroll = () => {
      setMenuOpened(false);
    };

    document.addEventListener("click", handleDocumentClick);
    window.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("click", handleDocumentClick);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [menuOpened, setMenuOpened]);

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };

    setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <DisplayWrapper
      ref={menuRef}
      $menuOpened={menuOpened}
      $screenWidth={screenWidth}
    >
      <RoutesWrapper>
        {routes.map((route, index) => (
          <Route
            key={index}
            className={pathName === route.path ? "active" : ""}
            onClick={() => handleRouteClick({ route: route.path })}
          >
            {route.label}
          </Route>
        ))}
        <AccountBtn
          onClick={() =>
            handleRouteClick({ route: user ? DASHBOARDS[user.role] : "/login" })
          }
        >
          {user ? "Dashboard" : "Log in"}
        </AccountBtn>
      </RoutesWrapper>
    </DisplayWrapper>
  );
};

const DisplayWrapper = styled.div`
  display: none;

  @media (max-width: 768px) {
    width: 90%;
    max-width: 1216px;
    position: fixed;
    top: 80px;
    right: ${(props) =>
      props.$screenWidth === null
        ? "-1000px"
        : props.$menuOpened
        ? "5%"
        : `-${props.$screenWidth}px`};
    visibility: ${(props) => (props.$menuOpened ? "visible" : "hidden")};
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px;
    border-radius: 20px;
    background-color: white;
    box-shadow: 0 4px 30px rgba(225, 225, 225, 0.5);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(225, 225, 225, 1);
    z-index: 2;
  }
`;

const RoutesWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  gap: 16px;
`;

const Route = styled.button`
  width: 100%;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: black;
  background-color: white;
  text-decoration: none;

  &.active {
    color: #6598f3;
    font-weight: 700;
  }
`;

const AccountBtn = styled.button`
  font-size: 18px;
  font-weight: 600;
  color: white;
  background-color: black;
  border-radius: 15px;
  width: 100%;
  height: 40px;
`;
