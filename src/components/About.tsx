// function About() {
//   return (
//     <div>
//       <h1>About Us</h1>
//       <p>Welcome to our about page!</p>
//     </div>
//   );
// }

// export default About;

import axios from "axios";
import { error } from "console";
import React, { useEffect, useState } from "react";

function About() {

  const{user,setUsers} = useState([]);

useEffect (() => {
  axios.get('https://jsonplaceholder.typicode.com/users')
  .then(Response=>{
    setUsers(Response.data);
  })
  .catch(error=>{
    console.error('Error feching users:',error)
  });


},[]);

  return(
<div>

</div>

  )

}
export default About;