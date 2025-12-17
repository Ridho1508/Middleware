const express = require('express')
const logger = require('./middlewares/logger')
const auth = require('./middlewares/userAuth')

const PORT = 8000
const route = require('./routes/user-route')

const app = express()

app.use(logger)
app.use(auth)
app.use('/api/user',route)

app.listen(PORT, ()=>{
    console.log(`http://localhost:${PORT}/api/user`);

})
