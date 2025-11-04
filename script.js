// Handle login
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', e => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        localStorage.setItem('loggedInUser', email);
        document.getElementById('login-msg').textContent = 'Login successful! Redirecting...';
        setTimeout(() => window.location.href = 'packages.html', 1000);
    });
}

// Handle booking logic
function bookPackage(pkg) {
    const user = localStorage.getItem('loggedInUser');
    if (!user) {
        alert('Please login before booking a package.');
        window.location.href = 'login.html';
        return;
    }
    localStorage.setItem('selectedPackage', pkg);
    window.location.href = 'payment.html';
}

// Payment page
const paymentForm = document.getElementById('paymentForm');
if (paymentForm) {
    const pkg = localStorage.getItem('selectedPackage');
    document.getElementById('package-name').textContent = `Booking for: ${pkg}`;
    paymentForm.addEventListener('submit', e => {
        e.preventDefault();
        const user = localStorage.getItem('loggedInUser');
        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        bookings.push({ user, pkg });
        localStorage.setItem('bookings', JSON.stringify(bookings));
        document.getElementById('payment-msg').textContent = '✅ Booking Successful! Thank you.';
        setTimeout(() => window.location.href = 'profile.html', 1500);
    });
}

// Profile page
if (window.location.pathname.includes('profile.html')) {
    const user = localStorage.getItem('loggedInUser');
    const details = document.getElementById('profile-details');
    if (!user) {
        details.innerHTML = '<p>Please <a href="login.html">login</a> first.</p>';
    } else {
        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]')
            .filter(b => b.user === user);
        details.innerHTML = `
      <p><strong>Email:</strong> ${user}</p>
      <h3>Your Bookings:</h3>
      <ul>${bookings.map(b => `<li>${b.pkg}</li>`).join('') || '<li>No bookings yet.</li>'}</ul>
    `;
    }
}

// Feedback form
const feedbackForm = document.getElementById('feedbackForm');
if (feedbackForm) {
    feedbackForm.addEventListener('submit', e => {
        e.preventDefault();
        document.getElementById('feedback-msg').textContent = '✅ Feedback submitted. Thank you!';
        feedbackForm.reset();
    });
}

// Logout
function logout() {
    localStorage.removeItem('loggedInUser');
    alert('Logged out successfully.');
    window.location.href = 'index.html';
}
