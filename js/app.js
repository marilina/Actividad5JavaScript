/*
    ACTIVIDAD 5 · REPARACIÓN DE UN BUSCADOR DE PRODUCTOS
    Desarrollo Web · Semana 5

    IMPORTANTE:
    La interfaz HTML y el código relacionado con el DOM ya están proporcionados.

    Para completar la actividad NO es necesario comprender ni modificar el código
    marcado como "CÓDIGO DE INTERFAZ / DOM - NO MODIFICAR".

    Tu trabajo se concentra en reparar las funciones indicadas con:
    "PROBLEMA A REPARAR".
*/

const productos = [
{id:1,nombre:"Notebook Lenovo IdeaPad 3",categoria:"Notebooks",precio:28990,stock:6,disponible:true,imagen:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80"},
{id:2,nombre:"Notebook ASUS VivoBook 15",categoria:"Notebooks",precio:35990,stock:4,disponible:true,imagen:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=80"},
{id:3,nombre:"Notebook HP Pavilion",categoria:"Notebooks",precio:41990,stock:0,disponible:false,imagen:"https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=80"},
{id:4,nombre:"MacBook Air M2",categoria:"Notebooks",precio:67990,stock:3,disponible:true,imagen:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80"},
{id:5,nombre:"Mouse Logitech M185",categoria:"Accesorios",precio:1290,stock:20,disponible:true,imagen:"https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80"},
{id:6,nombre:"Mouse Logitech MX Master 3S",categoria:"Accesorios",precio:5490,stock:8,disponible:true,imagen:"https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=80"},
{id:7,nombre:"Teclado Mecánico Redragon",categoria:"Accesorios",precio:3890,stock:11,disponible:true,imagen:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80"},
{id:8,nombre:"Webcam Logitech C920",categoria:"Accesorios",precio:4290,stock:0,disponible:false,imagen:"https://images.unsplash.com/photo-1629429408209-1f912961dbd8?auto=format&fit=crop&w=900&q=80"},
{id:9,nombre:"Monitor Samsung 24 pulgadas",categoria:"Monitores",precio:8990,stock:7,disponible:true,imagen:"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80"},
{id:10,nombre:"Monitor LG UltraGear 27 pulgadas",categoria:"Monitores",precio:15990,stock:5,disponible:true,imagen:"https://images.unsplash.com/photo-1585792180666-f7347c490ee2?auto=format&fit=crop&w=900&q=80"},
{id:11,nombre:"Monitor Dell UltraSharp",categoria:"Monitores",precio:21990,stock:2,disponible:true,imagen:"https://images.unsplash.com/photo-1546538915-a9e2c8d0a0b2?auto=format&fit=crop&w=900&q=80"},
{id:12,nombre:"Auriculares Sony WH-1000XM5",categoria:"Audio",precio:14990,stock:6,disponible:true,imagen:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80"},
{id:13,nombre:"Auriculares JBL Tune 510BT",categoria:"Audio",precio:2790,stock:15,disponible:true,imagen:"https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80"},
{id:14,nombre:"Parlante JBL Flip 6",categoria:"Audio",precio:5990,stock:0,disponible:false,imagen:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80"},
{id:15,nombre:"Micrófono HyperX SoloCast",categoria:"Audio",precio:4790,stock:9,disponible:true,imagen:"https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=80"},
{id:16,nombre:"Samsung Galaxy S24",categoria:"Smartphones",precio:44990,stock:5,disponible:true,imagen:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80"},
{id:17,nombre:"iPhone 15",categoria:"Smartphones",precio:58990,stock:4,disponible:true,imagen:"https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=900&q=80"},
{id:18,nombre:"Xiaomi Redmi Note 13",categoria:"Smartphones",precio:16990,stock:10,disponible:true,imagen:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80"},
{id:19,nombre:"Google Pixel 8",categoria:"Smartphones",precio:39990,stock:0,disponible:false,imagen:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=80"},
{id:20,nombre:"Joystick Xbox Wireless",categoria:"Gaming",precio:3990,stock:14,disponible:true,imagen:"https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&w=900&q=80"},
{id:21,nombre:"Joystick DualSense PS5",categoria:"Gaming",precio:4490,stock:12,disponible:true,imagen:"https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=900&q=80"},
{id:22,nombre:"Nintendo Switch OLED",categoria:"Gaming",precio:24990,stock:3,disponible:true,imagen:"https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=900&q=80"},
{id:23,nombre:"Silla Gamer Cougar Armor",categoria:"Gaming",precio:17990,stock:0,disponible:false,imagen:"https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=80"},
{id:24,nombre:"Hub USB-C 7 en 1",categoria:"Accesorios",precio:2490,stock:18,disponible:true,imagen:"https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=80"}
];

// PROBLEMA 1 - Al final donde dice producto.categoria = categoriaSeleccionada, debe ser producto.categoria === categoriaSeleccionada
function filtrarPorCategoria(lista, categoriaSeleccionada) {
    if (categoriaSeleccionada === "Todas") return lista;
    return lista.filter(producto => producto.categoria === categoriaSeleccionada);
}

// PROBLEMA 2 - decía producto.stock >= 0, pero debería ser producto.stock > 0 y
function filtrarDisponibles(lista) {
    return lista.filter(producto => producto.stock > 0 && producto.disponible);
}

// PROBLEMA 3 - había un error en la condición del if, que hacía que no se filtrara correctamente por nombre. Se cambió producto.nombre.includes(textoBusqueda.trim()) a producto.nombre.toLowerCase().includes(textoBusqueda.trim().toLowerCase()) para que la búsqueda sea insensible a mayúsculas y minúsculas.
function buscarPorNombre(lista, textoBusqueda) {
    if (textoBusqueda.trim() === "") return lista;
    return lista.filter(producto => producto.nombre.toLowerCase().includes(textoBusqueda.trim().toLowerCase()));
}

// PROBLEMAS 4 Y 5 - Se cambió el orden de los parámetros en la función de comparación para que se ordene de menor a mayor o de mayor a menor según corresponda.
function ordenarProductos(lista, criterio) {
    const copia = [...lista];
    if (criterio === "price-asc") return copia.sort((a,b) => a.precio - b.precio);
    if (criterio === "price-desc") return copia.sort((a,b) => b.precio - a.precio);
    return copia;
}

// PROBLEMA 6 - se modifica "3" por idBuscado y se agrega || null para que devuelva null si no encuentra el producto.
function buscarProductoPorId(idBuscado) {
    return productos.find(producto => producto.id === idBuscado) || null;
}

// ============================================================
// CÓDIGO DE INTERFAZ / DOM - NO MODIFICAR DURANTE ESTA ACTIVIDAD
// ============================================================
const searchInput=document.querySelector("#searchInput");
const categorySelect=document.querySelector("#categorySelect");
const sortSelect=document.querySelector("#sortSelect");
const availableOnly=document.querySelector("#availableOnly");
const resetButton=document.querySelector("#resetButton");
const productGrid=document.querySelector("#productGrid");
const resultCount=document.querySelector("#resultCount");
const emptyState=document.querySelector("#emptyState");

function obtenerProductosVisibles(){
  let resultado=[...productos];
  resultado=buscarPorNombre(resultado,searchInput.value);
  resultado=filtrarPorCategoria(resultado,categorySelect.value);
  if(availableOnly.checked){resultado=filtrarDisponibles(resultado);}
  resultado=ordenarProductos(resultado,sortSelect.value);
  return resultado;
}

function crearTarjetaProducto(producto){
  const col=document.createElement("div");
  col.className="col-sm-6 col-lg-4 col-xl-3";
  const estado=producto.disponible&&producto.stock>0?`<span class="badge text-bg-success">Disponible</span>`:`<span class="badge text-bg-secondary">Sin disponibilidad</span>`;
  col.innerHTML=`<article class="card product-card"><img src="${producto.imagen}" class="card-img-top product-img" alt="${producto.nombre}" loading="lazy"><div class="card-body d-flex flex-column"><div class="d-flex justify-content-between align-items-start gap-2 mb-2"><span class="badge text-bg-light border category-badge">${producto.categoria}</span>${estado}</div><h3 class="h6 fw-bold mt-2 mb-2">${producto.nombre}</h3><p class="small text-secondary mb-3">Stock disponible: ${producto.stock}</p><div class="d-flex justify-content-between align-items-center mt-auto"><span class="price">$ ${producto.precio.toLocaleString("es-UY")}</span><button class="btn btn-primary btn-sm" type="button" ${!(producto.disponible&&producto.stock>0)?"disabled":""}>Ver producto</button></div></div></article>`;
  return col;
}

function renderizarProductos(){
  const lista=obtenerProductosVisibles();
  productGrid.innerHTML="";
  lista.forEach(producto=>productGrid.append(crearTarjetaProducto(producto)));
  resultCount.textContent=lista.length;
  emptyState.classList.toggle("d-none",lista.length!==0);
}

function restablecerFiltros(){
  searchInput.value="";
  categorySelect.value="Todas";
  sortSelect.value="default";
  availableOnly.checked=false;
  renderizarProductos();
}

searchInput.addEventListener("input",renderizarProductos);
categorySelect.addEventListener("change",renderizarProductos);
sortSelect.addEventListener("change",renderizarProductos);
availableOnly.addEventListener("change",renderizarProductos);
resetButton.addEventListener("click",restablecerFiltros);
renderizarProductos();

const productoEncontrado=buscarProductoPorId(3);
console.log("Resultado de buscar el producto con ID 3:");
console.log(productoEncontrado);
