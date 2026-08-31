const productos = 
[ 
{ id: 1, nombre: "Laptop Lenovo", categoria: "Computadores", precio: 2500000, stock: 5 }, 
{ id: 2, nombre: "Mouse Logitech", categoria: "Accesorios", precio: 85000, stock: 15 }, 
{ id: 3, nombre: "Teclado Logitech", categoria: "Accesorios", precio: 120000, stock: 8 }, 
{ id: 4, nombre: "Monitor Samsung", categoria: "Monitores", precio: 950000, stock: 4 }, 
{ id: 5, nombre: "Laptop HP", categoria: "Computadores", precio: 3200000, stock: 0 }, 
{ id: 6, nombre: "Monitor LG", categoria: "Monitores", precio: 1100000, stock: 3 }, 
{ id: 7, nombre: "Webcam Logitech", categoria: "Accesorios", precio: 180000, stock: 10 }, 
{ id: 8, nombre: "Laptop Asus", categoria: "Computadores", precio: 2800000, stock: 2 } 
];

function obtenerProductosAgotados(){
    return productos.filter(producto =>producto.stock === 0);
}

console.log("Productos agotados");
console.log(obtenerProductosAgotados());

function obtenerProductosStockBajo(){
    return productos.filter(producto => producto.stock > 0 && producto.stock <= 3);
}

console.log("Productos con stock bajo");
console.log(obtenerProductosStockBajo());

function calcularValorInventario(){
    return productos.reduce((total, producto) => {
        return total + (producto.precio * producto.stock);
    }, 0)
}

console.log("Valor inventario");
console.log(calcularValorInventario());

function obtenerNombresProductos(){
    return productos.map(producto => producto.nombre);
}

console.log("Nombres de los productos");
console.log(obtenerNombresProductos());

function contarProductos(){
    return productos.length;
}

console.log("Numero de productos");
console.log(contarProductos());

getElementById()