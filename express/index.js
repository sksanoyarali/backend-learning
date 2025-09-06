const express = require('express')
const app = express()

const port = 3000

app.get('/', (req, res) => {
  res.send('Hello guys this is my server')
})
app.get('/home', (req, res) => {
  res.send('Hello guys this is home page')
})
app.get('/contact', (req, res) => {
  res.send('Hello guys contact page')
})
app.get('*', (req, res) => {
  res.send('This path doesnot exist')
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
