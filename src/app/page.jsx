import Card from '@/components/Card';
import styles from './page.module.css';

export default function Home() {
    return (
        <>
            <main className={styles.container}>
                <section className={styles.hero}>
                    <div className={styles.texto}>
                        <span className={styles.tag}>Módulo Front-End 2</span>
                        <h1>Aprenda Next.js</h1>
                        <p>
                            Bem-vindo ao novo módulo de Next.js! Nessa etapa você irá conhecer um
                            dos frameworks mais utilizados no desenvolvimento web moderno. Explore
                            mais o conteúdo no Codeverse!
                        </p>
                        <a
                            href="https://frontend.codeverse.dev.br/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.botao}>
                            📖 Acesse o CodeVerse
                        </a>
                    </div>
                </section>

                <section className={styles.introducao}>
                    <h2>O que você encontrará?</h2>
                    <p>
                        O conteúdo foi organizado para tornar o aprendizado mais simples, permitindo
                        avançar passo a passo enquanto se desenvolve novas habilidades.
                    </p>
                </section>

                <section className={styles.cards}>
                    <Card
                        icone="📚"
                        titulo="Conteúdo"
                        descricao="Acesse materiais preparados para apresentar os principais recursos do Next.js."
                    />
                    <Card
                        icone="📝"
                        titulo="Exercícios"
                        descricao="Pratique por meio de atividades que reforçam o aprendizado."
                    />
                    <Card
                        icone="🧩"
                        titulo="Componentes"
                        descricao="Conheça recursos que tornam o desenvolvimento mais organizado."
                    />
                    <Card
                        icone="⚡"
                        titulo="Boas práticas"
                        descricao="Aprenda técnicas para criar aplicações mais eficientes."
                    />
                    <Card
                        icone="🎯"
                        titulo="Desafios"
                        descricao="Teste seus conhecimentos resolvendo desafios durante o módulo."
                    />
                </section>
            </main>
        </>
    );
}
