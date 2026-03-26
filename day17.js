let light = "green";   

switch(light) {
    case "red":
        console.log("Stop");
        break;

    case "green":
        console.log("Go");
        break;

    case "yellow":
        console.log("Get ready");
        break;

    case "":
        console.log("Invalid signal");
        break;

    default:
        console.log("Invalid signal");
}
