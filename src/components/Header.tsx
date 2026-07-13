type HeaderProps = {
  userName: string;
};

export function Header({ userName }: HeaderProps) {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">Admin dashboard</p>
        <h1>ShortLink Manager</h1>
      </div>
      <div className="profile-box" aria-label="Signed in user">
        <span>{userName.charAt(0)}</span>
        <div>
          <strong>{userName}</strong>
          <small>Admin</small>
        </div>
      </div>
    </header>
  );
}
