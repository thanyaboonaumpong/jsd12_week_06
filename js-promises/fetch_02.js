const url = "https://api.api-ninjas.com/v1/animals?name=cheetah";
const options ={
    method: "GET",
    headers: {
        "X-Api-Key" : "APIไม่ควรโชว์ในที่สาธารณะ",
        "Content-Type": "application/json",
    },
};

fetch(url, options);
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