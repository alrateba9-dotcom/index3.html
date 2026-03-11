function openSection(sectionId){
    document.querySelectorAll('.section').forEach(sec=>{
        sec.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
}

window.onload = function(){
    loadProducts("gems");
    if(!localStorage.getItem("gems")){
        addDefaultBatches("gems");
    }
};

function loadProducts(section){
    const container = document.getElementById(section+"-container");
    const saved = localStorage.getItem(section);
    if(!saved) return;
    const products = JSON.parse(saved);
    products.forEach(p => {
        createProductBox(section, p.img, p.name, p.price, p.desc);
    });
}

function saveProducts(section){
    const container = document.getElementById(section+"-container");
    const boxes = container.querySelectorAll(".image-box");
    let data = [];
    boxes.forEach(box => {
        const img = box.querySelector("img").src;
        const name = box.querySelector("h3").textContent;
        const price = box.querySelector(".price").textContent;
        const desc = box.querySelector("p").textContent;
        data.push({img: img, name: name, price: price, desc: desc});
    });
    localStorage.setItem(section,JSON.stringify(data));
}

function addDefaultBatches(section){
    const batches = [
        {name:"100 جوهرة", price:"2$", desc:"شحن سريع", img:"https://i.ibb.co/7Q4M7Kr/gems.png"},
        {name:"310 جوهرة", price:"5$", desc:"شحن سريع", img:"https://i.ibb.co/7Q4M7Kr/gems.png"},
        {name:"520 جوهرة", price:"7$", desc:"شحن سريع", img:"https://i.ibb.co/7Q4M7Kr/gems.png"},
        {name:"1060 جوهرة", price:"12$", desc:"شحن سريع", img:"https://i.ibb.co/7Q4M7Kr/gems.png"}
    ];

    batches.forEach(b => {
        createProductBox(section,b.img,b.name,b.price,b.desc);
    });
    saveProducts(section);
}

function addImage(section){
    const pass = prompt("أدخل كلمة السر لإضافة المنتج:");
    if(pass !== "123456"){ alert("كلمة السر خطأ"); return; }

    const name = prompt("اسم الباقة:");
    const price = prompt("السعر:");
    const desc = prompt("الوصف:");
    const imgSrc = prompt("رابط الصورة:");

    createProductBox(section,imgSrc,name,price,desc);
    saveProducts(section);
}

function createProductBox(section,imgSrc,name,price,desc){
    const container = document.getElementById(section+"-container");
    const box = document.createElement("div");
    box.classList.add("image-box");

    box.innerHTML = `
        <img src="${imgSrc}">
        <h3>${name}</h3>
        <p>${desc}</p>
        <div class="price">${price}</div>
        <button class="buy-btn" onclick="orderWhatsApp('${name}','${price}')">اطلب عبر واتساب</button>
        <button class="delete-btn">حذف</button>
        <button class="edit-btn">تعديل</button>
    `;

    box.querySelector(".delete-btn").onclick = ()=>{
        const delPass = prompt("أدخل كلمة السر للحذف:");
        if(delPass === "123456"){
            container.removeChild(box);
            saveProducts(section);
        }else{
            alert("كلمة السر خطأ");
        }
    };

    box.querySelector(".edit-btn").onclick = ()=>{
        const editPass = prompt("أدخل كلمة السر للتعديل:");
        if(editPass !== "123456"){ alert("كلمة السر خطأ"); return; }

        const newName = prompt("اسم الباقة:", name);
        const newPrice = prompt("السعر:", price);
        const newDesc = prompt("الوصف:", desc);
        const newImg = prompt("رابط صورة جديد (اتركه كما هو إذا لم ترغب بتغيير الصورة):", imgSrc);

        box.querySelector("h3").textContent = newName;
        box.querySelector(".price").textContent = newPrice;
        box.querySelector("p").textContent = newDesc;
        if(newImg) box.querySelector("img").src = newImg;

        saveProducts(section);
    };

    container.appendChild(box);
}

function orderWhatsApp(name,price){
    let message = `مرحبا اريد طلب باقة ${name} بسعر ${price}`;
    let url = `https://wa.me/963982388119?text=${encodeURIComponent(message)}`;
    window.open(url,"_blank");
}