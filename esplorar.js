document.getElementById("filtro").addEventListener("change", function() {

    const opcion = this.value;
    const galeria = document.getElementById("galeria");

    galeria.innerHTML = "";

    if(opcion === "hogar"){
        galeria.innerHTML = `
            <div class="camara">
            <img src="camara1.jpg" width="250">
            <h2>Camara Sony Alpha PXW-X200 </h2>
            <p>Resolución 4K</p>
            <p>Ideal para interiores</p>
            <p>$3.800.000</p>
            <button onclick="agregarAlCarrito('Camara Sony Alpha PXW-X200', 3800000)">Comprar</button>
        </div>
        `;
        galeria.innerHTML += `
        <div class="camara">
            <img src="camarax1.jpg" width="250">
            <h2>Camara Sony x1</h2>
            <p>Resolución 4K</p>
            <p>Ideal para interiores</p>
            <p>$3.000.000</p>
            <button onclick="agregarAlCarrito('Camara Sony x1', 3000000)">Comprar</button>
        </div>
        `;
        galeria.innerHTML += `
        <div class="camara">
            <img src="camarax3.jpg" width="250">
            <h2>Camara Sony x3</h2>
            <p>Resolución 4K</p>
            <p>Ideal para interiores</p>
            <p>$7.000.000</p>
            <button onclick="agregarAlCarrito('Camara Sony x3', 7000000)">Comprar</button>
        </div>
        `;
    }

    else if(opcion === "negocio"){
        galeria.innerHTML = `
            <img src="negocio1.jpg" width="200">
            <img src="negocio2.jpg" width="200">
            <img src="negocio3.jpg" width="200">
        `;
    }

    else if(opcion === "seguridad"){
        galeria.innerHTML = `
            <img src="seguridad1.jpg" width="200">
            <img src="seguridad2.jpg" width="200">
            <img src="seguridad3.jpg" width="200">
        `;
    }

});