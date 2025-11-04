<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Travelify — Home</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
<main class="center">
    <h1 class="brand">Travelify</h1>
    <p class="subtitle">Explore, Book, Experience.</p>

    <div class="grid icons">
        <a class="card" href="login.jsp">
            <img src="https://cdn-icons-png.flaticon.com/512/847/847969.png" alt="Login">
            <span>Login</span>
        </a>

        <a class="card" href="profile.jsp">
            <img src="https://cdn-icons-png.flaticon.com/512/1077/1077063.png" alt="Profile">
            <span>Profile</span>
        </a>

        <a class="card" href="packages.jsp">
            <img src="https://cdn-icons-png.flaticon.com/512/69/69906.png" alt="Packages">
            <span>Packages</span>
        </a>

        <a class="card" href="feedback.jsp">
            <img src="https://cdn-icons-png.flaticon.com/512/2950/2950242.png" alt="Feedback">
            <span>Feedback</span>
        </a>
    </div>

    <footer class="muted">
        Click a package → if not logged in, you’ll be redirected to login first.
    </footer>
</main>
</body>
</html>
