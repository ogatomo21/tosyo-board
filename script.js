const padZero = (num) => {
    return num.toString().padStart(2, "0");
}

const getChart = async () => {
    const reqSticker = typeof sticker !== "undefined" ? sticker : "^N225";
    const url = `https://script.google.com/macros/s/AKfycbw0zpKmCxPBl4mQk9T9V2htuC8S_P7F6Wvc7YllYQjpz_UFKeEBrdqD5pXZTlKcqvjh/exec?sticker=${reqSticker}`
    const res = await fetch(url)
    return await res.json()
}

const updateChart = async () => {
    let isUpdate = false;
    const data = await getChart();
    console.log(data)

    const priceText = document.getElementById("market-price");
    priceText.textContent = data.marketPrice.toFixed(2);

    const changeText = document.getElementById("market-change");
    const change = data.previousClose ? data.marketPrice - data.previousClose : data.marketPrice - data.marketOpen;
    isUpdate = changeText.textContent != change.toFixed(2);

    const lastUpdatedText = document.getElementById("last-updated");
    const dataUpdatedText = document.getElementById("data-updated");
    const lastUpdated = new Date();
    lastUpdatedText.textContent = `${lastUpdated.getFullYear()}-${padZero(lastUpdated.getMonth() + 1)}-${padZero(lastUpdated.getDate())} ${padZero(lastUpdated.getHours())}:${padZero(lastUpdated.getMinutes())}:${padZero(lastUpdated.getSeconds())}`;
    const dataUpdated = new Date(data.marketTime);
    dataUpdatedText.textContent = `${dataUpdated.getFullYear()}-${padZero(dataUpdated.getMonth() + 1)}-${padZero(dataUpdated.getDate())} ${padZero(dataUpdated.getHours())}:${padZero(dataUpdated.getMinutes())}:${padZero(dataUpdated.getSeconds())}`;

    if(change > 0){
        changeText.textContent = `+${change.toFixed(2)}`;
        changeText.style.color = "#FF0000";
    } else if(change < 0){
        changeText.textContent = change.toFixed(2);
        changeText.style.color = "#7eee03";
    } else {
        changeText.textContent = change.toFixed(2);
        changeText.style.color = "#FFFFFF";
    }

    const openText = document.getElementById("market-open");
    openText.textContent = data.marketOpen.toFixed(2);

    const highText = document.getElementById("market-high");
    highText.textContent = data.marketHigh.toFixed(2);

    const lowText = document.getElementById("market-low");
    lowText.textContent = data.marketLow.toFixed(2);

    if(isUpdate) {
        await chartFlash();
    }
}

const sleep = (time) => new Promise((r) => setTimeout(r, time));

const chartFlash = async  () => {
    const priceBg = document.getElementById("price-bg");
    const changeText = document.getElementById("market-change");
    const changeBg = document.getElementById("change-bg");
    let fromColor = "";

    if(changeText.style.color == "#FF0000") {
        fromColor = "#FF0000";
    } else {
        fromColor = "#7eee03";
    }

    for (let i = 0; i < 3; i++) {
        priceBg.style.color = "#073686";
        priceBg.style.backgroundColor = "#FFFFFF";
        changeText.style.color = "#FFFFFF";
        changeBg.style.backgroundColor = fromColor;
        await sleep(200);
        priceBg.style.color = "#FFFFFF";
        priceBg.style.backgroundColor = "#073686";
        changeText.style.color = fromColor;
        changeBg.style.backgroundColor = "#073686";
        await sleep(500);
    }
}

document.addEventListener("DOMContentLoaded", async () => {
    await updateChart();
    setInterval(updateChart, 10000);
})
