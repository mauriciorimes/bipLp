interface CurrentDateOptions {
    className?: string;
}

function getFormattedDate(): string {
    const currentDate = new Date();

    const day = currentDate.getDate();
    const year = currentDate.getFullYear();

    const months: string[] = [
        'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    const month = months[currentDate.getMonth()];

    return `Hoje é ${day} de ${month} de ${year}`;
}

export function renderCurrentDate({ className = '' }: CurrentDateOptions = {}): string {
    return `<span id="current-date" class="${className}">${getFormattedDate()}</span>`;
}
