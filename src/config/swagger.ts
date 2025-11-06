import swaggerJSDoc from "swagger-jsdoc";
import { SwaggerOptions } from "swagger-ui-express";

const options : swaggerJSDoc.Options = {
    swaggerDefinition: {
        openapi: '3.0.2',
        tags: [
            {
                name: 'Products',
                description: 'API Operations related to products'
            }
        ],
        info: {
            title: 'REST API Node.js / Express / TypeScript',
            version: "1.0.0",
            description: "API Docs for Products"
        }
    },
    apis: ['./src/router.ts'] //Aqui especificamos la ruta donde estan las urls
}

const swaggerSpec = swaggerJSDoc(options)

const swaggerOptions : SwaggerOptions = {
    customCss : `
        .topbar-wrapper .link {
            content: url('/bell.svg');
            height: 80px;
            width: auto;
        }
    `,
    customSiteTitle: 'Documentación REST API Express / TypeScript'
}

export default swaggerSpec
export { swaggerOptions }