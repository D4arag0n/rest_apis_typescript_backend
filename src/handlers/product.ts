import {Request, Response}  from 'express'
import Product from '../models/Product.model'

export const getProducts = async (req: Request, res: Response) => {
    try {
        const products = await Product.findAll({
            order:[
                ['price', 'DESC']
            ],
            attributes: {exclude: ['createdAt', 'updatedAt']}
        })

        res.json({data: products})
    } catch (error) {
        console.log(error)
    }

}

export const getProductById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        //Obtenemos el producto
        const product = await Product.findByPk(id)

        if(!product){
            return res.status(404).json({
                error: "Producto no encontrado"
            })
        }

        res.json({data: product})
    } catch (error) {
        console.log(error)
    }

}

export const createProduct = async (req: Request, res: Response) => {
    //Todo esto comentado es como se puede usar en el handler o controller
    //se comento por que se hizo la validacion en el router y se uso un middleware , para arrojar los mensaje de error
    /*await check('name').notEmpty().withMessage('El nombre del producto no puede ir vacio').run(req)
    await check('price')
        .isNumeric().withMessage('Valor no válido')
        .notEmpty().withMessage('El precio del producto no puede ir vacio')
        .custom(valor => valor > 0).withMessage('Precio no válido')
        .run(req)

    let errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()})
    }*/
    
    try {
        const product = await Product.create(req.body)
        res.status(201).json({data: product})
    } catch (error) {
        console.log(error)
    }
}

export const updateProduct = async(req: Request, res: Response) => {
    try {
        const { id } = req.params
        //Obtenemos el producto
        const product = await Product.findByPk(id)

        if(!product){
            return res.status(404).json({
                error: "Producto no encontrado"
            })
        }

        //Actualizar el producto
        await product.update(req.body)
        await product.save()

        res.json({data: product})
    } catch (error) {
        console.log(error)
    }
}

export const updateAvailability = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        //Obtenemos el producto
        const product = await Product.findByPk(id)

        if(!product){
            return res.status(404).json({
                error: "Producto no encontrado"
            })
        }
        //Actualizar el producto
        const newAvailability = !product.dataValues.availability //de esta forma obtenemos el valor que tiene desde la BD
        //y con el signo "!" le decimos que asigne el valor contrario
        console.log(product.dataValues.availability)
        await product.update({ availability: newAvailability})

        res.json({data: product})
    } catch (error) {
        console.log(error)
    }
}

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        //Obtenemos el producto
        const product = await Product.findByPk(id)

        if(!product){
            return res.status(404).json({
                error: "Producto no encontrado"
            })
        }

        product.destroy()
        res.json({data: 'Producto Eliminado'})
    } catch (error) {
        console.log(error)
    }
}