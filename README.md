# Architecture Layer User API

This project stores Postman test data in XAMPP MySQL.

## XAMPP Database

Default connection:

```txt
host: localhost
port: 3306
user: root
password:
database: architecture_layer
```

If your XAMPP MySQL user has a password, set it before running commands:

```powershell
$env:DB_PASSWORD="your_mysql_password"
```

You can also change these values:

```powershell
$env:DB_HOST="localhost"
$env:DB_USER="root"
$env:DB_PASSWORD="your_mysql_password"
$env:DB_NAME="architecture_layer"
$env:DB_PORT="3306"
```

Create the database and `users` table:

```powershell
npm run db:init
```

You can also import [src/database/schema.sql](src/database/schema.sql) in phpMyAdmin.

## Start API

```powershell
npm start
```

The API runs at:

```txt
http://localhost:3000
```

## Postman Tests

Create user:

```txt
POST http://localhost:3000/api/users
Content-Type: application/json
```

```json
{
  "name": "Dara",
  "email": "dara@example.com",
  "age": 22
}
```

Get all users:

```txt
GET http://localhost:3000/api/users
```

Get one user:

```txt
GET http://localhost:3000/api/users/1
```

Update user:

```txt
PUT http://localhost:3000/api/users/1
Content-Type: application/json
```

```json
{
  "name": "Dara Updated",
  "age": 23
}
```

Delete user:

```txt
DELETE http://localhost:3000/api/users/1
```
