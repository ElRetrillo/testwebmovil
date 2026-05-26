const store = require("../data/store");
const {
  buscarPlato,
  normalizarIngredientesPlato,
  detallePlato
} = require("../helpers/platosHelper");

const { buscarIngrediente } = require("../helpers/ingredientesHelper");

function obtenerPlatos(req, res) {
  res.json(store.platos.map(detallePlato));
}

function crearPlato(req, res) {
  const { nombre, precio, ingredientes } = req.body;

  // TODO: validar nombre
  if (!nombre.lenght >0){return res.status(400).json ({mensaje: "Colocar un nombre valido"});}
  // TODO: validar precio numérico y mayor que 0
  if (precio <= 0) {return res.status(400).json ({mensaje: "Ingresa un numero sobre 0"});}
  // TODO: validar que ingredientes exista y sea un arreglo
  if (!ingredientes && Array.isArray(ingredientes)){return res.status(400).json ({mensaje: "No existen estos ingredientes"});}
  // TODO: validar que ingredientes no esté vacío
  if (ingredientes.lenght <=0){return res.status(400).json ({mensaje: "La lista de ingredientes esta vacia"});}
  // TODO: validar que cada item tenga ingredienteId
  ingredientes.map((ingrediente) => {
    if (!ingrediente.ingredienteId){
      return res.status(400).json ({mensaje: "este ingrediente no tiene asignado id"})
    }
  })
  // TODO: validar que cada ingredienteId exista
  
  // TODO: validar que cada cantidad sea numérica y mayor que 0

  const nuevoPlato = {
    id: store.nextPlatoId++,
    nombre: nombre,
    precio: Number(precio),
    ingredientes: normalizarIngredientesPlato(ingredientes)
  };

  store.platos.push(nuevoPlato);


  // TODO: Devolver el detalle de nuevoPlato usando la función detallePlato(), un 201 y un mensaje de éxito.
}

function actualizarPlato(req, res) {
  const plato = buscarPlato(req.params.id);

  if (!plato) {
    return res.status(404).json({ mensaje: "Plato no encontrado" });
  }

  plato.nombre = req.body.nombre;
  plato.precio = Number(req.body.precio);
  plato.ingredientes = normalizarIngredientesPlato(req.body.ingredientes);

  return res.json(detallePlato(plato));
}

function eliminarPlato(req, res) {
  store.platos = store.platos.filter((plato) => plato.id !== Number(req.params.id));
  res.json({ mensaje: "Plato eliminado" });
}

module.exports = {
  obtenerPlatos,
  crearPlato,
  actualizarPlato,
  eliminarPlato
};
