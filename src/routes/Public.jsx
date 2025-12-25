import { useContext } from "react";
import { AuthContext } from "../contexts/Auth.context";
import { Navigate } from "react-router-dom";
import PageLoading from "../components/shared/PageLoading";

export default function PublicRoutes ({children}) {
    
    const {user, authLoader} = useContext(AuthContext)
    
    if(authLoader){
      <PageLoading />
    }

    if(user){
        return <Navigate to="/dashboard" />
    }

    return children

}