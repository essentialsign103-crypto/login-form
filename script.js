/* filepath: c:\Users\hp\FODER-WEB\script.js */
// minimal validation + UX: show/hide password, inline errors, fake submit
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const email = document.getElementById('email');
  const pwd = document.getElementById('password');
  const emailError = document.getElementById('emailError');
  const pwdError = document.getElementById('pwdError');
  const toggle = document.getElementById('togglePwd');
  const toast = document.getElementById('toast');

  toggle.addEventListener('click', () => {
    const t = pwd.type === 'password' ? 'text' : 'password';
    pwd.type = t;
    toggle.textContent = t === 'text' ? '🙈' : '👁';
  });

  function showToast(msg, timeout = 2200) {
    toast.textContent = msg;
    toast.style.display = 'block';
    clearTimeout(toast._t);
    toast._t = setTimeout(() => (toast.style.display = 'none'), timeout);
  }

  function validate() {
    let ok = true;
    emailError.textContent = '';
    pwdError.textContent = '';

    if (!email.value.trim()) {
      emailError.textContent = 'Enter email';
      ok = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      emailError.textContent = 'Enter a valid email';
      ok = false;
    }

    if (!pwd.value || pwd.value.length < 6) {
      pwdError.textContent = 'Password must be 6+ chars';
      ok = false;
    }

    return ok;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;
    // fake submit
    const btn = form.querySelector('.btn');
    btn.disabled = true;
    btn.textContent = 'Signing in...';
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = 'Sign In';
      showToast('Signed in successfully');
      // replace form with a small success state (optional)
      form.innerHTML = '<p style="color:var(--muted)">Welcome back — you are signed in.</p>';
    }, 900);
  });
});