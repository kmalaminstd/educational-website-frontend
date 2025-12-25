import { useContext } from "react";
import { AuthContext } from "../contexts/Auth.context";
import { Navigate } from "react-router-dom";
import PageLoading from "../components/shared/PageLoading";
import AccountRestricted from "../pages/AccountRestricted";
import { useEffect } from "react";

export default function PrivateRoutes ({children}) {
    
    const {user, authLoader, userStatus, userInfoLoading, getUserInfo} = useContext(AuthContext)
    
    useEffect(() => {
      if(user?.id){
        getUserInfo(user?.id)
      }
    },[user?.id])
    
    if(authLoader || !userStatus){
      return <PageLoading />
    }

    
    
    console.log(userStatus)
    

    
    if(userStatus !== 'active'){
      return <AccountRestricted type={userStatus} />
    }
    
    if(user && user.id && userStatus === 'active'){
        return children
    }
    
    // if(userStatus !== 'active'){
    //   return <AccountRestricted type={userStatus} />
    // }
    
    if(!authLoader && !user){
      return <Navigate to="/login" />
    }
    

}