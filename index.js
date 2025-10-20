import express from "express";
const app = express()
const port = 3000
//access data from frontend
app.use(express.json())

let saturnData = []
let nextId = 1;

//add a new item
app.post('/saturn', (req, res) =>{
   const {name,price} = req.body
   const newSaturn = {id: nextId++, name, price}
   saturnData.push(newSaturn)
   res.status(201).send(newSaturn)
} )

//get all items
app.get('/saturn', (req,res) => {
    res.status(200).send(saturnData)
})

//get item with id
app.get('/saturn/:id', (req,res) => {
  const saturn = saturnData.find(t => t.id === parseInt(req.params.id))
  if(!saturn) {
    return res.status(404).send('Tea not found')
  }
  res.status(200).send(saturn)
})

//update tea

app.put('/saturn/:id', (req,res) => {
    const saturnId = req.params.id
    const saturn = saturnData.find(t => t.id === parseInt(saturnId))

    if(!saturn) {
    return res.status(404).send('Tea not found')
  }

  const {name, price} = req.body
  saturn.name = name
  saturn.price = price
  res.status(200). send (saturn)
})

//delete tea
app.delete('/saturn/:id', (req,res) => {
  const index = saturnData.findIndex(t => t.id === parseInt(req.params.id))

  if(index === -1) {
    return res.status(404). send('tea Not found')
  }

  saturnData.splice(index, 1)
  return res.status(204).send('deldeted')
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
