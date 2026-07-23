const { before, after, test } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const app = require('../src/app');

let mongoServer;
let httpServer;
let apiUrl;

async function request(path, options = {}) {
    const headers = { ...options.headers };

    if (options.body) {
        headers['Content-Type'] = 'application/json';
    }

    const response = await fetch(`${apiUrl}${path}`, {
        ...options,
        headers,
        body: options.body ? JSON.stringify(options.body) : undefined,
    });

    const text = await response.text();
    return {
        status: response.status,
        headers: response.headers,
        body: text ? JSON.parse(text) : null,
    };
}

before(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());

    await new Promise((resolve) => {
        httpServer = app.listen(0, '127.0.0.1', resolve);
    });

    const address = httpServer.address();
    apiUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
    await new Promise((resolve) => httpServer.close(resolve));
});

test('CRUD пользователей, книг и выдачи работает', async () => {
    const invalidUser = await request('/users', {
        method: 'POST',
        body: { name: 'А', surname: 'Б', username: 'user' },
    });
    assert.equal(invalidUser.status, 400);
    assert.equal(typeof invalidUser.body.error, 'string');

    const createdUser = await request('/users', {
        method: 'POST',
        body: {
            name: 'Анна',
            surname: 'Смирнова',
            username: 'annasmirnova',
        },
    });
    assert.equal(createdUser.status, 201);
    assert.ok(createdUser.body.id);

    const users = await request('/users');
    assert.equal(users.status, 200);
    assert.equal(users.body.length, 1);

    const updatedUser = await request(`/users/${createdUser.body.id}`, {
        method: 'PATCH',
        body: { surname: 'Петрова' },
    });
    assert.equal(updatedUser.status, 200);
    assert.equal(updatedUser.body.surname, 'Петрова');

    const createdBook = await request('/books', {
        method: 'POST',
        body: {
            title: 'Дюна',
            author: 'Фрэнк Герберт',
            year: 1965,
        },
    });
    assert.equal(createdBook.status, 201);
    assert.ok(createdBook.body.id);

    const book = await request(`/books/${createdBook.body.id}`);
    assert.equal(book.status, 200);
    assert.equal(book.body.title, 'Дюна');

    const updatedBook = await request(`/books/${createdBook.body.id}`, {
        method: 'PATCH',
        body: { year: 1966 },
    });
    assert.equal(updatedBook.status, 200);
    assert.equal(updatedBook.body.year, 1966);

    const borrowed = await request(`/users/${createdUser.body.id}/books`, {
        method: 'POST',
        body: { book_id: createdBook.body.id },
    });
    assert.equal(borrowed.status, 201);
    assert.equal(borrowed.body.borrowedBooks.length, 1);

    const borrowedBooks = await request(`/users/${createdUser.body.id}/books`);
    assert.equal(borrowedBooks.status, 200);
    assert.equal(borrowedBooks.body[0].id, createdBook.body.id);

    const returned = await request(
        `/users/${createdUser.body.id}/books/${createdBook.body.id}`,
        { method: 'DELETE' },
    );
    assert.equal(returned.status, 200);
    assert.equal(returned.body.borrowedBooks.length, 0);

    const deletedBook = await request(`/books/${createdBook.body.id}`, { method: 'DELETE' });
    assert.equal(deletedBook.status, 200);

    const deletedUser = await request(`/users/${createdUser.body.id}`, { method: 'DELETE' });
    assert.equal(deletedUser.status, 200);
});

test('404 и CORS возвращаются корректно', async () => {
    const missingRoute = await request('/missing');
    assert.equal(missingRoute.status, 404);
    assert.equal(missingRoute.body.error, 'Route not found');

    const missingEntity = await request('/users/not-an-id');
    assert.equal(missingEntity.status, 404);
    assert.equal(missingEntity.body.error, 'User not found');

    const corsResponse = await request('/users', {
        headers: { Origin: 'http://localhost:5173' },
    });
    assert.equal(corsResponse.status, 200);
    assert.equal(corsResponse.headers.get('access-control-allow-origin'), 'http://localhost:5173');
});
