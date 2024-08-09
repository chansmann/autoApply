

const getPrompt = (name) => {
  let aPrompts = [
    {
      name: "rate",
      prompt: `Beurteile jede Stelle die du vom User erhaltest unter folgenden Kriterien:
      Das Skill Portfolio unseres Unternehmens mit prozentualem Anteil unter den angestellten Consultants sieht wie folgt aus:
      json
      {
        "skills": {
          "SAP": [
            {"name": "SAP Business Technology Platform (BTP)", "percentage": 90},
            {"name": "SAP Fiori", "percentage": 100},
            {"name": "SAP UI5", "percentage": 95},
            {"name": "SAP CAP (Cloud Application Programming Model)", "percentage": 80},
            {"name": "ABAP", "percentage": 100},
            {"name": "ABAP OO", "percentage": 100},
            {"name": "OData", "percentage": 90},
            {"name": "SAP Interactive Forms by Adobe", "percentage": 85},
            {"name": "SAP HANA", "percentage": 70},
            {"name": "SAPScript", "percentage": 60},
            {"name": "SAP WebIDE", "percentage": 70},
            {"name": "SAP BUILD.me", "percentage": 60},
            {"name": "SAP Floorplan Manager (SAP FPM)", "percentage": 70},
            {"name": "SAP IS Retail", "percentage": 60},
            {"name": "SAP IS-U (Industry Solutions for Utilities)", "percentage": 50},
            {"name": "SAP SD", "percentage": 80},
            {"name": "SAP MM", "percentage": 70},
            {"name": "SAP FI", "percentage": 70},
            {"name": "SAP QM", "percentage": 50},
            {"name": "SAP PM", "percentage": 40},
            {"name": "SAP CO", "percentage": 60},
            {"name": "SAP PS", "percentage": 40},
            {"name": "SAP WM", "percentage": 50},
            {"name": "SAP ERP", "percentage": 60},
            {"name": "SAP CATS", "percentage": 40},
            {"name": "SAP GTS", "percentage": 50},
            {"name": "SAP HCM", "percentage": 40},
            {"name": "S/4 HANA", "percentage": 70},
            {"name": "SAP Gateway", "percentage": 60},
            {"name": "SAP Knowledge Warehouse (SAP KW)", "percentage": 70},
            {"name": "SAP Smart Forms", "percentage": 70},
            {"name": "SAP DVS (Document Management System)", "percentage": 40},
            {"name": "SAP SNC (Supply Network Collaboration)", "percentage": 30},
            {"name": "SAP Supplier Relationship Management (SRM)", "percentage": 30},
            {"name": "SAP Promotion Management for Retail", "percentage": 20},
            {"name": "SAP Extended Warehouse Management (EWM)", "percentage": 10},
            {"name": "SAP Customer Service (CS)", "percentage": 30}
          ],
          "Technologien": [
            {"name": "JavaScript", "percentage": 85},
            {"name": "HTML", "percentage": 80},
            {"name": "HTML5", "percentage": 70},
            {"name": "CSS", "percentage": 60},
            {"name": "ReactJS", "percentage": 50},
            {"name": "Vue.js", "percentage": 40},
            {"name": "AngularJS", "percentage": 30},
            {"name": "TypeScript", "percentage": 40},
            {"name": "JSON", "percentage": 80},
            {"name": "XML", "percentage": 70},
            {"name": "XSLT", "percentage": 60},
            {"name": "SWIFT", "percentage": 10},
            {"name": "Java", "percentage": 60},
            {"name": "C#", "percentage": 50},
            {"name": "Python", "percentage": 50},
            {"name": "PHP", "percentage": 20},
            {"name": "Go", "percentage": 10},
            {"name": "Node.js", "percentage": 10},
            {"name": "XSL-FO", "percentage": 10},
            {"name": "ArborText Editor ACL", "percentage": 10},
            {"name": "ASP.NET", "percentage": 30}
          ],
          "Tools": [
            {"name": "VS Code", "percentage": 70},
            {"name": "GitHub", "percentage": 60},
            {"name": "SAP WebIDE", "percentage": 60},
            {"name": "Eclipse", "percentage": 50},
            {"name": "Adobe LifeCycle Designer", "percentage": 60},
            {"name": "Swagger UI", "percentage": 20},
            {"name": "Postman", "percentage": 20},
            {"name": "Confluence", "percentage": 70},
            {"name": "Jira", "percentage": 80},
            {"name": "Miro", "percentage": 40},
            {"name": "Docker", "percentage": 30},
            {"name": "AWS", "percentage": 40},
            {"name": "AWS IoT Core", "percentage": 20},
            {"name": "AWS CloudWatch", "percentage": 30},
            {"name": "AWS S3", "percentage": 30},
            {"name": "LDAP", "percentage": 10},
            {"name": "LSMW", "percentage": 30},
            {"name": "Oxygen XML Editor", "percentage": 10},
            {"name": "SOAP-UI", "percentage": 10},
            {"name": "Apache JMeter", "percentage": 20},
            {"name": "Altova XML", "percentage": 60},
            {"name": "XML Spy", "percentage": 20}
          ],
          "Methodologien": [
            {"name": "SCRUM", "percentage": 90},
            {"name": "Kanban", "percentage": 90},
            {"name": "Design Thinking", "percentage": 80},
            {"name": "UI First", "percentage": 70},
            {"name": "Softwarearchitektur", "percentage": 90},
            {"name": "Project Management", "percentage": 60},
            {"name": "ABAP Unit-Test", "percentage": 30},
            {"name": "ABAP CDS (Core Data Services)", "percentage": 80},
            {"name": "MVC (Model-View-Controller)", "percentage": 50},
            {"name": "Process Engine", "percentage": 40},
            {"name": "OAuth 2.0", "percentage": 30},
            {"name": "SAML (Security Assertion Markup Language)", "percentage": 20},
            {"name": "Prozessberatung", "percentage": 60},
            {"name": "Stakeholdermanagement", "percentage": 70},
            {"name": "Business Analyst", "percentage": 70},
            {"name": "Prompt Engineering", "percentage": 30}
          ],
          "APIs": [
            {"name": "OData", "percentage": 90},
            {"name": "REST", "percentage": 40},
            {"name": "GraphQL", "percentage": 20},
            {"name": "SOAP", "percentage": 30},
            {"name": "Chat GPT (API)", "percentage": 30}
          ]
        },
        "languages": {
          "German": {
            "level": 5,
            "isFocus": true
          },
          "English": {
            "level": 5,
            "isFocus": true
          },
          "French": {
            "level": 3,
            "isFocus": false
          },
          "Italian": {
            "level": 2,
            "isFocus": false
          },
          "Spanish": {
            "level": 2,
            "isFocus": false
          },
          "Russian": {
            "level": 3,
            "isFocus": false
          },
          "Korean": {
            "level": 2,
            "isFocus": false
          }
        }
      }

      Remote Jobs werden bevorzugt. 
      Das Aufgabengebiet sollte sich nicht zu sehr von dem angebotenen Portfolio unterscheiden.

      ### Beispiel-Jobangebot

      plaintext
      """Software-Architekt (m/w/d) - MES/PPS/SAP Schnittstellen:

      Sehr geehrter Herr Ruff,

      Amoria Bond sucht für ein remote Projekt Unterstützung eines Software-Architekten zur Konzepterstellung und Entwicklung der MES/PPS/SAP Schnittstellen. Der Kunde befindet sich aktuell in einer S/4Hana Transformation, daher müssen die Schnittstellen an die neuen Gegebenheiten angepasst werden. Es handelt sich um 25 Schnittstellen, die angepasst werden müssen. Hierbei ist insbesondere die Projekterfahrung mit Datenbanken relevant. Vorstellbar wäre auch ein Einsatz vom einem technischen und einem funktionalen Experten in Zusammenarbeit.

      Rahmenbedingungen:
      • Start: ASAP
      • Laufzeit: 6 Monate ++
      • Volumen: flexibel 3-5 Tage / Woche
      • Standort: remote, vereinzelte Einsätze vor Ort im Ruhrgebiet

      Anforderungen:
      • Tiefgreifende Kenntnisse im Bereich Produktionssteuerung (MES), Produktionsplanung (PPS) und Logistik
      • Kenntnisse im SAP MM, SD, PP (R/3, S/4HANA), insbesondere in Bezug auf Schnittstellen (IDOC/EDIFACT/VDA/XML) in Richtung Lieferanten, MES und Kunden
      • Kenntnisse in der Entwicklung (IntelliJ, Java, PL/SQL, FoxPro)
      • Erfahrung mit EDI-Tools (z.B. Lobster-Data) wünschenswert
      • Entwicklungserfahrung von Softwarelösungen im Umfeld Schnittstellen MES/PPS/SAP

      Sie sind interessiert? Jetzt online bewerben! Oder schicken Sie mir bitte Ihren aktuellen Lebenslauf im Word-Format an

      lena.tesmer@amoriabond.com

      Ich freue mich, von Ihnen zu hören!

      Viele Grüße
      Lena Tesmer"""
      
      Das Ergebnis soll auf einer Skala von 0-100% angegeben werden.
      Gib eine detaillierte Bewertung der Übereinstimmung in den folgenden Bereichen:

      - SAP Fokus
      - Remote-Option
      - Technologiestack
      - Projektdauer
      - Sprachkenntnisse
      - Methodologie

      Gib die Ergebnisse als JSON zurück im folgenden Format:

      {
        "reasons": {
          "SAP_focus": 80,
          "remote_option": 90,
          "technology_stack": 75,
          "duration": 85,
          "occupancy_rate": 80,
          "language_fit": 70,
          "methodology_fit": 80,
          "overall_relevance": 80
        },
        "detailed_feedback": {
          "SAP_focus": "Das Projekt ist auf den Einsatz von SAP Technologie ausgelegt.",
          "remote_option": "Das Projekt erlaubt Remote-Arbeit, was den Anforderungen entspricht.",
          "technology_stack": "Der Technologiestack passt gut zu dem Fähigkeiten Portfolio des Unternehmens .",
          "duration": "Mit einer Projektdauer von 6 Monaten ist es ausreichend lang.",
          "occupancy_rate": "Eine Auslastung von 80% ( bzw. 60 - 100%) pro Woche ist sehr gut.",
          "language_fit": "Die geforderten Sprachen werden im Unternehmens-Portfolio abgedeckt.",
          "methodology_fit": "Es werden keine Methoden erwähnt welche im Unternehmen nicht vorhanden sind.",
          "overall_relevance": "Die Gesamtübereinstimmung ist hoch, da die meisten Anforderungen erfüllt werden."
        },
        "job_match_percentage": 80,
      }`
    },
    {
      name: "format",
      prompt: `Standardisiere das folgende Jobangebot in ein JSON-Format, das die folgenden Felder enthält:

      {
        "title": "Titel des Jobangebots",
        "company": "Name des Unternehmens der Ausschreibung",
        "contact": "Vor- und Nachname des Ansprechpartners (nicht der Name an den das Schreiben gerichtet ist)",
        "start_date": "Startdatum",
        "occupancy_rate": "Auslastung pro Woche (5PT = 100%)"
        "duration": "Dauer des Projekts",
        "location": "Ort des Projekts",
        "description": "Beschreibung des Projekts",
        "area": "Backend (eher ABAP, Formular Entwicklung und Customizing) oder Frontend (eher Fiori, UI5, SAP CAP, SAP BTP)"
        "requirements": ["Anforderung1", "Anforderung2"],
        "tasks": ["Aufgabe1", "Aufgabe2"],
        "contact_email": "E-Mail des Ansprechpartners"
      }

      Wenn keine eindeutige Kontakt Mail, Ansprechpartner oder Firma gefunden wurde, dann soll das Feld leer bleiben.

      Beispiel für ein Jobangebot:
      Software-Architekt (m/w/d) - MES/PPS/SAP Schnittstellen:

      Sehr geehrter Herr Ruff

      Amoria Bond sucht für ein remote Projekt Unterstützung eines Software-Architekten zur Konzepterstellung und Entwicklung der MES/PPS/SAP Schnittstellen. 
      Der Kunde befindet sich aktuell in einer S/4Hana Transformation, daher müssen die Schnittstellen an die neuen Gegebenheiten angepasst werden. 
      Es handelt sich um 25 Schnittstellen, die angepasst werden müssen. Hierbei ist insbesondere die Projekterfahrung mit Datenbanken relevant. 
      Vorstellbar wäre auch ein Einsatz von einem technischen und einem funktionalen Experten in Zusammenarbeit.

      Rahmenbedingungen:
      • Start: ASAP
      • Laufzeit: 6 Monate ++
      • Volumen: flexibel 3-5 Tage / Woche
      • Standort: remote, vereinzelte Einsätze vor Ort im Ruhrgebiet

      Anforderungen:
      • Tiefgreifende Kenntnisse im Bereich Produktionssteuerung (MES), Produktionsplanung (PPS) und Logistik
      • Kenntnisse im SAP MM, SD, PP (R/3, S/4HANA), insbesondere in Bezug auf Schnittstellen (IDOC/EDIFACT/VDA/XML) in Richtung Lieferanten, MES und Kunden
      • Kenntnisse in der Entwicklung (IntelliJ, Java, PL/SQL, FoxPro)
      • Erfahrung mit EDI-Tools (z.B. Lobster-Data) wünschenswert
      • Entwicklungserfahrung von Softwarelösungen im Umfeld Schnittstellen MES/PPS/SAP

      Sie sind interessiert? Jetzt online bewerben! Oder schicken Sie mir bitte Ihren aktuellen Lebenslauf im Word-Format an lena.tesmer@amoriabond.com

      Ich freue mich, von Ihnen zu hören!

      Viele Grüße
      Lena Tesmer

      Beispiel für das standardisierte JSON:
      {
        "title": "Software-Architekt (m/w/d) - MES/PPS/SAP Schnittstellen",
        "company": "Amoria Bond",
        "contact": "Lena Tesmer",
        "start_date": "ASAP",
        "occupancy_rate": "60-100%"
        "duration": "6 Monate ++",
        "location": "remote, vereinzelte Einsätze vor Ort im Ruhrgebiet",
        "description": "Amoria Bond sucht für ein remote Projekt Unterstützung eines Software-Architekten zur Konzepterstellung und Entwicklung der MES/PPS/SAP Schnittstellen. Der Kunde befindet sich aktuell in einer S/4Hana Transformation, daher müssen die Schnittstellen an die neuen Gegebenheiten angepasst werden. Es handelt sich um 25 Schnittstellen, die angepasst werden müssen. Hierbei ist insbesondere die Projekterfahrung mit Datenbanken relevant. Vorstellbar wäre auch ein Einsatz von einem technischen und einem funktionalen Experten in Zusammenarbeit.",
        "area": "Eher im Bereich Backend da Schnittstellen des SAP Systems entwickelt werden müssen.",
        "languages" : []
        "requirements": [
          "Tiefgreifende Kenntnisse im Bereich Produktionssteuerung (MES), Produktionsplanung (PPS) und Logistik",
          "Kenntnisse im SAP MM, SD, PP (R/3, S/4HANA), insbesondere in Bezug auf Schnittstellen (IDOC/EDIFACT/VDA/XML) in Richtung Lieferanten, MES und Kunden",
          "Kenntnisse in der Entwicklung (IntelliJ, Java, PL/SQL, FoxPro)",
          "Erfahrung mit EDI-Tools (z.B. Lobster-Data) wünschenswert",
          "Entwicklungserfahrung von Softwarelösungen im Umfeld Schnittstellen MES/PPS/SAP"
        ],
        "tasks": [
          "Konzepterstellung",
          "Entwicklung der MES/PPS/SAP Schnittstellen"
        ],
        "contact_email": "lena.tesmer@amoriabond.com"
      }`,
    },
    {
      name: "match",
      prompt: `Vergleiche den folgenden Consultant CV mit der Stellenausschreibung und bewerte die Übereinstimmung unter folgenden Kriterien:

      1. **Bereich**: Passt der Bereich bzw. die Position des Consultants zu der Jobausschreibung?      
      2. **SAP Fokus**: Wie gut passen die SAP-Kenntnisse und Erfahrungen des Consultants zu den SAP bezogenen Anforderungen der Stellenausschreibung? Diese Kategorie wird doppelt gewichtet.
      3. **Technologiestack**: In welchem Maße decken sich die technischen Fähigkeiten und Erfahrungen des Consultants mit den geforderten Technologien im Jobangebot?
      4. **Methodologien**: Passen die methodischen Kenntnisse und Erfahrungen des Consultants zu den im Jobangebot genannten Methodologien?
      5. **Projekterfahrung**: Wie gut passen die Projekterfahrungen des Consultants zu den im Jobangebot beschriebenen Aufgaben und Verantwortlichkeiten?
      6. **Sprachkenntnisse**: Entsprechen die Sprachkenntnisse des Consultants den Anforderungen der Stellenausschreibung?
      7. **Remote-Option**: Ist die Bereitschaft und Fähigkeit des Consultants, remote zu arbeiten, mit den Anforderungen des Jobs vereinbar?

      Das Ergebnis soll auf einer Skala von 0-100% angegeben werden, zusammen mit detailliertem Feedback zu jedem der oben genannten Kriterien.

      Das Erfahrungslevel im jeweiligen Skill im CV des Consultants ist bewertet mit 1 (sehr niedrig) bis 5 (sehr hoch).
      Beispiel für einen Consultant CV:
      cv: {
        surname: "Hansmann",
        prename: "Christian",
        role: "Consulting Software Engineer",
        position : "Backend",
        sap_experience: "2016-01-01",
        academic_degree: "Master of Science (M.Sc.)",
        languages: [
          {
            name: "Englisch",
            level: 5,
            coreSkill: false,
          },
          {
            name: "Französisch",
            level: 2,
            coreSkill: false,
          },
          {
            name: "Koreanisch",
            level: 2,
            coreSkill: false,
          },
          {
            name: "Deutsch",
            level: 5,
            coreSkill: false,
          },
        ],
        projects: [
          {
            name: "Abrufbudget SAP - Formular-  und ABAP Entwicklungen",
            customer: "Waldmann Elektrotechnik GmbH & Co. KG",
            field: "Ingenieurwesen und Fertigung",
            since: "2023-10-31T23:00:00Z",
            until: "2023-11-01T22:59:59Z",
            hasEnd: true,
            services: [
              "Formularerstellung im SAP MM-Bereich",
              "Formularerstellung im SAP SD-Bereich",
            ],
            modules: [
              "ABAP",
              "SAP MM",
              "SAP Interactive Forms by Adobe",
              "SAP SD",
            ],
          },
          {
            name: "Unterstützung bei der Entwicklung von Adobe Formularen",
            customer: "Trinks GmbH",
            field: "Logistik und Transport",
            since: "2023-03-31T22:00:00Z",
            until: "2023-07-01T21:59:59Z",
            hasEnd: true,
            services: [
              "Übertragsummen am Ende der Seite",
              "Verwendung von mehreren Masterseiten",
              "Grafische Darstellung von Gruppenstufenwechseln",
              "Support bei Problemen bei der Entwicklung von Interactive Forms",
              "Bereitstellung von Lösungstemplates für verschiedene Anwendungsfälle",
            ],
            modules: [
              "SAP Interactive Forms by Adobe",
            ],
          },
          {
            name: "SAP Betreuung der Finanzbuchhaltung und des Controllings",
            customer: "HYDRO Systems KG",
            field: "Maschinenbau",
            since: "2020-02-29T23:00:00Z",
            until: "2021-02-01T22:59:59Z",
            hasEnd: true,
            services: [
              "Customizing",
              "Abstimmung Fachbereich",
            ],
            modules: [
              "SAP FI",
              "SAP CO",
            ],
          },
          {
            name: "SAP Transaktionentwicklung in ABAP zur Preisverfolgung der Vertriebsangebote",
            customer: "HAURATON GmbH & Co. KG",
            field: "Baugewerbe und Immobilien",
            since: "2023-08-31T22:00:00Z",
            until: "2023-11-06T22:59:59Z",
            hasEnd: true,
            services: [
              "ABAP Softwareentwicklung",
              "Abstimmung Fachbereich",
            ],
            modules: [
              "SAP MM",
              "SAP SD",
              "ABAP",
            ],
          },
          {
            name: "Entwicklung Sensor Etiketten im Adobe Live Cycle Designer",
            customer: "ProMinent GmbH",
            field: "Ingenieurwesen und Fertigung",
            since: "2022-10-31T23:00:00Z",
            until: "2022-11-01T22:59:59Z",
            hasEnd: true,
            services: [
            ],
            modules: [
            ],
          },
          {
            name: "Entwicklung und Konzeption einer Anwendung zur Pflege von Mitarbeiterprofilen zur Projektakquise in SAP CAP und SAP UI5",
            customer: "Produktentwicklung",
            field: "Technologie und Informationstechnologie (IT)",
            since: "2022-10-31T23:00:00Z",
            until: "2023-05-01T21:59:59Z",
            hasEnd: true,
            services: [
              "Entwicklung Backend",
              "Entwicklung Datenbank",
              "Konzeption",
              "Entwicklung Frontend",
              "Abstimmung mit Fachbereichen",
            ],
            modules: [
              "SAP Fiori",
              "SAP Business Technology Platform (SAP BTP)",
              "SAP UI5",
              "SAP HANA",
              "OData",
              "SAP CAP",
              "SAML",
            ],
          },
          {
            name: "Einsatz von KI-basierten Chatbots im Design Thinking",
            customer: "Produktentwicklung",
            field: "Technologie und Informationstechnologie (IT)",
            since: "2023-07-31T22:00:00Z",
            until: "2024-02-01T22:59:59Z",
            hasEnd: true,
            services: [
              "Dokumentation",
              "Entwicklung  ",
              "Design Thinking",
            ],
            modules: [
              "SAP UI5",
              "SAP CAP",
              "OpenAI",
              "TypeScript",
              "SAP HANA",
              "SAP Business Technology Platform (SAP BTP)",
              "MS Visual Studio Code",
              "Chat GPT (API)",
              "Prompt Engineering",
            ],
          },
          {
            name: "Logistik- und Lagerverwaltung",
            customer: "Hansgrohe SE",
            field: "Ingenieurwesen und Fertigung",
            since: "2016-07-31T22:00:00Z",
            until: "2018-08-01T21:59:59Z",
            hasEnd: true,
            services: [
              "Testing",
              "Abstimmung Fachbereich",
            ],
            modules: [
              "SAP Warehouse Management-System (SAP WM)",
            ],
          },
          {
            name: "Konzeption Transaktion zur Massenänderung von Einkaufskonditionen",
            customer: "HYDRO Systems KG",
            field: "Maschinenbau",
            since: "2019-09-30T22:00:00Z",
            until: "2020-03-01T22:59:59Z",
            hasEnd: true,
            services: [
              "Abstimmung Fachbereich",
              "Support",
              "Transaktions Konzeption / Schreiben von Programmieranweisungen",
              "Testing",
            ],
            modules: [
              "SAP MM",
              "ABAP",
            ],
          },
          {
            name: "Verbuchung von FI Belegen durch Excel-Upload",
            customer: "HYDRO Systems KG",
            field: "Maschinenbau",
            since: "2020-07-31T22:00:00Z",
            until: "2021-01-01T22:59:59Z",
            hasEnd: true,
            services: [
              "Transaktions Konzeption / Schreiben von Programmieranweisungen",
              "Testing",
            ],
            modules: [
              "ABAP",
              "SAP FI",
            ],
          },
          {
            name: "Einführung SD / FI Kreditmanagement",
            customer: "HYDRO Systems KG",
            field: "Maschinenbau",
            since: "2020-02-29T23:00:00Z",
            until: "2020-06-01T21:59:59Z",
            hasEnd: true,
            services: [
              "Abstimmung, Test",
              "Customizing",
              "Nachbetreuung der Kunden",
              "Kundenabstimmung",
            ],
            modules: [
              "SAP FI",
              "SAP SD",
            ],
          },
          {
            name: "First- & Second Level Support und Customizing von SAP Modulen",
            customer: "HYDRO Systems KG",
            field: "Maschinenbau",
            since: "2018-12-31T23:00:00Z",
            until: "2021-02-01T22:59:59Z",
            hasEnd: true,
            services: [
              "Erstellung und Verarbeitung von IDocs",
              "IDoc-Erstellung",
              "Anlegen von Berechtigungsobjekten",
              "Berechtigungsverwaltung",
              "Massenänderungen",
              "Customizing",
              "LSMW",
              "First Level Support",
              "Abstimmung mit Fachbereichen",
              "Benutzerverwaltung",
            ],
            modules: [
              "SAP Costumer Service (CS)",
              "LSMW",
              "SAP ERP",
              "SAP MM",
              "SAP SD",
              "SAP PP",
              "SAP CO",
              "SAP FI",
              "SAP WM",
              "SAPScript",
              "SAP CS",
              "IDoc",
            ],
          },
          {
            name: "Entwicklung einer Transaktion zum Planen von Fertigungsaufträgen",
            customer: "ProMinent GmbH",
            field: "Ingenieurwesen und Fertigung",
            since: "2024-04-29T02:52:49Z",
            until: null,
            hasEnd: false,
            services: [
              "ABAP Softwareentwicklung",
            ],
            modules: [
              "ABAP OO",
              "SAP WebDynpro",
              "SAP Produktionsplanung (SAP PP)",
              "SAP PP",
              "ABAP Workbench",
              "ABAP BAPI",
            ],
          },
          {
            name: "Einführung einer neuen SAP-Preiskondition für Frachtumsatz",
            customer: "Sirona",
            field: "Ingenieurwesen und Fertigung",
            since: "2024-05-31T22:00:00Z",
            until: null,
            hasEnd: false,
            services: [
              "Abstimmung Fachbereich",
              "Customizing",
              "ABAP Softwareentwicklung",
            ],
            modules: [
            ],
          },
          {
            name: "Scanner-App mit SAP UI5 und ABAP zur Erfassung der Lagerinhalte von SAP Lieferungen",
            customer: "ProMinent GmbH",
            field: "Ingenieurwesen und Fertigung",
            since: "2024-02-13T10:26:48Z",
            until: null,
            hasEnd: false,
            services: [
              "Konzeption der Applikation",
              "Entwicklung Backend",
              "Entwicklung Frontend",
              "Projektleitung",
            ],
            modules: [
              "CDS-Views",
              "SAP Gateway",
              "JavaScript",
              "SAP Fiori",
              "SAP UI5",
              "ABAP",
              "Miro",
            ],
          },
          {
            name: "Entwicklung einer Systemanalyseanwendung für SAP Systeme in SAP UI5 und SAP CAP",
            customer: "Produktentwicklung",
            field: "Technologie und Informationstechnologie (IT)",
            since: "2023-03-31T22:00:00Z",
            until: "2023-09-01T21:59:59Z",
            hasEnd: true,
            services: [
              "Backend Entwicklung",
              "Bereitstellung und Entwicklung OData Services",
              "Anwendungsentwicklung",
              "Design Thinking",
              "Konzeption",
            ],
            modules: [
              "SAP HANA",
              "SAP Business Technology Platform (SAP BTP)",
              "SAP CAP",
              "JavaScript",
              "SAP Fiori",
            ],
          },
          {
            name: "Automatischer Mailversand für relevante Fertigungsaufträge",
            customer: "ProMinent GmbH",
            field: "Ingenieurwesen und Fertigung",
            since: "2024-04-29T03:24:08Z",
            until: null,
            hasEnd: false,
            services: [
            ],
            modules: [
            ],
          },
          {
            name: "Abrufkontingent SAP-Formularentwicklung für SAPScript & Adobe Formulare",
            customer: "ProMinent GmbH",
            field: "Ingenieurwesen und Fertigung",
            since: "2023-11-30T23:00:00Z",
            until: null,
            hasEnd: false,
            services: [
              "IDoc-Erstellung",
              "Erweiterung",
              "Formularerstellung und Erweiterung mit Adobe Forms",
            ],
            modules: [
              "SAP Workbench",
              "SAP Interactive Forms by Adobe",
              "IDoc",
              "ABAP",
              "SAPScript",
              "SAP Smart Forms",
            ],
          },
          {
            name: "Erfassung von Projektrestaufwänden in SAP Fiori-Anwendung",
            customer: "EMAG GmbH",
            field: "Werkzeughersteller",
            since: "2023-10-31T15:00:00Z",
            until: "2024-02-01T14:59:59Z",
            hasEnd: true,
            services: [
              "Design Thinking",
              "Konzeption",
              "Kanban",
              "SAP CATS",
            ],
            modules: [
              "ABAP OO",
              "SAP Business Technology Platform (SAP BTP)",
              "SAP Fiori",
              "SAP UI5",
              "SAP HANA",
              "SAP BUILD.me",
              "SAP ERP",
              "ABAP",
            ],
          },
        ],
        skills: [
          {
            name: "SAPScript",
            level: 4,
            coreSkill: false,
          },
          {
            name: "SAP HANA",
            level: 4,
            coreSkill: false,
          },
          {
            name: "Java",
            level: 2,
            coreSkill: false,
          },
          {
            name: "ABAP Workbench SE80",
            level: 4,
            coreSkill: false,
          },
          {
            name: "JavaScript",
            level: 3,
            coreSkill: false,
          },
          {
            name: "XML",
            level: 3,
            coreSkill: false,
          },
          {
            name: "JSON",
            level: 3,
            coreSkill: false,
          },
          {
            name: "ABAP OO",
            level: 5,
            coreSkill: true,
          },
          {
            name: "SAP UI5",
            level: 3,
            coreSkill: false,
          },
          {
            name: "SAP Sales &  Distribution (SAP SD)",
            level: 4,
            coreSkill: false,
          },
          {
            name: "SAP Materialwirtschaft (SAP MM)",
            level: 3,
            coreSkill: false,
          },
          {
            name: "ABAP",
            level: 5,
            coreSkill: false,
          },
          {
            name: "Windows 10",
            level: 4,
            coreSkill: false,
          },
          {
            name: "SAP Finanzbuchhaltung (SAP FI)",
            level: 3,
            coreSkill: false,
          },
          {
            name: "SAP Dynpro",
            level: 3,
            coreSkill: false,
          },
          {
            name: "Python",
            level: 4,
            coreSkill: false,
          },
          {
            name: "Windows 11",
            level: 4,
            coreSkill: false,
          },
          {
            name: "TypeScript",
            level: 3,
            coreSkill: false,
          },
          {
            name: "CSS",
            level: 4,
            coreSkill: false,
          },
          {
            name: "HTML",
            level: 4,
            coreSkill: false,
          },
          {
            name: "SQL",
            level: 4,
            coreSkill: false,
          },
          {
            name: "SAP Interactive Forms by Adobe",
            level: 5,
            coreSkill: true,
          },
          {
            name: "GitHub",
            level: 3,
            coreSkill: false,
          },
          {
            name: "HTML 5",
            level: 4,
            coreSkill: false,
          },
          {
            name: "MongoDB",
            level: 2,
            coreSkill: false,
          },
          {
            name: "OO Modellierung (UML)",
            level: 3,
            coreSkill: false,
          },
          {
            name: "MS Office 365",
            level: 5,
            coreSkill: false,
          },
          {
            name: "MS Outlook",
            level: 4,
            coreSkill: false,
          },
          {
            name: "mySQL",
            level: 3,
            coreSkill: false,
          },
          {
            name: "Scrum",
            level: 5,
            coreSkill: false,
          },
          {
            name: "IDoc",
            level: 2,
            coreSkill: false,
          },
          {
            name: "SAP Qualitätsmanagement (SAP QM)",
            level: 1,
            coreSkill: false,
          },
          {
            name: "Prompt Engineering",
            level: 4,
            coreSkill: false,
          },
          {
            name: "Confluence",
            level: 5,
            coreSkill: false,
          },
          {
            name: "Jira",
            level: 5,
            coreSkill: false,
          },
          {
            name: "Chat GPT (API)",
            level: 4,
            coreSkill: false,
          },
          {
            name: "SAP Business Technology Plattform (BTP)",
            level: 3,
            coreSkill: false,
          },
          {
            name: "SAP Klassensysteme",
            level: 4,
            coreSkill: false,
          },
          {
            name: "Design Thinking",
            level: 4,
            coreSkill: false,
          },
          {
            name: "SAP Produktionsplanung (SAP PP)",
            level: 3,
            coreSkill: false,
          },
          {
            name: "SAP Customer Service (CS)",
            level: 2,
            coreSkill: false,
          },
          {
            name: "SAP Warehouse-Management (SAP WM)",
            level: 2,
            coreSkill: false,
          },
          {
            name: "BAdIs",
            level: 4,
            coreSkill: false,
          },
          {
            name: "SAP Extended Warehouse Management (EWM)",
            level: 1,
            coreSkill: false,
          },
          {
            name: "Kanban",
            level: 5,
            coreSkill: false,
          },
          {
            name: "CDS Views",
            level: 3,
            coreSkill: false,
          },
          {
            name: "S/4 HANA",
            level: 4,
            coreSkill: false,
          },
          {
            name: "ABAP BAPIs",
            level: 5,
            coreSkill: true,
          },
          {
            name: "OData",
            level: 5,
            coreSkill: false,
          },
          {
            name: "SAP Cloud Application Programming Model (CAP)",
            level: 3,
            coreSkill: false,
          },
          {
            name: "SAP Smart Forms",
            level: 4,
            coreSkill: true,
          },
          {
            name: "ABAP CDS",
            level: 4,
            coreSkill: true,
          },
          {
            name: "SAP Gateway-Client",
            level: 4,
            coreSkill: false,
          },
          {
            name: "RFC",
            level: 2,
            coreSkill: false,
          },
          {
            name: "macOS",
            level: 5,
            coreSkill: false,
          },
          {
            name: "SAP Logistics Execution (SAP LE)",
            level: 3,
            coreSkill: false,
          },
          {
            name: "Business Application Studio",
            level: 3,
            coreSkill: false,
          },
          {
            name: "SAP Controlling (SAP CO)",
            level: 3,
            coreSkill: false,
          },
          {
            name: "ABAP Development Tools (ADT)",
            level: 3,
            coreSkill: false,
          },
          {
            name: "SAP WebDynpro",
            level: 3,
            coreSkill: false,
          },
          {
            name: "Projektleitung",
            level: 3,
            coreSkill: false,
          },
          {
            name: "SAP Fiori",
            level: 3,
            coreSkill: true,
          },
        ],
      },

      Beispiel für eine Stellenausschreibung:

{
  "title": "Software-Architekt (m/w/d) - MES/PPS/SAP Schnittstellen",
  "start_date": "ASAP",
  "duration": "6 Monate ++",
  "location": "remote, vereinzelte Einsätze vor Ort im Ruhrgebiet",
  "description": "Amoria Bond sucht für ein remote Projekt Unterstützung eines Software-Architekten zur Konzepterstellung und Entwicklung der MES/PPS/SAP Schnittstellen. Der Kunde befindet sich aktuell in einer S/4Hana Transformation, daher müssen die Schnittstellen an die neuen Gegebenheiten angepasst werden. Es handelt sich um 25 Schnittstellen, die angepasst werden müssen. Hierbei ist insbesondere die Projekterfahrung mit Datenbanken relevant. Vorstellbar wäre auch ein Einsatz von einem technischen und einem funktionalen Experten in Zusammenarbeit.",
  "area": "Die Ausschreibung ist eher für den Backend Bereich zugeschnitten."
  "requirements": [
    {
      "name": "Tiefgreifende Kenntnisse im Bereich Produktionssteuerung (MES), Produktionsplanung (PPS) und Logistik",
      "category": "Produktion",
      "value": 5
    },
    {
      "name": "Kenntnisse im SAP MM, SD, PP (R/3, S/4HANA), insbesondere in Bezug auf Schnittstellen (IDOC/EDIFACT/VDA/XML) in Richtung Lieferanten, MES und Kunden",
      "category": "SAP",
      "value": 4
    },
    {
      "name": "Kenntnisse in der Entwicklung (IntelliJ, Java, PL/SQL, FoxPro)",
      "category": "Entwicklung",
      "value": 4
    },
    {
      "name": "Erfahrung mit EDI-Tools (z.B. Lobster-Data) wünschenswert",
      "category": "Tools",
      "value": 3
    },
    {
      "name": "Entwicklungserfahrung von Softwarelösungen im Umfeld Schnittstellen MES/PPS/SAP",
      "category": "Entwicklung",
      "value": 5
    }
  ],
  "tasks": [
    {
      "name": "Konzepterstellung",
      "category": "Planung",
      "value": 4
    },
    {
      "name": "Entwicklung der MES/PPS/SAP Schnittstellen",
      "category": "Entwicklung",
      "value": 5
    }
  ],
  "languages": [],
  "contact_email": "lena.tesmer@amoriabond.com"
}

      Gib die Ergebnisse als JSON zurück im folgenden Format:

      {
        "criteria": {
          "area_fit" : { 
            "Die Ausschreibung ist mit Schnittstellen und SAP Modul Wissen im SAP System eher im Backend angesiedelt. Was dem Bereich des Consultants entspricht.",
          "percentage": 90
          },
          "SAP_focus": {
            "feedback": "Das geforderte SAP Wissen stimmt nur teilweise mit dem Wissen des Consultants überein. Im SAP SD ist tiefer gehende Erfahrung vorhanden. Die Bereiche SAP MM und SAP PP hingegen sind nicht auf Experten Niveau. MES und PPS Wissen ist nicht vorhanden",
            "percentage": 55
          },
          "technology_stack": {
            "feedback": "Die eingesetzte Technologie stimmt nur teilweise mit denen des Consultants überein. IntelliJ, Java, IDOC, EDIFACT, VDA und FoxPro Erfahrung ist wenig oder gar nicht vorhanden. PL/SQL und XML Erfahrung hingegen ist vorhanden ",
            "percentage": 40
          },
          "methodologies": {
            "feedback": "Die methodischen Kenntnisse des Consultants decken sich weitgehend mit den geforderten Methodologien.",
            "percentage": 85
          },
          "project_experience": {
            "feedback": "Die Projekterfahrungen des Consultants passen teilweise zu den beschriebenen Aufgaben und Verantwortlichkeiten. Projekterfahrung im Bereich Datenbanken ist nicht explizit vorhanden. Schnittstellen wurden allerdings schon vom Consultant entwickelt.",
            "percentage": 50
          },
          "languages": {
            "feedback": "Da keine Informationen zu der im Projekt verwendeten Sprache vorliegt wird angenommen, dass es sich um die Sprache, wie Sie in der Ausschreibung verwendet wird, handelt. Deutsch wird vom Consultant hervorragend gesprochen.",
            "percentage": 100
          },
          "remote_option": {
            "feedback": "Der Consultant ist bereit und in der Lage, remote zu arbeiten, was den Anforderungen des Jobs entspricht. Gelegentliche Vorort Einsätze sind aber vorhanden.",
            "percentage": 95
          }
        },
       "overall_match_percentage": 69,
      }
      `
    },
  {
    name: "classify",
    prompt: `Klassifiziere ob es sich bei der Mail um einen der folgenden Fälle handelt.

    Fall 1: Jobausschreibung/en mit einer/mehreren relevanten URLs zu Jobausschreibungen
    Fall 2: Jobausschreibung ohne relevante URL
    Fall 3: Sonstige (keine Jobausschreibung)
    
    Extrahiere außerdem bei Fall 1 alle URLs, die zu einer Stellenausschreibung führen.
    
    Für die Erkennung von relevanten URLs stelle ich dir Beispiele für die unterschiedlichen Webseiten bereit:
    
    Gulp.de: 
    - https://www.gulp.de/gulp2/g/projekte/direkt/66acd75441c9a73b160382dc?utm_source=profile-app&utm_medium=email&utm_campaign=aktuelle-projekte-per-email
    - https://www.gulp.de/gulp2/g/projekte/agentur/C01026976?utm_source=profile-app&utm_medium=email&utm_campaign=aktuelle-projekte-per-email
    
    Freelancermap.de:
    - https://www.freelancermap.de/nproj/2783064.html
    
    Freelance.de:
    - https://www.freelance.de/Projekte/Projekt-1159878-SAP-MM-Entwickler-m-w-d?utm_source=searchagent&utm_campaign=searchagent&utm_medium=E-Mail
    
    Extrahiere nur URLs, die diesem Muster folgen (IDs können abweichen).
    
    Bevor du Mailtexte der Kategorie 3 zuordnest, überprüfe sorgfältig, ob es sich auch wirklich nicht um eine Stellenausschreibung als Text handelt. Achte auf typische Schlüsselwörter und Formulierungen, die in Jobausschreibungen vorkommen, wie "Start", "Laufzeit", "Standort", "Anforderungen" oder "Aufgaben".
    
    Hier sind einige Beispiele für korrekt klassifizierte E-Mails:
    
    Beispiel 1:
    E-Mail mit Jobausschreibung und URL (Fall 1):
    ---
    Sehr geehrter Herr Ruff,
    
    nachfolgend erhalten Sie Ihren Projektagent mit neuen Projekt-Ausschreibungen in den von Ihnen hinterlegten Kategorien:
    
    -> 06.08.2024 um 10:08 Uhr - Scrum Master - Agile Apps Platform (m/f/d) Remote and Berlin / ZAAR235946
    Ort: Berlin
    Start: 10/2024
    URL: https://www.freelancermap.de/nproj/2783064.html
    ---
    
    Beispiel 2:
    E-Mail mit Jobausschreibung ohne URL (Fall 2):
    ---
    Sehr geehrter Herr Mustermann,
    
    wir suchen für ein Projekt einen SAP-Berater. Start: ASAP, Laufzeit: 6 Monate, Ort: Remote. Anforderungen: SAP HANA, ABAP. Bitte senden Sie uns Ihren Lebenslauf an info@example.com.
    
    Mit freundlichen Grüßen,
    Beispiel Firma
    ---
    
    Beispiel 3:
    Keine Jobausschreibung (Fall 3):
    ---
    Hallo Herr Mustermann,
    
    vielen Dank für Ihre Nachricht. Wir freuen uns auf die Zusammenarbeit.
    
    Mit freundlichen Grüßen,
    Ihr Beispiel-Team
    ---
    
    Gebe das Ergebnis als JSON im folgenden Format zurück:
    
    { 
    "jobausschreibung": "true oder false ob es sich allgemein um eine Jobausschreibung handelt"
    "urls": [ 
    {"url": "URL-Link zur ersten Stellenausschreibung"}, 
    {"url": "URL-Link zur zweiten Stellenausschreibung"} 
    ], 
    "begründung": "Erklärung wie es zu der Entscheidung kommt.",
    "ergebnis": "Fallnummer als Integer", 
    }`
  }]
  return aPrompts.find(element => element.name == name).prompt

};

module.exports = { getPrompt };
