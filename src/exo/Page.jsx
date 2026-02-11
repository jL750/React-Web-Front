import Header from "./Header";
import Milieu from "./Milieu";
import Footer from "./Footer";

export default function Page() {
  const styles = {
    pageContainer: {
      display: "flex",
      flexDirection: "column",
      minHeight: "100vh", // occupe toute la hauteur de l’écran
      fontFamily: "Arial, Helvetica, sans-serif",
    },
    mainContent: {
      flex: 1, // prend toute la place restante entre header et footer
      padding: "40px 20px",
      backgroundColor: "#f4f4f4",
    },
  };

  return (
    <div style={styles.pageContainer}>
      <Header />
      <main style={styles.mainContent}>
        <Milieu />
      </main>
      <Footer />
    </div>
  );
}
