function Header() {
  const styles = {
    header: {
      backgroundColor: "#2c3e50",
      color: "white",
      textAlign: "center",
      padding: "20px 0",
    },
    h1: {
      margin: 0,
      fontSize: "2rem",
    },
  };

  return (
    <header style={styles.header}>
      <h1 style={styles.h1}>Bienvenue sur ma page</h1>
    </header>
  );
}

export default Header;