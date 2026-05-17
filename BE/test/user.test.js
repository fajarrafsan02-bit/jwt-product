import supertest from "supertest";
import { app } from "../src/application/web";
import { logger } from "../src/application/logging";

describe('POST /api/users/register', () => {
    it('should can register user', async () => {
        const result = await supertest(app)
            .post('/api/users/register')
            .send({
                email: "fajar@gmail.com",
                username: "fajar",
                password: "fajar123"
            });


        logger.info(result);
        expect(result.status).toBe(200);
        expect(result.body.success).toBe(true);
        expect(result.body.data.email).toBe("fajar@gmail.com");
        expect(result.body.data.username).toBe("fajar");
        expect(result.body.data.password).toBeUndefined();
    });

    it('should reject if register user already exist', async () => {
        const result = await supertest(app)
            .post('/api/users/register')
            .send({
                email: "fajar@gmail.com",
                username: "fajar",
                password: "fajar123"
            });


        logger.info(result);
        expect(result.status).toBe(400);
        expect(result.body.success).toBe(false);
    });

    it('should reject if register user already exist', async () => {
        const result = await supertest(app)
            .post('/api/users/register')
            .send({
                email: "",
                username: "",
                password: ""
            });


        logger.info(result);
        expect(result.status).toBe(400);
        expect(result.body.success).toBe(false);
    });
});

describe('POST /api/users/login', () => {
    it('should can login user', async () => {
        const result = await supertest(app)
            .post('/api/users/login')
            .send({
                email: "fajar@gmail.com",
                password: "fajar123"
            })
        logger.info(result.body);
        expect(result.status).toBe(200);
    });

    it('should reject if user is not found', async () => {
        const result = await supertest(app)
            .post('/api/users/login')
            .send({
                email: "salah@gmail.com",
                password: "fajar123"
            })
        logger.info(result.body);
        expect(result.status).toBe(404);
        expect(result.body.errors).toBeDefined();
    });

    it('should reject if user or password wrong', async () => {
        const result = await supertest(app)
            .post('/api/users/login')
            .send({
                email: "fajar@gmail.com",
                password: "fajar1234"
            })
        logger.info(result.body);
        expect(result.status).toBe(401);
        expect(result.body.errors).toBeDefined();
    });
});

describe('GET /api/users/current', () => {

    async function getToken() {
        const result = await supertest(app)
            .post('/api/users/login')
            .send({
                email: "fajar@gmail.com",
                password: "fajar123"
            });
        return result.body.accessToken;
    }

    it('should can get user current', async () => {
        const token = await getToken();
        const result = await supertest(app)
            .get('/api/users/current')
            .set('Authorization', `Bearer ${token}`);

        logger.info(result.body.data);
        expect(result.status).toBe(200);
        expect(result.body.success).toBe(true);
        expect(result.body.data.email).toBe("fajar@gmail.com");
    });

    it("should reject invalid token", async () => {

        const result = await supertest(app)
            .get("/api/users/current")
            .set("Authorization", "Bearer SALAH");

        logger.info(result.body);
        expect(result.status).toBe(401);
        expect(result.body.success).toBe(false);

    });
});