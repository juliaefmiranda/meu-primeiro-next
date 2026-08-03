import styles from "./Card.module.css";

export default function Card({icone, titulo, descricao}) {
    return (
        <div className={styles.card}>
            <span className={styles.icone}>{icone}</span>
            <h2>{titulo}</h2>
            <p>{descricao}</p>
        </div>
    );
}
