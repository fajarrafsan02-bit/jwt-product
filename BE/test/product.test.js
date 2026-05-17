import supertest from "supertest";
import { app } from "../src/application/web";
import { prismaClient } from "../src/application/database";
import { logger } from "../src/application/logging";

describe('POST /api/products', () => {

    async function getToken() {
        const result = await supertest(app)
            .post('/api/users/login')
            .send({
                email: "fajar@gmail.com",
                password: "fajar123"
            });
        return result.body.accessToken;
    }

    it('should can create user product', async () => {
        const token = await getToken();
        const result = await supertest(app)
            .post('/api/products')
            .set('Authorization', `Bearer ${token}`)
            .send({
                name: "Adidas samba sumatra",
                price: 2800000,
                stock: 10
            });

        expect(result.status).toBe(200);
        expect(result.body.success).toBe(true);
        expect(result.body.data.name).toBe("Adidas samba sumatra");
        expect(result.body.data.price).toBe("2.800.000");
        expect(result.body.data.stock).toBe(10);
    });

    it('should reject products is not valid', async () => {
        const token = await getToken();
        const result = await supertest(app)
            .post('/api/products')
            .set('Authorization', `Bearer ${token}`)
            .send({
                name: "",
                price: null,
                stock: null
            });

        expect(result.status).toBe(400);
    });
});

describe('GET /api/products/:productId', () => {
    async function getToken() {
        const result = await supertest(app)
            .post('/api/users/login')
            .send({
                email: "fajar@gmail.com",
                password: "fajar123"
            });
        return result.body.accessToken;
    }

    it('should can get product by id', async () => {
        const token = await getToken();
        const result = await supertest(app)
            .get(`/api/products/${2}`)
            .set('Authorization', `Bearer ${token}`);

        expect(result.status).toBe(200);
        expect(result.body.success).toBe(true);
        expect(result.body.data.name).toBe("Adidas samba sumatra");
    });

    it('should reject if id is not found', async () => {
        const token = await getToken();
        const result = await supertest(app)
            .get(`/api/products/${90}`)
            .set('Authorization', `Bearer ${token}`);

        expect(result.status).toBe(404);
    });

    it('should reject if id is not valid', async () => {
        const token = await getToken();
        const result = await supertest(app)
            .get(`/api/products/${-1}`)
            .set('Authorization', `Bearer ${token}`);

        expect(result.status).toBe(400);
    });
});

describe('PATCH /api/products/:productId', () => {
    async function getToken() {
        const result = await supertest(app)
            .post('/api/users/login')
            .send({
                email: "fajar@gmail.com",
                password: "fajar123"
            });
        return result.body.accessToken;
    }

    it('should can update product only stock', async () => {
        const token = await getToken();
        const result = await supertest(app)
            .patch(`/api/products/${2}`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                stock: 20
            });

        expect(result.status).toBe(200);
    });

    it('should can update product', async () => {
        const token = await getToken();
        const result = await supertest(app)
            .patch(`/api/products/${2}`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                name: "New balance",
                price: 2000000,
                stock: 20
            });

        expect(result.status).toBe(200);
    });

    it('should reject if stock is not valid', async () => {
        const token = await getToken();
        const result = await supertest(app)
            .patch(`/api/products/${2}`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                stock: null
            });

        expect(result.status).toBe(400);
    });
});

describe('DELETE /api/products/:productId', () => {
    async function getToken() {
        const result = await supertest(app)
            .post('/api/users/login')
            .send({
                email: "fajar@gmail.com",
                password: "fajar123"
            });
        return result.body.accessToken;
    }

    it('should can delete product', async () => {
        const token = await getToken();
        const result = await supertest(app)
            .delete(`/api/products/${3}`)
            .set('Authorization', `Bearer ${token}`)

        expect(result.status).toBe(200);
        expect(result.body.success).toBe(true);
        expect(result.body.data).toBe("OK");
    });

});

describe('GET /api/products/:productId', () => {
    async function createMany() {
        for (let index = 0; index < 20; index++) {
            await prismaClient.product.create({
                data: {
                    name: `Samba ${index + 1}`,
                    price: 1000000,
                    stock: 10,
                    user_id: 1
                }
            })
        }
    }
    async function getToken() {
        const result = await supertest(app)
            .post('/api/users/login')
            .send({
                email: "fajar@gmail.com",
                password: "fajar123"
            });
        return result.body.accessToken;
    }

    it('should can `search products without parameters', async () => {
        const token = await getToken();
        await createMany();
        const result = await supertest(app)
            .get(`/api/products`)
            .set('Authorization', `Bearer ${token}`)

        logger.info(result.body);
        expect(result.status).toBe(200);
        expect(result.body.success).toBe(true);
    });

    it('should can search products parameters', async () => {
        const token = await getToken();
        const result = await supertest(app)
            .get(`/api/products`)
            .set('Authorization', `Bearer ${token}`)
            .query({
                price: 1000000
            })

        logger.info(result.body);
        expect(result.status).toBe(200);
        expect(result.body.success).toBe(true);
    });

    it('should can search products two parameters', async () => {
        const token = await getToken();

        const result = await supertest(app)
            .get(`/api/products`)
            .set('Authorization', `Bearer ${token}`)
            .query({
                price: 1000000,
                page: 2
            })

        logger.info(result.body);
        expect(result.status).toBe(200);
        expect(result.body.success).toBe(true);
    });

});