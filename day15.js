let isLoggedIn = true;  
let role = "admin";      
if (isLoggedIn) {
    console.log("User is logged in");

    if (role === "admin") {
        console.log("Welcome Admin");
    } else {
        console.log("Welcome Normal User");
    }

} else {
    console.log("User is not logged in");
}
