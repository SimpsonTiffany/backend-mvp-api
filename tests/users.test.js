const request = require('supertest');
const express = require('express');
const app = require('../server'); // we'll export app next

describe('Users API', () => {
    it('GET /users should return 200', async () => {
        const res = await request(app).get('/users');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });
});
