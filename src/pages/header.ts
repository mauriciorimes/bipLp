export function renderHeader(): string {
    return `
        <header id="header">
            <h1 class="text-center fs-1 text-dark">Bip</h1>
            <h2 class="text-center fs-3 text-info">Software educacional</h2>
            <p class="text-center fs-4 text-secondary">
                Um aplicativo que a criança ensina um amiguinho digital a realizar tarefas,
                enquanto aprende lógica de programação.
            </p>
            <img
                class="d-block mx-auto img-fluid"
                style="max-width: 120px"
                src="/robo-icon.png"
                alt="ícone do robô"
            />
        </header>
    `;
}
