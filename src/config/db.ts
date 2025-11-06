import { Sequelize } from 'sequelize-typescript'
import dotenv from 'dotenv'

dotenv.config()

const db = new Sequelize(process.env.DATABASE_URL, {
    models: [__dirname + '/../models/**/*'], //Aqui le quitamos la extension .ts, para que al compilar pueda leer correctamente los archivos JS
    logging: false //De esta forma deshabilitamos los Logs que se muestran en consola, esto para poder ejecutar el Test
})
//Al final de la cadena de la url de la conexion agregamos esto ?ssl=true
//En el archivo server llamamos la configuracion
export default db