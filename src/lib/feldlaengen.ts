// Höchstlängen von Eingabefeldern, gespiegelt aus dem Backend (skiserviceapi/app/schemas).
// Bei Änderungen dort hier mitziehen.
export const FELDLAENGEN = {
    // kasse.py: EmailAdresse (QuittungMailAnfrage)
    quittungEmail: 100,
    // benutzer.py: AnmeldenAnfrage.benutzername
    benutzername: 50,
    // benutzer.py: AnmeldenAnfrage.passwort, EigenesPasswort.alt/.neu, GeraetAnmelden.passwort
    passwort: 256,
    // benutzer.py: GeraetAnmelden.name
    geraetName: 100,
} as const;
