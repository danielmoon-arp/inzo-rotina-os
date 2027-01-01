# INZO Rotina OS

Aplicação web progressiva para organizar a rotina pessoal. O site é composto por ficheiros estáticos; os dados pessoais da rotina ficam guardados no navegador deste dispositivo e não são sincronizados com um servidor.

## Abrir num tablet

1. Abre o endereço do GitHub Pages no navegador do tablet.
2. Mantém a ligação à internet na primeira visita para carregar e guardar em cache a aplicação e os textos bíblicos.
3. No menu do navegador, escolhe **Adicionar ao ecrã inicial** ou **Instalar aplicação**.
4. Abre o INZO pelo novo ícone. Os ficheiros já guardados em cache poderão funcionar offline.

O suporte a notificações e voz varia conforme o dispositivo. Concede permissões apenas se quiseres usar essas funcionalidades.

## Ficheiros

- `index.html`, `app.css`, `app.js` — interface e funcionamento
- `bible.json` — texto bíblico incluído na aplicação
- `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png` — instalação PWA e cache offline

A aplicação não tem conta nem cópia na nuvem. Limpar os dados do site no navegador pode apagar a rotina guardada; exporta uma cópia na aplicação antes de trocar ou reiniciar o dispositivo.
