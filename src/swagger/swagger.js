import swaggerJSDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Student APIs',
      version: '1.0.0',
      description: 'A simple CRUD API for managing students and authentication with Swagger documentation',
    },
    servers: [
      {
        url: 'http://localhost:6001', // Your server URL
        description: 'Local server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    // // Optional: Apply bearerAuth globally (remove if you prefer per-route security)
    // security: [
    //   {
    //     bearerAuth: [], // Applies to all routes unless overridden
    //   },
    // ],
  },
  apis: ['./src/routes/*.js'], // Ensure this path matches your route files
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;