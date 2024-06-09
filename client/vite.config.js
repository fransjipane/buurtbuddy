import { defineConfig } from 'vite';
import { dirname, resolve } from 'path';

export default defineConfig({
  // omdat index.html, entry point van de app, nu in 'src' zit
  root: 'src',
  // omdat de root nu in src zit is het pad naar de publicDir nu ../public
  publicDir: '../public',
  envDir: '../',
  
  // voor in geval je de dist niet in de root van je webserver plaatst
  base: './',

  build: {
    // overschrijven, omdat de root nu "src" is,
    // anders komt de dist map ook in src en dat is... raar
    outDir: '../dist',
    emptyOutDir: true,

    rollupOptions: {
      input: {
        // een entrypoint voor elke HTML pagina
        // uiteraard is dat altijd index.html
        // om goed te kunnen werken heb ik alle content in de 'src' folder gestopt
        // dat is netter
        main: resolve(__dirname, 'src/index.html'),
        aanmelden: resolve(__dirname, 'src/account/aanmelden/index.html'),
        login: resolve(__dirname, 'src/account/login/index.html'),
        babbelmuur: resolve(__dirname, 'src/babbelmuur/index.html'),
        mijn_afspraken: resolve(__dirname, 'src/mijn-afspraken/index.html'),
        kaartweergave: resolve(__dirname, 'src/buddys/kaartweergave/index.html'),
        lijstweergave: resolve(__dirname, 'src/buddys/lijstweergave/index.html'),
        buddy: resolve(__dirname, 'src/buddys/buddy/index.html'),
        admin: resolve(__dirname, 'src/admin/index.html'),
        addbuddy: resolve(__dirname, "src/admin/addbuddy/index.html")
      },
    },
  },
});
