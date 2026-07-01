const productos = document.getElementById("frutas");


const ButtonNEW = document.getElementById("newPr");
const ButtonTienda = document.getElementById("buttonTienda");
const ButtonAdm = document.getElementById("buttonAdm");
const ButtonMan = document.getElementById("buttonMan");
const ButtonVR = document.getElementById("ver");
const ButtonFR = document.getElementById("fr");
const carritoDiv = document.getElementById("carrito");
ButtonFR.onclick = () => mostrar("fruta", "tienda");
ButtonVR.onclick = () => mostrar("verdura", "tienda");
carrito = [];
document.addEventListener("DOMContentLoaded", () => {
  car();
});
cantidades = {};

ventas = [];
rolA = "";
fetch("http://localhost:3000/productos")
  .then((response) => response.json())
  .then((data) => {
    for (p of data) {
      cantidades[p.id] = 0;
    }
    datos = data;
    mostrar("fruta", "tienda");
  })
  .catch((error) => console.error("Error:", error));

function mostrar(cat, rol) {
  rolA = rol;
  let texto = "";
 
  if (rol != "tienda") {
    carritoDiv.style.display = "none";
    ButtonFR.onclick = () => mostrar("fruta", "adm");
    ButtonVR.onclick = () => mostrar("verdura", "adm");
  } else {
    carritoDiv.style.display = "block";
    ButtonFR.onclick = () => mostrar("fruta", "tienda");
    ButtonVR.onclick = () => mostrar("verdura", "tienda");
  }
  if (rol != "manager") {
    if (rol == "adm") {
      ButtonAdm.classList.add("buttonNavActive");
      ButtonTienda.classList.add("buttonNav");
      ButtonMan.classList.add("buttonNav");
      ButtonTienda.classList.remove("buttonNavActive");
      ButtonAdm.classList.remove("buttonNav");
      ButtonMan.classList.remove("buttonNavActive");
    }
    if (cat == "fruta") {
      ButtonFR.classList.add("buttonPRActive");
      ButtonFR.classList.remove("buttonPR");
      ButtonVR.classList.add("buttonPR");
      ButtonVR.classList.remove("buttonPRActive");
    } else {
      ButtonVR.classList.add("buttonPRActive");
      ButtonVR.classList.remove("buttonPR");
      ButtonFR.classList.add("buttonPR");
      ButtonFR.classList.remove("buttonPRActive");
    }
    ButtonFR.style.display = "block";
    ButtonVR.style.display = "block";
    array = datos.filter((x) => x.categoria == cat);
if(rol=="adm"){

}texto+=`<p class="frase" >Pulse Cualquier Producto Para Modificar</p>`
    for (p of array) {
      if (cantidades[p.id] == 0) {
        texto += `<div class="card" id="div${p.id}" ><img src="${
          p.url
        }" height=150 width=200 alt="productos" id="img${p.id}"><p id="nombre${p.id}">${
          p.nombre
        }</p>  <p class="precio" id="precio${p.id}">${p.precio.toFixed(
          2
        )}$/kg</p><p class="tipo" id="tipo${p.id}">${p.categoria}</p>`;
        if (rol == "tienda") {
          ButtonTienda.classList.add("buttonNavActive");
          ButtonAdm.classList.add("buttonNav");
          ButtonMan.classList.add("buttonNav");
          ButtonAdm.classList.remove("buttonNavActive");
          ButtonTienda.classList.remove("buttonNav");
          ButtonMan.classList.remove("buttonNavActive");

          texto += `
    <div>
      <button id="menos" onclick="menos${p.categoria}(${p.id})">-</button>
      <span>${cantidades[p.id]}</span>
      <button id="mas" onclick="mas${p.categoria}(${p.id})">+</button>
    </div>`;
        }
        texto += `</div>`;
      } else {
        texto += `<div class="card" id="div${p.id}"><img  src="${
          p.url
        }" height=150 width=200 alt="productos" id="img${p.id}"><p id="nombre${p.id}">${
          p.nombre
        }</p>  <p class="precio" id="precio${p.id}">${p.precio.toFixed(
          2
        )}$/kg</p><p class="tipo" id="tipo${p.id}">${p.categoria}</p>`;
        if (rol == "tienda") {
          texto += `
    <div>
      <button id="menos" onclick="menos${p.categoria}(${p.id})">-</button>
      <span>${cantidades[p.id]}</span>
      <button id="mas" onclick="mas${p.categoria}(${p.id})">+</button><br>
      
    </div><button id="AnadirCarr" onclick="anadirCarrito(${
      p.id
    })">Añadir</button>`;
        }
        texto += `</div>`;
      }
    }
    if (rol == "adm") {
      ButtonNEW.style.display = "block";
    } else {
      ButtonNEW.style.display = "none";
    }
    productos.innerHTML = texto;
    car();
  } else {
    ButtonMan.classList.add("buttonNavActive");
    ButtonAdm.classList.add("buttonNav");
    ButtonTienda.classList.add("buttonNav");
    ButtonAdm.classList.remove("buttonNavActive");
    ButtonMan.classList.remove("buttonNav");
    ButtonTienda.classList.remove("buttonNavActive");
    ButtonNEW.style.display = "none";

    ventas = JSON.parse(localStorage.getItem("ventas")) || [];
    ventas.sort((a, b) => b.cantidad * b.precio - a.cantidad * a.precio);

    total = 0;
    for (i = 0; i < ventas.length; i++) {
      total += parseFloat(ventas[i].precio * ventas[i].cantidad);
    }

    MasOcurrido = null;
    max = 0;

    for (p of ventas) {
      if (p.cantidad > max) {
        max = p.cantidad;
        MasOcurrido = p.nombre;
      }
    }
    TotVentas = parseInt(localStorage.getItem("total")) || 0;
    texto = ` <p id="resumenG">Resumen Global</p>
    <div class="resumen">
   
            <div class="Recaudacion">
                <p>Recaudación Total</p>
                <h2>${total.toFixed(2)}$</h2>
            </div>

            <div class="totalVentas">
                <p>Total Ventas</p>
                <h2>${TotVentas} Tickets</h2>
            </div>

            <div class="productoEstrella">
                <p>Producto Estrella</p>
                <h2>${MasOcurrido}</h2>
            </div>

            <div class="tableAgr">
            <p class="tituloTable">Inventario de ventas (agrupado)</p><table ><tr>
            <th colspan="2"><p>Producto</p></th><th><p>Kilos Vendidos</p></th><th><p>Frecuencia (Tickets)</p></th><th><p>Ingresos Totales</p></th>
            </tr>`;

    for (p of ventas) {
      texto += `<tr>
                        <td><img src="${p.url}" width=100 height=75></td>
                        <td><p>${p.nombre}</p></td>
                       <td > <p >${p.cantidad}kg</p></td>
                       <td> <p>${p.occ}</p></td>
                       <td > <p class="precioTable">${(
                         p.precio * p.cantidad
                       ).toFixed(2)}$</p></td>
                        
                    </tr>`;
    }
    texto += `</table></div>
        </div>`;
    ButtonFR.style.display = "none";
    ButtonVR.style.display = "none";
    productos.innerHTML = texto;
    
  }
  const  frase= document.querySelector(".frase");
  frase.style.display="none"
  if(rol=="adm"){
  frase.style.display="block"
  }
}

function anadir() {
  texto = `<div class="modificar"><h2>Añadir nuevo producto</h2>
    <label for="nombre">Nombre del producto</label>
    <input type="text" name="nombre" id="nombre" placeholder="Ej: Manzana Golden">
    <label for="precio">Precio ($/kg)</label>
    <input type="number" name="precio" id="precio" placeholder="Ej: 2.50">
    <label for="url">URL de la ímagen</label>
    <input type="text" name="url" id="url" placeholder="Ej: https://ejemplo.com/imagen.jpg">
    <label for="tipo">Tipo de producto</label>
    <select name="tipo" id="tipo">
        <option value="verdura">Verdura</option>
        <option value="fruta">Fruta</option>
    </select> <button class="anaProd"  onclick="guardar()">Añadir Producto</button></div>`;
  carritoDiv.innerHTML = texto;
  carritoDiv.style.display = "block";
}

function guardar() {
  nombreA = document.getElementById("nombre").value;
  precioA = parseFloat(document.getElementById("precio").value);
  tipo = document.getElementById("tipo").value;
  urlA = document.getElementById("url").value;
  anadir();
  fetch("http://localhost:3000/productos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      nombre: nombreA,
      categoria: tipo,
      precio: precioA,
      url: urlA,
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      datos.push(data);
      mostrar(tipo, "adm");
    })
    .catch((error) => console.error("Error:", error));
}
function masfruta(id) {
  if (cantidades[id] < 10) {
    cantidades[id] = cantidades[id] + 1;
    mostrar("fruta", "tienda");
  }
}
function menosfruta(id) {
  if (cantidades[id] > 0) {
    cantidades[id] = cantidades[id] - 1;
    mostrar("fruta", "tienda");
  }

  
}
function masverdura(id) {
  if (cantidades[id] < 10) {
    cantidades[id] = cantidades[id] + 1;
    mostrar("verdura", "tienda");
  }
}
function menosverdura(id) {
  if (cantidades[id] > 0) {
    cantidades[id] = cantidades[id] - 1;
    mostrar("verdura", "tienda");
  }
}
function anadirCarrito(id) {
  carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  producto = carrito.find((x) => x.id == id);

  if (!producto) {
    producto = datos.find((x) => x.id == id);
    carrito.push({ cantidad: cantidades[id], ...producto });
  } else {
    producto["cantidad"] += cantidades[id];
  }
  cantidades[id] = 0;

  mostrar(producto["categoria"], "tienda");
  localStorage.setItem("carrito", JSON.stringify(carrito));
  car();
}
function car() {
  carri = JSON.parse(localStorage.getItem("carrito")) || [];

  if (carri.length != 0) {
    total = 0;
    texto = `<h2 id="tituloCar">Shopping Cart</h2>`;
    for (p = 0; p < carri.length; p++) {
      texto += `<div class="EleCar">
        <img src="${carri[p].url}" width=100 height=75>
        <p>${carri[p].nombre} <span class="cantidad">X${
        carri[p].cantidad
      }</span> <strong>${(carri[p].precio * carri[p].cantidad).toFixed(
        2
      )}$</strong></p>
    <button class="x" onclick="eliminar(${p})">X</button>
        </div><hr>`;
      total += carri[p].precio * carri[p].cantidad;
    }
    texto += `<h2 id="tituloCar">Total: ${total.toFixed(2)}$</h2>
 <div id="checkout"><button  onclick="checkout()">Checkout</button></div>`;
    carritoDiv.innerHTML = texto;
    if (rolA == "tienda") {
      carritoDiv.style.display = "block";
    }
  } else {
    carritoDiv.innerHTML = "";
    carritoDiv.style.display = "none";
  }
}
function eliminar(i) {
  carrito = JSON.parse(localStorage.getItem("carrito"));
  carrito.splice(i,1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  car();
}
function checkout() {
  carrito = JSON.parse(localStorage.getItem("carrito"));
  ventas = JSON.parse(localStorage.getItem("ventas")) || [];
  TotVentas = parseInt(localStorage.getItem("total")) || 0;

  carrito.forEach((e) => {
    if (ventas.find((x) => x.id == e.id)) {
      pr = ventas.find((x) => x.id == e.id);
      pr.cantidad = pr.cantidad + e.cantidad;
      pr.occ += 1;
    } else {
      ventas.push({ ...e, occ: 1 });
    }
  });

  TotVentas++;
  carrito = [];
  localStorage.setItem("ventas", JSON.stringify(ventas));
  localStorage.setItem("total", TotVentas);

  localStorage.setItem("carrito", JSON.stringify(carrito));
  car();
}
document.addEventListener("click", (e) => {
  let divE=null
  if (e.target.id && (e.target.id.startsWith("div") || e.target.id.startsWith("img") || e.target.id.startsWith("nombre") || e.target.id.startsWith("precio") || e.target.id.startsWith("tipo")) && rolA != "tienda") {
    if(e.target.id.startsWith("div")){
 divE = e.target.id.replace("div", "");
    }else if(e.target.id.startsWith("nombre")){
 divE = e.target.id.replace("nombre", "");
    }else if(e.target.id.startsWith("precio")){
divE = e.target.id.replace("precio", "");
    }else if(e.target.id.startsWith("tipo")){
 divE = e.target.id.replace("tipo", "");
    }else{
       divE = e.target.id.replace("img", "");
    }
  
   
    const pr = datos.find((x) => x.id == divE);
    if (datos.find((x) => x.id == divE)) {
      texto = `<div class="modificar"><h2>Modificar producto</h2>
    <label for="nombre">Nombre del producto</label>
    <input type="text" name="nombre" id="nombre" value=${pr.nombre}>
    <label for="precio">Precio ($/kg)</label>
    <input type="number" name="precio" id="precio" value=${pr.precio}>
    <label for="url">URL de la ímagen</label>
    <input type="text" name="url" id="url" value=${pr.url}>
    <label for="tipo">Tipo de producto</label>
    <select name="tipo" id="tipo">
        <option value="verdura" `;
      if (pr.categoria == "verdura") {
        texto += `selected`;
      }
      texto += `>Verdura</option>
        <option value="fruta" `;
      if (pr.categoria == "fruta") {
        texto += `selected`;
      }
      texto += `>Fruta</option>
    </select> <button onclick="modificar(${pr.id})" class="buttonMod">Modificar Producto</button><button class="buttonElimi" onclick="EliminarProducto(${pr.id})">Eliminar Producto</button></div>`;
      carritoDiv.innerHTML = texto;
      carritoDiv.style.display = "block";
    }
  }
});

function modificar(idA) {
  nombreA = document.getElementById("nombre").value;
  precioA = parseFloat(document.getElementById("precio").value);
  tipo = document.getElementById("tipo").value;
  urlA = document.getElementById("url").value;

  fetch(`http://localhost:3000/productos/${idA}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: idA,
      nombre: nombreA,
      categoria: tipo,
      precio: precioA,
      url: urlA,
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      const pr = datos.find((x) => x.id == idA);
      pr.nombre = nombreA;
      pr.categoria = tipo;
      pr.precio = precioA;
      pr.url = urlA;
      mostrar(tipo, "adm");
      carritoDiv.style.display = "none";
    })
    .catch((error) => console.error("Error:", error));
}
function EliminarProducto(idA) {
  const pr = datos.find((x) => x.id == idA);
  cat = pr.categoria;
  fetch(`http://localhost:3000/productos/${idA}`, {
    method: "DELETE",
  })
    .then((response) => {
      if (response.ok) {
        datos = datos.filter((x) => x.id != idA);
        mostrar(pr.categoria, "adm");
      }
    })
    .catch((error) => console.error("Error:", error));
}
