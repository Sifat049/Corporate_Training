# Corporate Training & Skill Evaluation System – Frontend (50% version, v2)

Shudhu frontend: HTML + CSS + vanilla JavaScript. Backend / database lagbe na.

## Kivabe chalabe
`index.html` e double-click koro (ba VS Code Live Server). Server lagbe na.

## Demo login
| Role | Username | Password |
|---|---|---|
| Admin | admin | Admin@123 |
| HR Manager | hr_manager | Hr@12345 |
| Trainer | trainer1 | Trainer@123 |
| Employee | employee1 | Employee@123 |

## v2 e ki alada
Sidebar ar topbar (shob page e same) ekbar `static/js/layout.js` e likha.
Protita page e shudhu duita line ache:

    Layout.sidebar('admin', 'admin-panel-categories.html');   // role + je menu highlight hobe
    Layout.topbar('admin', 'Training Categories');            // role + page heading

Tai page file e shudhu oi page-er nijer content ache.

## Folder
- `index.html`, `register.html` – Login, Register
- `admin/`, `hr/`, `trainer/`, `employee/` – role onujayi page
- `errors/` – 403, 404
- `static/css/style.css` – shob design
- `static/js/layout.js` (sidebar+topbar), `app.js`, `charts.js`, `demo.js` (demo login/logout)

Form submit korle data save hoy na (backend nai), "Frontend demo" message dekhay.
