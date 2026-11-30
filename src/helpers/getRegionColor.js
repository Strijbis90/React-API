function getRegionColor(region) {
    if (region === "Africa") {
        return "blue";
    }
    if (region === "Americas") {
        return "green";
    }
    if (region === "Asia") {
        return "red";
    }
    if (region === "Europe") {
        return "yellow";
    }
    if (region === "Oceania") {
        return "purple";
    }
    return "black";
}

export default getRegionColor;
