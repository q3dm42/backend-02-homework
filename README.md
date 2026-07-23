# Библиотека REST API

REST API на Express.js и MongoDB для управления пользователями, книгами и выдачей книг.

## Запуск

1. Установить зависимости: `npm install`.
2. Скопировать `.env.example` в `.env` и при необходимости изменить `MONGODB_URI`.
3. Запустить MongoDB.
4. Запустить сервер:
   - `npm run dev` — через nodemon;
   - `npm start` — через node.

По умолчанию API доступно по адресу `http://127.0.0.1:3005`.

## Маршруты

### Пользователи

- `GET /users`
- `POST /users`
- `GET /users/:user_id`
- `PATCH /users/:user_id`
- `DELETE /users/:user_id`

Тело для создания пользователя:

```json
{
  "name": "Анна",
  "surname": "Смирнова",
  "username": "annasmirnova"
}
```

### Книги

- `GET /books`
- `POST /books`
- `GET /books/:book_id`
- `PATCH /books/:book_id`
- `DELETE /books/:book_id`

Тело для создания книги:

```json
{
  "title": "Дюна",
  "author": "Фрэнк Герберт",
  "year": 1965
}
```

### Выдача книг

- `GET /users/:user_id/books`
- `POST /users/:user_id/books` с телом `{ "book_id": "..." }`
- `DELETE /users/:user_id/books/:book_id`

Все ответы, включая ошибки `400`, `403`, `404`, `409` и `500`, возвращаются в JSON.
