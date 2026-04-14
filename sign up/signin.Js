function signIn() {
  sessionStorage.setItem("loggedIn", "true");
  window.location.href = "../checkout/checkout.html";
}

function guest() {
  sessionStorage.setItem("guest", "true");
  window.location.href = "../checkout/checkout.html";
}
