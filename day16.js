let light = "red";

switch (light) {
    case "red":
        console.log("stop");
        break;

    case "green":
        console.log("go");
        break;

    case "yellow":
        console.log("get ready");
        break;

    case "":
        console.log("invalid signal");
        break;

    default:
        console.log("invalid signal");
}
