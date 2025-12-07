function eye() {
    let icon = document.getElementById('eye');
    let pass = document.getElementById('password');

    if (pass.type === 'password') {
        pass.type = 'text';
        icon.className = 'fa-solid fa-eye';
    } else {
        pass.type = 'password';
        icon.className = 'fa-solid fa-eye-slash';
    }
}