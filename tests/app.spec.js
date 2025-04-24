// tests/app.test.js

const request = require('supertest');
const app = require('../app');  // Import the app.js module that contains the Express app

let appBoundaryTest = `AppController boundary test`;

describe('App Controller', () => {
    describe('boundary', () => {

        // Test for the root route ("/")
        it(`${appBoundaryTest} should return a 200 status for the homepage and render the correct view`, async () => {
            const response = await request(app).get('/');
            expect(response.status).toBe(200);
            expect(response.text).toContain('<h1>Welcome to the Home Page!');  // Check if the page contains this header
        });

        // Test for the /about route
        it(`${appBoundaryTest} should return a 200 status for the about page`, async () => {
            const response = await request(app).get('/about');
            expect(response.status).toBe(200);
        });

        // Test for the /about route
        it(`${appBoundaryTest} should render the correct view`, async () => {
            const response = await request(app).get('/about');
            expect(response.text).toMatch(/About Us/i);  // Check if the page contains this header
        });

        // Test for the correct contact page route and correct status code
        it(`${appBoundaryTest} should return a 200 status for the contact page`, async () => {
            const response = await request(app).get('/contact');
            expect(response.status).toBe(200);
        });

        // Test for the /contact route
        it(`${appBoundaryTest} should render the correct view`, async () => {
            const response = await request(app).get('/contact');
            expect(response.text).toMatch(/Contact Us/i);  // Regular expression to match 'Contact Us' (case-insensitive)
        });

        // Test for an invalid route (404)
        it(`${appBoundaryTest} should return a 404 for invalid routes`, async () => {
            const response = await request(app).get('/invalid-route');
            expect(response.status).toBe(404);
        });
    });
});

