const url = "https://api.api-ninjas.com/v1/animals?name=cheetah";
const options ={
    method: "GET",
    headers: {
        "X-Api-Key" : "FpZZzesGAGq5p3fxQKi3tmAceyWC2D0Da8AYTTkM", //อันนี้ไม่ใช่ของตัวเอง
        "Content-Type": "application/json",
    },
}

fetch(url, options);

fetch("https://jsonplaceholder.typicode.com/posts/1")
 .then((response) => {
    return response.json();
})
.then((data) => {
    console.log(data);
    return data;
})
// handle error gracefully
.catch((error) => {
    console.error("Something went wrong!", error);
    return error;
});