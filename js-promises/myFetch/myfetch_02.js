function getGdpGrowth(country) {
    const apiKey = 'APIไม่ควรโชว์ในที่สาธารณะ';
    const url = `https://api.api-ninjas.com/v1/gdp?country=${country}`;

    // 1. เริ่มส่งคำขอข้อมูล
    fetch(url, {
        method: 'GET',
        headers: {
            'X-Api-Key': apiKey,
            'Content-Type': 'application/json'
        }
    })
    // 2. รับคำตอบและแปลงเป็น JSON
    .then((response) => {
        if (!response.ok) {
            throw new Error("I couldn't find any information about this country!");
        }
        return response.json();
    })
    // 3. จัดการข้อมูลที่เป็นรายการ (Array)
    .then((data) => {
        console.log(`=== 📈 GDP History of ${country} ===`);
        
        // ข้อมูล GDP จะมาเป็น "รายการย้อนหลัง" (Array)
        data.forEach((item) => {
            console.log(`ปี: ${item.year} | GDP: ${item.gdp} USD`);
        });
    })
    .catch((error) => {
        console.error("Error!:", error);
    });
}

// ลองรันหาข้อมูลของประเทศอะไรก็ได้
getGdpGrowth("Thailand");