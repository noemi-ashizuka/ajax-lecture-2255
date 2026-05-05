import Swal from "sweetalert2";
import * as bootstrap from 'bootstrap';

console.log("Hello from JavaScript!");

// const url = "https://api.github.com/users/fi11theblanks"

// fetch(url)
// .then((response) => {
//   // console.log(response);
//   // const parsedData = response.json()
//   // console.log(parsedData);
//   return response.json()  
// })
// .then((data) => {
//   console.log(data);
  
// })

// console.log(result);


const url = "https://dummyjson.com/auth/login"

// 1. Select elements (form, two inputs)

const form = document.getElementById("form");
const username = document.getElementById("username");
const password = document.getElementById("password");

// 2. Listen to the event (submit on the form)

form.addEventListener("submit", (event) => {
  event.preventDefault();
  // console.log(event);
  const payload = {
    username: username.value,
    password: password.value
  }

  // console.log(payload);

  const options = {
    method: "POST",
    headers: { "Content-type": "application/json"},
    body: JSON.stringify(payload)
  }

  // 2.5 fetch the API (POST)
  fetch(url, options)
  .then(response => {
    console.log(response);
    if (response.ok) {
      Swal.fire({
        title: "Success!",
        icon: "success",
        text: "You are connected!"
      });
    } else {
      Swal.fire({
        title: "Error!",
        icon: "error",
        text: "Whoops, something went wrong!"
      });
    }
    response.json()
  })
  .then((data) => {
    console.log(data); 
    // 3. Change the dom

  });
});
