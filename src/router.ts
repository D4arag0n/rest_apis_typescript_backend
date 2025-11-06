import { Router } from "express";
import { body, param } from 'express-validator'
import { createProduct, deleteProduct, getProductById, getProducts, updateAvailability, updateProduct } from "./handlers/product";
import { handleInputProducts } from "./middleware";

const router = Router()

/**
 * @swagger
 * components:
 *      schemas:
 *          Product:
 *              type: object
 *              properties:
 *                  id:
 *                      type: integer
 *                      description: The Product ID
 *                      example: 1
 *                  name:
 *                      type: string
 *                      description: The Product name
 *                      example: Monitor
 *                  price:
 *                      type: number
 *                      description: The Product price
 *                      example: 350
 *                  availability:
 *                      type: boolean
 *                      description: The Product availability
 *                      example: true
 */

/**
 * @swagger
 * /api/products:
 *      get:
 *          summary: Get a list of products
 *          tags:
 *              - Products
 *          description: Return a list of products
 *          responses:
 *              200:
 *                  description: Successful response
 *                  content:
 *                      application/json:
 *                          schema:
 *                              type: array
 *                              items:
 *                                  $ref: '#/components/schemas/Product'
 */

router.get('/', getProducts)

/**
 * @swagger
 * /api/products/{id}:
 *      get:
 *          summary: Get a product by ID
 *          tags:
 *              - Products
 *          description: Return a product based on its unique ID
 *          parameters:
 *              - in: path
 *                name: id
 *                description: The ID of the products retrieve
 *                required: true
 *                schema:
 *                  type: integer
 * 
 *          responses:
 *              200:
 *                  description: Successful Response
 *                  content:
 *                      application/json:
 *                          schema:
 *                              $ref: '#/components/schemas/Product'
 *              400:
 *                  description: Not found
 *              404:
 *                  description: Bad request - Ivalid ID
 */
router.get('/:id', 
    
    param('id').isInt().withMessage('Id inválido'),
    handleInputProducts, //Funcion que despliega los errores
    getProductById
)

/**
 * @swagger
 * /api/products:
 *      post:
 *          summary: Creates a new Product
 *          tags: 
 *              - Products
 *          description: Returns a new record in the database
 *          requestBody:
 *              required: true
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: object
 *                          properties:
 *                              name:
 *                                  type: string
 *                                  example: "Teclado inalambrico"
 *                              price:
 *                                  type: number
 *                                  example: 199
 *          responses:
 *              201: 
 *                  description: Product created Successfuly
 *              400: 
 *                  description: Bad request - Invalid input data
 * 
 * 
 */

router.post('/', 
    //si no queremos que la validación se haga en el handler o controller, hacemos la validación aqui en el router
    //en lugar de usar check(), usamos body()
    //nota: check solo se usa en funciones async 
    body('name').notEmpty().withMessage('El nombre del producto no puede ir vacio'),
    body('price')
        .isNumeric().withMessage('Valor no válido')
        .notEmpty().withMessage('El precio del producto no puede ir vacio')
        .custom(valor => valor > 0).withMessage('Precio no válido'),
    handleInputProducts,
    createProduct //funcion que está en ./handlers/product

)

/**
 * @swagger
 * /api/products/{id}:
 *      put:
 *          summary: Updates a product with user input
 *          tags:
 *              - Products
 *          description: Returns the updated Product
 *          parameters:
 *              - in: path
 *                name: id
 *                description: The ID of the products retrieve
 *                required: true
 *                schema:
 *                  type: integer
 *          requestBody:
 *              required: true
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: object
 *                          properties:
 *                              name:
 *                                  type: string
 *                                  example: "Teclado inalambrico"
 *                              price:
 *                                  type: number
 *                                  example: 199
 *                              availability:
 *                                  type: boolean
 *                                  example: true
 *          responses:
 *              200:
 *                  description: Successful Response
 *                  content:
 *                      application/json:
 *                          schema: 
 *                              $ref: '#/components/schemas/Product'
 *              400:
 *                  description: Bad request - Invalid id or Invalid input data
 *              404:
 *                  description: Product not found
 */
router.put('/:id', 
    body('name').notEmpty().withMessage('El nombre del producto no puede ir vacio'),
    body('price')
        .isNumeric().withMessage('Valor no válido')
        .notEmpty().withMessage('El precio del producto no puede ir vacio')
        .custom(valor => valor > 0).withMessage('Precio no válido'),
    body('availability')
        .isBoolean().withMessage('Valor de disponibilidad no válido'),
    handleInputProducts,
    updateProduct
)

/**
 * @swagger
 * /api/products/{id}:
 *      patch:
 *          summary: change the status
 *          tags:
 *              - Products
 *          parameters:
 *              - in: path
 *                name: id
 *                description: The ID of the products retrieve
 *                required: true
 *                schema:
 *                  type: integer
 *          responses:
 *              200:
 *                  description: Successful Response
 *                  content:
 *                      application/json:
 *                          schema: 
 *                              $ref: '#/components/schemas/Product'
 *              400:
 *                  description: Bad request - Invalid ID
 *              404:
 *                  description: Product not found
 */

router.patch('/:id', 
    param('id').isInt().withMessage('Id inválido'),
    handleInputProducts, //Funcion que despliega los errores
    updateAvailability
)

/**
 * @swagger
 * /api/products/{id}:
 *      delete:
 *          summary: Delete a product by id
 *          tags:
 *              - Products
 *          description: Returns a confirmation message
 *          parameters:
 *              - in: path
 *                name: id
 *                description: The ID of the products to delete
 *                required: true
 *                schema:
 *                  type: integer
 *          responses:
 *              200:
 *                  description: Successful Response
 *                  content:
 *                      application/json:
 *                          schema: 
 *                              type: string
 *                              value: 'Producto eliminado'
 *              400:
 *                  description: Bad request - Invalid ID
 *              404:
 *                  description: Product not found
 */
router.delete('/:id', 
    param('id').isInt().withMessage('Id inválido'),
    handleInputProducts, //Funcion que despliega los errores
    deleteProduct
)

export default router