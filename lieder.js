/* =========================================================
   HIER TRAGST DU DAS KONZERT UND DIE LIEDER EIN
   ---------------------------------------------------------
   - Die MP3-Dateien kommen in den Ordner "audio".
   - "datei" muss GENAU so heißen wie die Datei im Ordner
     (auch Leerzeichen, Bindestriche, Groß-/Kleinschreibung).
   - "titel" ist das, was auf der Seite angezeigt wird.
   - "info" ist optional (hier: der Komponist).
   - Die Reihenfolge hier = Reihenfolge auf der Seite.
   - Nach jedem Eintrag ein Komma, nur nach dem letzten nicht.
   ========================================================= */

window.KONZERT = {
  titel: "Jubiläumskonzert 2027",
  untertitel: "100 Jahre Musikkapelle Meckenhausen · Referenzaufnahmen von anderen Orchestern",

  // Hinweis-Kasten oben auf der Seite (zum Ausblenden: hinweis: null)
  hinweis: {
    titel: "Nur zum Üben",
    text: "Diese Aufnahmen stammen nicht von der Musikkapelle Meckenhausen, sondern von anderen Orchestern. Sie dienen ausschließlich unseren Mitgliedern als Hilfe zum Üben. Bitte nicht weitergeben, veröffentlichen oder anderweitig verwenden."
  },

  lieder: [
    { titel: "A Concert Celebration",  info: "Andrew Lloyd Webber", datei: "audio/A Concert Celebration - Andrew Lloyd Webber.mp3" },
    { titel: "Highlights from Carmen", info: "Georges Bizet",       datei: "audio/Highlights from Carmen - Georges Bizet.mp3" },
    { titel: "Music",                  info: "John Miles",          datei: "audio/Music - John Miles.mp3" },
    { titel: "Viva Verdi",             info: "Giuseppe Verdi",      datei: "audio/Viva Verdi - Giuseppe Verdi.mp3" }
  ]
};
