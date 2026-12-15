const CarroModel = require("../models/carro.model");
const ProductoModel = require("../models/producto.model");
const ProductoController = require("./productos.controller")
const CuponModel = require("../models/cupones.model");
const PreciosUtil = require("../utils/precios");

async function anadiraCarroController(req, res) {
  const objCarro = { ...req.body, id_usuario: req.auth.id };

  try {
    await CarroModel.anadiraCarro(objCarro);
    await CarroModel.restarStockVariante(objCarro);

    return res.json({
      ok: true,
      mensaje: "Producto añadido al carrito con éxito",
      carro: {},
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        ok: false,
        mensaje:
          "Este producto ya está en el carrito. Intenta con otro producto.",
        carro: {},
      });
    }

    console.error("Error al registrar el producto:", error);
    return res.status(500).json({
      ok: false,
      mensaje: "Error del servidor",
      carro: {},
    });
  }
}

async function obtenerProductosCarritoPorIdUsuarioController(req, res) {
  const objCarro = { id_usuario: req.auth.id };
  var variantes = [];

  try {
    const carro = await CarroModel.obtenerVariantesCarritoPorIdUsuario(
      objCarro.id_usuario
    );

    for (let i = 0; i < carro.length; i++) {
      const variante = (
        await ProductoModel.obtenerVariantePorIdVariante(carro[i].id_variante)
      )[0];
      variantes.push({
        id: variante.id,
        id_producto: variante.id_producto,
        precio: variante.precio,
        stock: variante.stock,
        id_variacion: variante.id_variacion,
        id_variacion: variante.id_variacion,
        valor_variacion: variante.valor_variacion,
        cantidad: carro[i].cantidad,
      });
    }
    
    var resultados = [];

    
    if (variantes.length > 0) {
      var producto = (
        await ProductoModel.obtenerProductoPorId(variantes[0].id_producto)
      )[0];
      producto = (await ProductoController.obtenerDatosProducto(producto)).datos
      
      resultados.push({
        producto: producto,
        variantes: [variantes[0]],
      });

      for (let i = 1; i < variantes.length; i++) {
        if (
          resultados.some((x) => {
            return x.producto.producto.id_producto == variantes[i].id_producto;
          })
        ) {
            var posicion= resultados.findIndex((x) => x.producto.producto.id_producto == variantes[i].id_producto)
            resultados[posicion].variantes.push(variantes[i]);
            
        } else {
          var producto = (await ProductoModel.obtenerProductoPorId(
            variantes[i].id_producto
          ))[0];
          producto = (await ProductoController.obtenerDatosProducto(producto))
            .datos;
          
          resultados.push({ producto: producto, variantes: [variantes[i]] });
        }
      }
    }

    res.json({
      ok: true,
      mensaje: "Productos encontrados",
      productos: resultados,
    });
  } catch (error) {
    console.error("Error en la búsqueda del producto:", error);
    res.status(500).json({
      ok: false,
      mensaje: "Error del servidor",
      productos: [],
    });
  }
}

 async function eliminarDeCarroController(req, res) {
   const id = req.body.id_variante;
   
   try {
     const resultado = await CarroModel.eliminarDeCarroPorIdVariante(req.auth.id, id);

     if (resultado.length === 0) {
       return res
         .status(404)
         .json({ ok: true, mensaje: "Producto no encontrado", carro: {} });
     }
 
     // Se repone lo que había en el carrito, no lo que diga el cliente.
     await CarroModel.sumarStockVariante({ id: id, cantidad: resultado[0].cantidad });

     res.json({
       ok: true,
       mensaje: "El producto se ha eliminado del carrito con éxito",
       carro: {},
     });
   } catch (err) {
     
     res
       .status(500)
       .json({ ok: true, mensaje: "Error en el servidor", carro: {} });
   }
 }


// El importe y los precios se calculan aquí a partir de la base de datos.
// Lo que envíe el cliente (importe, variantes, precios) se ignora.
async function completarCompraController(req, res) {
  const idUsuario = req.auth.id;
  const idCuponSolicitado = parseInt(req.body.idCupon, 10);

  try {
    const lineas = await CarroModel.obtenerLineasCompra(idUsuario);
    if (lineas.length === 0) {
      return res.status(400).json({ ok: false, mensaje: "El carrito está vacío", carro: {} });
    }

    const subtotal = PreciosUtil.subtotalCentimos(lineas);

    let idCupon = null;
    let importeCentimos = subtotal;
    if (!Number.isNaN(idCuponSolicitado)) {
      const cupones = await CuponModel.obtenerPorId(idCuponSolicitado);
      const conCupon = PreciosUtil.importeConCupon(
        subtotal,
        cupones[0],
        PreciosUtil.fechaHoyLocal()
      );
      // Si el cupón no es aplicable, la compra se cobra sin descuento y no se registra cupón.
      if (conCupon !== null) {
        importeCentimos = conCupon;
        idCupon = idCuponSolicitado;
      }
    }

    const importe = importeCentimos / 100;
    const lineasCompra = lineas.map((l) => ({
      id_variante: l.id_variante,
      cantidad: parseInt(l.cantidad, 10),
      precio: parseFloat(l.precio),
    }));

    await CarroModel.guardarCompra({
      id_usuario: idUsuario,
      id_cupon: idCupon,
      importe: importe,
      lineas: lineasCompra,
    });

    return res.json({
      ok: true,
      mensaje: "Compra realizada con éxito",
      importe: importe,
      carro: {},
    });
  } catch (error) {
    console.error("Error al completar la compra:", error);
    return res.status(500).json({ ok: false, mensaje: "Error en la compra", carro: {} });
  }
}

module.exports = {
  anadiraCarroController,
  obtenerProductosCarritoPorIdUsuarioController,
  eliminarDeCarroController,
  completarCompraController,
};
