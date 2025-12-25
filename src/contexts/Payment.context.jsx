import { useState } from "react";
import { useContext } from "react";
import { useEffect } from "react";
import { createContext } from "react";
import { AuthContext } from "./Auth.context";

export const PaymentContext = createContext()

export const PaymentProvider = ({children}) => {
  
  const [token, setToken] = useState(null)
  const [userPaymentOverview, setUserPaymentOverview] = useState(null)

  const {user} = useContext(AuthContext)
  const [paymentList, setPaymentList] = useState([])
  
  const baseUri = "http://localhost:5111/user"
  
  
  
  const createEnroll = async (account_number, account_type, amount, method, transaction_id, course_id) => {
    
    try{
      const res = await fetch(`${baseUri}/create-enrollment`, {
        method: 'POST',
        credentials: "include",
        headers: {
          'Content-Type' : 'application/json'
        },
        body: JSON.stringify({
          user_id: user?.id,
          account_number,
          account_type,
          amount,
          method,
          transaction_id,
          course_id
        })
      })
      
      const data = await res.json()
      
      return data
      
    }catch(err){
      console.log(err)
    }
    
  }
  
  const getPaymentList = async () => {
    try{
      const res = await fetch(`${baseUri}/payment-list/${user.id}`, {
        method: 'GET',
        credentials: "include",
        headers: {
          'Content-Type' : 'appliction/json'
        }
      })
      const data = await res.json()
      setPaymentList(data.result)
      // console.log(data)
    }catch(err){
      console.log(err)
    }
  }
  
  // payment overview
  const paymentOverview = async (id) => {
    try{
      const res = await fetch(`${baseUri}/payment-overview/${id}`, {
        method : 'GET',
        credentials: 'include',
        headers: {
          'Content-Type' : 'application/json'
        }
      })
      const data = await res.json()
      // console.log(data)
      setUserPaymentOverview(data.result)
    }catch(err){
      console.log(err)
    }
  }
  
  
  const value = {
    createEnroll,
    getPaymentList,
    paymentList,
    paymentOverview,
    userPaymentOverview
  }
  
  return (
    <PaymentContext.Provider value={value}> {children} </PaymentContext.Provider>
  )
}