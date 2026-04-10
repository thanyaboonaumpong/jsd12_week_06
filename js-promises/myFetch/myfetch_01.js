function getBitcoinPrice() {
    const url = 'https://api.api-ninjas.com/v1/bitcoin';

    // --- เริ่มกระบวนการดึงข้อมูล ---
    fetch(url, {
        method: 'GET',
        headers: {
            'X-Api-Key': "APIไม่ควรโชว์ในที่สาธารณะ",
            'Content-Type': 'application/json'
        }
    })
    .then((response) => {
        if (!response.ok) {
            throw new Error("Unable to retrieve data!");
        }
        return response.json(); // แปลงข้อมูลเป็น JSON
    })
    .then((data) => {
        // แสดงผลข้อมูล (Bitcoin API จะส่งค่า price มาให้)
        console.log("=== 💰 Bitcoin Current Price ===");
        console.log(`Latest price: ${data.price} USD`);
        console.log(`Update time: ${new Date(data.timestamp * 1000).toLocaleString()}`);
    })
    .catch((error) => {
        console.error("An error occurred!:", error);
    });
}

getBitcoinPrice();
