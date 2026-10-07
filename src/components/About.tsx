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
// import { error } from "console";
import { useEffect, useState } from "react";

function About() {

  const{user,setUsers} = useState<any[]>([]);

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
 <h2>User Details</h2>

 <table
 border={1}
 cellPadding={10}
 style={10}
 style={{ borderCollapse: "collapse", width: "100%" }}
       >
        <thead>
          <tr>
            <th style={{ border: "1px solid #000" }}>User</th>
            <th style={{ border: "1px solid #000" }}>Email</th>
            <th style={{ border: "1px solid #000" }}>Phone</th>
            <th style={{ border: "1px solid #000" }}>Company Name</th>
          </tr>
        </thead>

        <tbody>
          {user.map((user) => (
            <tr key={user.id}>
              <td style={{ border: "1px solid #000" }}>{user.name}</td>
              <td style={{ border: "1px solid #000" }}>{user.email}</td>
              <td style={{ border: "1px solid #000" }}>{user.phone}</td>
              <td style={{ border: "1px solid #000" }}>
                {user.company.name}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default About;