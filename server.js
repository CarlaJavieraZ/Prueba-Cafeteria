const express = require('express')

const app = express()
app.use(express.json())

//  "Base de datos" fake en memoria
let cafes = [
  { id: 1, nombre: 'Americano', precio: 2000 },
  { id: 2, nombre: 'Latte', precio: 2500 }
]

/*
========================
RUTAS
========================
*/

// GET todos
app.get('/cafes', (req, res) => {
  res.status(200).json(cafes)
})


// POST nuevo café
app.post('/cafes', (req, res) => {
  cafes.push(req.body)
  res.status(201).json(req.body)
})


// DELETE por id
app.delete('/cafes/:id', (req, res) => {
  const id = Number(req.params.id)

  const index = cafes.findIndex(c => c.id === id)

  if (index === -1) {
    return res.status(404).json({ message: 'No existe' })
  }

  cafes.splice(index, 1)

  res.status(200).json({ message: 'Eliminado' })
})


// PUT actualizar
app.put('/cafes/:id', (req, res) => {
  const idParam = Number(req.params.id)
  const { id } = req.body

  // requisito 4 → id distinto => 400
  if (idParam !== id) {
    return res.status(400).json({ message: 'IDs no coinciden' })
  }

  const index = cafes.findIndex(c => c.id === idParam)

  cafes[index] = req.body

  res.status(200).json(cafes[index])
})



module.exports = app



if (require.main === module) {
  app.listen(3000, () => console.log('Servidor corriendo en 3000'))
}
