import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <div className={styles.cabecalho}>
          <span className={styles.icone}>🔎</span>
          <h1 className={styles.titulo}>404</h1>
        </div>

        <h2 className={styles.subtitulo}>Página não encontrada</h2>
        <p className={styles.mensagem}>
          Ops! A página que você está procurando não existe.
        </p>
      

      <div className={styles.botao}>
        <Link href="/" className={styles.botao1}>
          Voltar para Home
        </Link>
        <Link href="/contato" className={styles.botao2}>
          Entre em contato conosco!
        </Link>
      </div>
      </div>
    </main>
  );
}
