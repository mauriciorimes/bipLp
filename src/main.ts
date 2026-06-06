import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import { renderNavbar } from './pages/navbar'
import { renderHeader } from './pages/header'
import { renderDescription } from './pages/description'
import { renderCurrentDate } from './pages/currentDate'
import { renderFooter } from './pages/footer'

const app = document.getElementById('app')!

app.innerHTML = `
    <div class="d-flex flex-column min-vh-100">
        ${renderNavbar()}
        <main class="flex-grow-1">
            ${renderHeader()}
            ${renderDescription()}
            ${renderCurrentDate({ className: 'd-block text-center fs-3 text-primary' })}
        </main>
        ${renderFooter()}
    </div>
`
