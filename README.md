
🎧 Spotify Clone

Clone di Spotify realizzato con React, React Router e Vite per il progetto della Settimana 11 del corso EPICODE. L'app permette di esplorare brani, artisti e album, salvare i preferiti e ascoltare le anteprime direttamente dal player.

Anteprima dell'app

Aggiungi uno screenshot dell'app in docs/screenshot.png per far comparire l'anteprima qui sopra.

✨ Funzionalità
Home con sezioni di brani per genere (Rock Classics, Pop Culture, #HipHop)
Ricerca di brani, artisti e album dalla sidebar (minimo 3 caratteri)
Pagina artista con i brani più popolari
Pagina album con la tracklist completa
Preferiti salvati in localStorage, quindi restano anche dopo aver chiuso il browser
Player con play/pausa, brano precedente/successivo, casuale, ripeti, barra di avanzamento e volume
Tema chiaro/scuro con scelta salvata
Pagina 404 per gli indirizzi che non esistono
Layout responsive
🛠️ Tecnologie
Tecnologia	Uso
React 19	Interfaccia a componenti
React Router	Navigazione tra le pagine
Vite	Ambiente di sviluppo e build
Context API	Stato condiviso di tema, preferiti e player
API Deezer	Dati e anteprime dei brani (tramite il proxy di Strive School)
CSS	Stile, variabili CSS e Grid

🗺️ Rotte
Percorso	Pagina
/	Home
/favorites	Preferiti
/search/:query	Risultati di ricerca
/artist/:id	Artista
/album/:id	Album
*	Pagina non trovata

🚀 Come avviare il progetto
Servono Node.js e npm.

bash
# 1. Clona il repository
git clone https://github.com/Carmine-Ruggiero/progetto-settimana-11.git

# 2. Entra nella cartella
cd progetto-settimana-11

# 3. Installa le dipendenze
npm install

# 4. Avvia il server di sviluppo
npm run dev

Poi apri http://localhost:5173 nel browser.

Altri comandi
Comando	Cosa fa
npm run build	Crea la versione di produzione nella cartella dist
npm run preview	Mostra in locale la versione di produzione
npm run lint	Controlla il codice con Oxlint
📁 Struttura del progetto
src/
├── components/     Sidebar, TopBar, Player, TrackCard, TrackGrid, Layout, Status, Icons
├── context/        ThemeContext, FavoritesContext, PlayerContext
├── hooks/          useAsync (gestione di caricamento ed errori)
├── pages/          Home, Search, Favorites, Artist, Album, NotFound
├── api.js          Chiamate alle API Deezer
├── App.jsx         Definizione delle rotte
├── main.jsx        Punto di ingresso: router e provider
└── index.css       Stili e temi

🧠 Come funziona
Routing: App.jsx usa una layout route con <Outlet />. Sidebar, barra in alto e player restano sempre visibili e cambia solo la parte centrale, così la musica non si interrompe cambiando pagina.
Stato condiviso: tre Context separati gestiscono tema, preferiti e player. Ogni componente li legge con un hook (useTheme, useFavorites, usePlayer).
Dati: l'hook useAsync esegue le chiamate in api.js e restituisce data, loading ed error, che il componente Status mostra in modo uniforme.
Persistenza: tema e preferiti sono scritti in localStorage a ogni modifica e riletti all'avvio.

⚠️ Note
Le anteprime audio durano 30 secondi, come fornite da Deezer. Alcuni brani non ne hanno una e la loro copertina risulta disattivata.

L'app usa il proxy striveschool-api.herokuapp.com: se non risponde, le pagine mostrano un messaggio di errore al posto dei brani.
Progetto a scopo didattico, non affiliato a Spotify né a Deezer.

👤 Autore
Carmine-Ruggiero

Progetto realizzato durante il corso AI Full Stack Developer di EPICODE Institute of Technology