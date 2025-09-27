import "../styles/globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/Show.css";   // ✅ add this line

export default function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
