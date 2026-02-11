const request = require('supertest')
const app = require('../server') 

describe('API Cafetería Nanacao ☕', () => {

  // 1️⃣ GET /cafes
  it('GET /cafes responde 200 y devuelve un arreglo con al menos 1 café', async () => {
    const res = await request(app).get('/cafes')

    expect(res.statusCode).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
    expect(res.body.length).toBeGreaterThan(0)
  })


  // 2️⃣ DELETE con id inexistente → 404
  it('DELETE /cafes/:id devuelve 404 si el café no existe', async () => {
    const res = await request(app).delete('/cafes/99999')

    expect(res.statusCode).toBe(404)
  })


  // 3️⃣ POST crea café → 201
  it('POST /cafes agrega un café y devuelve 201', async () => {
    const nuevoCafe = {
      id: Date.now(), 
      nombre: 'Latte Test',
      precio: 2500
    }

    const res = await request(app)
      .post('/cafes')
      .send(nuevoCafe)

    expect(res.statusCode).toBe(201)
    expect(res.body).toMatchObject(nuevoCafe)
  })


  // 4️⃣ PUT id distinto → 400
  it('PUT /cafes devuelve 400 si el id del parámetro y payload son distintos', async () => {
    const cafeActualizado = {
      id: 2,
      nombre: 'Café Error',
      precio: 3000
    }

    const res = await request(app)
      .put('/cafes/1') 
      .send(cafeActualizado)

    expect(res.statusCode).toBe(400)
  })

})
