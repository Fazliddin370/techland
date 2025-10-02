let AllData = [];
async function GetData() {
    const date = await fetch("./cb.json");
    const rezult = await date.json();
    AllData = rezult;
    console.log(rezult);
    displayData(rezult)
}
function displayData(data) {
    const macbox = document.querySelector(".mac-box")
    macbox.innerHTML = '';
    data.forEach((item) => {
        const macbook = document.createElement("div")
        macbook.setAttribute("class", "macbook")
        macbook.innerHTML = `
    <img src=${item.image} alt="">
    <h2>${item.title}</h2>
    <span>
        <h3>${item.price}</h3>
        <del>${item.old_price}</del>
    </span>
    <p>${item.description}</p>
    <h5>${item.category}</h5>
    <div class="hot">
        <div class="box">
            <div class="star">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                    <path
                        d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" />
                </svg>
                <p>5.0</p>
            </div>
            <div>
                <p class="sold">| Sold 72</p>
            </div>
        </div>
        <div class="shopping">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path
                    d="M0 72C0 58.7 10.7 48 24 48L69.3 48C96.4 48 119.6 67.4 124.4 94L162.6 304L472.4 304C483.9 304 493.8 295.8 496 284.5L528.4 115.5C530.9 102.5 543.5 94 556.5 96.5C569.5 99 578 111.6 575.5 124.6L543.1 293.6C536.6 327.5 506.9 352 472.4 352L171.4 352L176.5 380.3C178.6 391.7 188.5 400 200.1 400L456 400C469.3 400 480 410.7 480 424C480 437.3 469.3 448 456 448L200.1 448C165.3 448 135.5 423.1 129.3 388.9L77.2 102.6C76.5 98.8 73.2 96 69.3 96L24 96C10.7 96 0 85.3 0 72zM160 528C160 501.5 181.5 480 208 480C234.5 480 256 501.5 256 528C256 554.5 234.5 576 208 576C181.5 576 160 554.5 160 528zM384 528C384 501.5 405.5 480 432 480C458.5 480 480 501.5 480 528C480 554.5 458.5 576 432 576C405.5 576 384 554.5 384 528zM320 64C333.3 64 344 74.7 344 88L344 136L392 136C405.3 136 416 146.7 416 160C416 173.3 405.3 184 392 184L344 184L344 232C344 245.3 333.3 256 320 256C306.7 256 296 245.3 296 232L296 184L248 184C234.7 184 224 173.3 224 160C224 146.7 234.7 136 248 136L296 136L296 88C296 74.7 306.7 64 320 64z" />
            </svg>
        </div>
      </div
        `
        macbox.append(macbook)
    });
}

function filters(value){
    let product;
    if(value === 'hammasi'){
        product = AllData
        console.log(product);
    }else if(value === 'Laptop - MacBook Pro'){
        product = AllData.filter((item)=> item.category === 'Laptop - MacBook Pro')
        console.log(product);
    }else if(value === 'Ultrabook - Apple'){
        product = AllData.filter((item)=> item.category === 'Ultrabook - Apple')
        console.log(product);
    }else if(value === 'Notebook - Apple'){
        product = AllData.filter((item)=> item.category === 'Notebook - Apple')
        console.log(product);
    }else if(value === 'Apple Devices'){
        product = AllData.filter((item)=> item.category === 'Apple Devices')
        console.log(product);
    }else if(value === 'Premium Laptops'){
        product = AllData.filter((item)=> item.category === 'Premium Laptops')
        console.log(product);
    }else if(value === 'Portable Macs'){
        product = AllData.filter((item)=> item.category === 'Portable Macs')
        console.log(product);
    }else if(value === 'Workstation Laptops'){
        product = AllData.filter((item)=> item.category === 'Workstation Laptops')
        console.log(product);
    }else if(value === 'Apple Mac Collection'){
        product = AllData.filter((item)=> item.category === 'Apple Mac Collection')
        console.log(product);
    }
    displayData(product)
}
GetData()