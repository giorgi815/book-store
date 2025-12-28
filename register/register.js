const username = document.querySelector("#username")
const password = document.querySelector("#password")
const id = document.querySelector("#id")
const confPassword = document.querySelector("#confirmpassword")
const btn = document.querySelector("#btn")


btn.addEventListener("click", (event) => {
  event.preventDefault()

  if (!username.value || !password.value || !confPassword.value || !id.value) {
    alert("Please fill in all fields");
    return; 
  }

   if (password.value !== confPassword.value) {
    alert("Passwords do not match");
    return;
  }

  fetch("https://fakerestapi.azurewebsites.net/api/v1/Users",{
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      id: parseInt(id.value),
      userName: username.value,
      userPassword: password.value,
    })
  }).then(resp => resp.json())
  .then(data => {
    console.log(data)
    setTimeout(() => {
      window.location.href = "/login/login.html";
      // window.location.replace("login.html"); // This prevents going back to register page
    }, 1500);
  })
  .catch(error => {
    console.log(error)
  })
})
