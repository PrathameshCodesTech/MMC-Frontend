const NotFound = () => {
  return (
    <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <a href="/" style={{ color: '#3B82F6', textDecoration: 'underline' }}>
        Go back home
      </a>
    </div>
  );
};

export default NotFound;