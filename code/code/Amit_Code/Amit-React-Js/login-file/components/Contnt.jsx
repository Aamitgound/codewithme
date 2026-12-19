import { createContext, useContext, useState } from "react";

const UserContext = createContext();

function Page (){
  const [page, setPage] = useState("0");

  return(
    <UserContext.Provider value={page}>
      <>
      <h1>{`Page: ${page}`}</h1>
      <button onClick={()=> setPage((prev) => (parseInt(prev) +1))} className="btn btn-info">Add</button>
      <Item />
      </>
    </UserContext.Provider>
  )
}

function Item (){
  return(
    <>
    <h1>Item</h1>
    <Cart />
    </>
  )
}

function Cart (){
  const page = useContext(UserContext)
  return(
    <>
    <h1>cart</h1>
    <h2>{`value: ${page}`}</h2>
    </>
  )
}

export default Page