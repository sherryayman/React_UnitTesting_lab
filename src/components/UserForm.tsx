import { useState } from 'react';

export default function UserForm() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isPasswordValid = password.length >= 6;
  const isEmailValid = /\S+@\S+\.\S+/.test(email);
  const isUsernameValid = username.length > 0;

  const isFormValid = isPasswordValid && isEmailValid && isUsernameValid;

  return (
    <div>
      <label>
        Username
        <input
          type="text"
          aria-label="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </label>

      <label>
        Email
        <input
          type="email"
          aria-label="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>

      <label>
        Password
        <input
          type="password"
          aria-label="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>

      {password.length > 0 && !isPasswordValid && (
        <p role="alert">Password must be at least 6 characters</p>
      )}

      <button type="submit" disabled={!isFormValid}>
        Submit
      </button>
    </div>
  );
}