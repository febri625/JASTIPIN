// SIMPAN DATA JASTIP

function simpanJastip(){

    let data = {

    nama: document.getElementById("nama").value,

    kategori: document.getElementById("kategori").value,

    harga: document.getElementById("harga").value,

    fee: document.getElementById("fee").value,

    deskripsi: document.getElementById("deskripsi").value,

    gambar: document.getElementById("gambar").value

};


    let jastip = JSON.parse(
        localStorage.getItem("jastip")
    ) || [];


    jastip.push(data);


    localStorage.setItem(
        "jastip",
        JSON.stringify(jastip)
    );


    alert("Jastip berhasil ditambahkan 💗");


    window.location.href = "index.html";

}

function tampilkanJastip(){

let container = document.getElementById("produk-container");


if(!container){
    return;
}


let dataJastip = JSON.parse(
localStorage.getItem("jastip")
) || [];


container.innerHTML = "";


if(dataJastip.length == 0){

container.innerHTML = `

<div class="produk-card">

<h3>
Belum ada jastip
</h3>

<p>
Jadilah penyedia jastip pertama!
</p>

</div>

`;

return;

}


dataJastip.forEach((data,index)=>{


container.innerHTML += `

<div class="produk-card" onclick="lihatDetail(${index})">

<img 
src="${data.gambar}" 
class="produk-img"
>

<h3>
${data.nama}
</h3>

<span>
${data.kategori}
</span>

<p>
${data.deskripsi}
</p>

<h4>
💰 Rp${Number(data.harga).toLocaleString("id-ID")}
</h4>

<small>
✨ Fee Rp${Number(data.fee).toLocaleString("id-ID")}
</small>

</div>

`;


});


}

// REGISTER USER

function register(){


let nama =
document.getElementById("nama").value;


let email =
document.getElementById("email").value;


let password =
document.getElementById("password").value;

let role =
document.getElementById("role").value;

let user = {

nama:nama,

email:email,

password:password,

role:role

};

localStorage.setItem(
"user",
JSON.stringify(user)
);



alert("Registrasi berhasil 💗");


window.location.href="login.html";
}

// LOGIN USER

function login(){

    localStorage.setItem("login", "true");

    alert("Login berhasil 💗");

    window.location.href = "dashboard.html";

}