import { useRef } from "react";
import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // const baseURI = "http://localhost:5111";

  const fetchRef = useRef(false);

  const [user, setUser] = useState(null);
  const [userLoged, setUserloged] = useState(0);
  const [userInfo, setUserInfo] = useState(null);
  const [userStatus, setUserStatus] = useState(null)
  const [userInfoLoading, setUserInfoLoading] = useState(true)
  const [authLoader, setAuthLoader] = useState(true);

  const baseUri = `http://localhost:5111/user`;
  const userUploadBaseUri = 'http://localhost:5111'

  // user login
  const loginUser = async (email, password) => {
    try {
      if (!email || !password) {
        toast.error("Invalid field");
      }

      const res = await fetch(`${baseUri}/login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });
      const data = await res.json();
      // console.log(data.user)
      if (data.status) {
        // localStorage.setItem("ed_user", JSON.stringify(data));
        await getUserInfo(data.user.id);
      }
      // console.log(data)
      return data;
    } catch (err) {
      console.log(err);
      toast.error("Login failed");
    }
  };

  // user logout
  const userLogout = async () => {
    try {
      const res = await fetch(`${baseUri}/user-logout`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
    } catch (err) {
      console.log(err);
    }
  };

  // check user login
  const checkUserLoggedIn = async () => {
    try {
      setAuthLoader(true);
      const res = await fetch(`${baseUri}/check-user-auth`, {
        method: "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      // console.log(data)
      setUser(data.user);
    } catch (err) {
      console.log(err);
    } finally {
      setAuthLoader(false);
    }
  };

  useEffect(() => {
    checkUserLoggedIn();
  }, [userLoged]);

  const userRegistration = async (name, email, password) => {
    try {
      if (!name || !email || !password) {
        return;
      }
      const res = await fetch(`${baseUri}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      console.log(data);
      toast.success(data.data.message || data.message);
      return data;
    } catch (err) {
      console.log(err);
      toast.error("Registration failed");
    }
  };

  // console.log(user);

  // getting all user information
  // console.log(document.cookie)
  const getUserInfo = async (id) => {
    // console.log(token)
    try {
      
      setUserInfoLoading(true)
      
      const res = await fetch(`${baseUri}/info/${id}`, {
        method: "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      // console.log(data.result);
      setUserInfo(data?.result[0]);
      setUserStatus(data?.result[0].status)
      // console.log(data?.result[0].status)
    } catch (err) {
      console.log(err);
    }finally{
      setUserInfoLoading(false)
    }
  };

  // upload profile picture
  const uploadProfilePicture = async (formData) => {
    try {
      const res = await fetch(
        `${userUploadBaseUri}/upload/change-profile-picture/${user.id}`,
        {
          method: "POST",
          credentials: 'include',
          body: formData,
        },
      );

      return res.json();
    } catch (err) {
      console.log(err);

      toast.error("Something went wrong");
    }
  };

  
  useEffect(() => {
    if (user?.user?.id && !userInfo) {
      if (fetchRef.current) return;
      getUserInfo(user?.user?.id);
      fetchRef.current = true;
    }
  }, [user, userInfo]);
  
  // console.log(userStatus)

  const value = {
    user,
    setUser,
    loginUser,
    setUserloged,
    uploadProfilePicture,
    userInfo,
    userRegistration,
    userLogout,
    authLoader,
    getUserInfo,
    userInfoLoading,
    userStatus
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
