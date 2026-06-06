export function renderDescription(): string {
    return `
        <section class="container py-5" id="description">
            <h2 class="text-center text-dark mb-4">Funcionalidades do Bip</h2>
            <div class="row g-4">
                <div class="col-12 col-md-4">
                    <div class="card h-100 shadow-sm border-info">
                        <div class="card-body text-center">
                            <h3 class="card-title fs-4 text-primary">Funcionalidades principais</h3>
                            <p class="card-text text-secondary mt-3">
                                A criança aprende os fundamentos da programação de forma interativa,
                                guiando o robô através de desafios divertidos.
                            </p>
                        </div>
                    </div>
                </div>
                <div class="col-12 col-md-4">
                    <div class="card h-100 shadow-sm border-info">
                        <div class="card-body text-center">
                            <h3 class="card-title fs-4 text-primary">Tecnologias utilizadas</h3>
                            <p class="card-text text-secondary mt-3">
                                React Native com Typescript e Firebase como banco de dados.
                            </p>
                        </div>
                    </div>
                </div>
                <div class="col-12 col-md-4">
                    <div class="card h-100 shadow-sm border-info">
                        <div class="card-body text-center">
                            <h3 class="card-title fs-4 text-primary">Impacto</h3>
                            <p class="card-text text-secondary mt-3">
                                Será disponibilizado em escolas para aprendizado real de crianças.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
}
