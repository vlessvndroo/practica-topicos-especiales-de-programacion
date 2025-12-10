import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose, { connect } from 'mongoose'
import { User } from './user.js'

const app = express()
dotenv.config()

const connectDB = () => {
    const {
        MONGO_USERNAME,
        MONGO_PASSWORD,
        MONGO_PORT,
        MONGO_DB,
        MONGO_HOSTNAME
    } = process.env

    const url = `mongodb://${MONGO_USERNAME}:${MONGO_PASSWORD}@${MONGO_HOSTNAME}:${MONGO_PORT}/${MONGO_DB}?authSource=admin`

    mongoose.connect(url).then(function () {
        console.log('MongoDB is connected')
    })
    .catch(function (err) {
        console.log(err)
    })
}

const port = 3005
app.use(cors({ origin: '*' })) // cors
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ extended: false }))

app.listen(port, function () {
    connectDB()
    console.log(`Api corriendo en http://localhost:${port}!`)
})

app.get('/', (req, res) => {
    console.log('Endpoint Practica TEP')
    res.status(200).send('Hola, Endpoint Practica TEP esta funcionando')
});

app.post('/', async (req, res) => {
    try {
        var data = req.body

        var newUser = new User(data)

        await newUser.save()
        res.status(200).send({
            success: true,
            message: 'Usuario creado correctamente',
            outcome: []
        })
    }
    catch (err) {
        res.status(400).send({
            success: false,
            message: 'Error al crear el usuario',
            outcome: []
        })
    }
})

app.get('/usuarios', async (req, res) => {
    try {
        var usuarios = await User.find().exec()

        res.status(200).send({
            success: true,
            message: 'Usuarios obtenidos correctamente',
            outcome: [usuarios]
        })
    }
    catch (err) {
        res.status(400).send({
            success: false,
            message: 'Error al obtener los usuarios',
            outcome: []
        })
    }
})