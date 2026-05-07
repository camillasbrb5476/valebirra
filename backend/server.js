require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()

// Middlewares
app.use(cors())
app.use(express.json())

// Conectar ao MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Conectado ao MongoDB'))
  .catch(err => console.log('❌ Erro ao conectar ao MongoDB:', err))

// Routes
app.use('/api/auth', require('./routes/auth'))
app.use('/api/funcionarios', require('./routes/funcionarios'))
app.use('/api/vales', require('./routes/vales'))
app.use('/api/admin', require('./routes/admin'))

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`)
})
