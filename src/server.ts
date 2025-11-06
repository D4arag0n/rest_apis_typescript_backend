import express from 'express'
import cors, { CorsOptions } from 'cors'
import morgan from 'morgan'
import router from './router'
import db from './config/db'
import colors from 'colors'
import swaggerUi from 'swagger-ui-express'
import swaggerSpec, { swaggerOptions } from './config/swagger'

import path from 'path';


//Conectamos a la BD
export async function connectDB(){
    try {
        await db.authenticate()
        await db.sync() //Este nos permite leer los cambios que se hagan en la BD
        console.log( colors.blue.bold ('Conexion exitosa a la BD') )
    } catch (error) {
        //console.log(error)
        console.log( colors.red.bold('Hubo un problema con la conexion a la BD'))
    }
}

connectDB()

//Instancia de Express
const server = express()

//Permitir conexiones
const corsOptions : CorsOptions = {
    origin: function(origin, callback){
        if(origin === process.env.FRONTEND_URL){
            callback(null, true)
        }else{
            callback(new Error("Error de CORS"))
        }
    }
}
server.use(cors(corsOptions))

// Servir archivos estáticos desde la carpeta public
server.use(express.static(path.join(__dirname, '../public')));

//Leer datos de formulario
server.use(express.json()) //De esta forma habilitamos que podamos leer desde un formulario

//Morgan
server.use(morgan('dev')) //Existen varias opciones dev, short, tiny, ... 

//Aqui mandamos a llamar las rutas 
server.use('/api/products/', router)

//DOCS
server.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerOptions) )

export default server