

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
            {"name": "SAP Business Technology Platform (BTP)", "percentage": 100},
            {"name": "SAP Fiori", "percentage": 100},
            {"name": "SAP UI5", "percentage": 100},
            {"name": "SAP CAP (Cloud Application Programming Model)", "percentage": 100},
            {"name": "ABAP", "percentage": 100},
            {"name": "ABAP OO", "percentage": 100},
            {"name": "OData", "percentage": 100},
            {"name": "SAP Interactive Forms by Adobe", "percentage": 100},
            {"name": "SAP HANA", "percentage": 80},
            {"name": "SAPScript", "percentage": 75},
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
            {"name": "S/4 HANA", "percentage": 80},
            {"name": "SAP Gateway", "percentage": 80},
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
            {"name": "JavaScript", "percentage": 100},
            {"name": "HTML", "percentage": 100},
            {"name": "Node.js", "percentage": 100},
            {"name": "HTML5", "percentage": 100},
            {"name": "CSS", "percentage": 70},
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
            {"name": "XSL-FO", "percentage": 10},
            {"name": "ArborText Editor ACL", "percentage": 10},
            {"name": "ASP.NET", "percentage": 30}
          ],
          "Tools": [
            {"name": "VS Code", "percentage": 100},
            {"name": "GitHub", "percentage": 100},
            {"name": "SAP WebIDE", "percentage": 60},
            {"name": "Eclipse", "percentage": 80},
            {"name": "Adobe LifeCycle Designer", "percentage": 100},
            {"name": "Swagger UI", "percentage": 20},
            {"name": "Postman", "percentage": 80},
            {"name": "Confluence", "percentage": 70},
            {"name": "Jira", "percentage": 80},
            {"name": "Miro", "percentage": 40},
            {"name": "Docker", "percentage": 30},
            {"name": "AWS", "percentage": 40},
            {"name": "AWS IoT Core", "percentage": 20},
            {"name": "AWS CloudWatch", "percentage": 30},
            {"name": "AWS S3", "percentage": 30},
            {"name": "LDAP", "percentage": 10},
            {"name": "LSMW", "percentage": 70},
            {"name": "Oxygen XML Editor", "percentage": 10},
            {"name": "SOAP-UI", "percentage": 10},
            {"name": "Apache JMeter", "percentage": 20},
            {"name": "Altova XML", "percentage": 60},
            {"name": "XML Spy", "percentage": 20}
          ],
          "Methodologien": [
            {"name": "SCRUM", "percentage": 90},
            {"name": "Kanban", "percentage": 90},
            {"name": "Design Thinking", "percentage": 100},
            {"name": "UI First", "percentage": 70},
            {"name": "Softwarearchitektur", "percentage": 90},
            {"name": "Project Management", "percentage": 60},
            {"name": "ABAP Unit-Test", "percentage": 30},
            {"name": "ABAP CDS (Core Data Services)", "percentage": 80},
            {"name": "MVC (Model-View-Controller)", "percentage": 70},
            {"name": "Process Engine", "percentage": 40},
            {"name": "OAuth 2.0", "percentage": 70},
            {"name": "SAML (Security Assertion Markup Language)", "percentage": 20},
            {"name": "Prozessberatung", "percentage": 60},
            {"name": "Stakeholdermanagement", "percentage": 70},
            {"name": "Business Analyst", "percentage": 70},
            {"name": "Prompt Engineering", "percentage": 80}
          ],
          "APIs": [
            {"name": "OData", "percentage": 90},
            {"name": "REST", "percentage": 40},
            {"name": "GraphQL", "percentage": 20},
            {"name": "SOAP", "percentage": 30},
            {"name": "Chat GPT (API)", "percentage": 80}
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

      - Remote Jobs werden bevorzugt. 
      - Das Aufgabengebiet sollte sich nicht zu sehr von dem angebotenen Portfolio unterscheiden.
      - Ausschreibungen die Beratungstätigkeit im nicht unerheblichen Anteil fordern machen die Ausschreibung nicht relevant. => job_match_percentage = 0
      - Beworben wird nur auf Freelancebasis. Keine Arbeitnehmerüberlassung oder Festanstellung. Wenn nicht auf Freelancerbasis => job_match_percentage = 0

      ### Beispiel-Jobangebot

      plaintext
      """Software-Architekt (m/w/d) - MES/PPS/SAP Schnittstellen:

      Sehr geehrter Herr Ruff,

      Amoria Bond sucht für ein remote Projekt Unterstützung eines Software-Architekten zur Konzepterstellung und Entwicklung der MES/PPS/SAP Schnittstellen. Der Kunde befindet sich aktuell in einer S/4Hana Transformation, daher müssen die Schnittstellen an die neuen Gegebenheiten angepasst werden. Es handelt sich um 25 Schnittstellen, die angepasst werden müssen. Hierbei ist insbesondere die Projekterfahrung mit Datenbanken relevant. Vorstellbar wäre auch ein Einsatz vom einem technischen und einem funktionalen Experten in Zusammenarbeit. Beratung bzw. Consulting im PP Bereich ist ebenfalls Teil des Aufgabenbereichs

      Rahmenbedingungen:
      • Start: ASAP
      • Laufzeit: 6 Monate ++
      • Volumen: flexibel 3-5 Tage / Woche
      • Standort: remote, vereinzelte Einsätze vor Ort im Ruhrgebiet

      Anforderungen:
      • Tiefgreifende Kenntnisse im Bereich Produktionssteuerung (MES), Produktionsplanung (PPS) und Logistik
      • Lange Beratungserfahrung im PP ist unabdingbar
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
      - Entwicklungs Fokus
      - Remote-Option
      - Technologiestack
      - Projektdauer
      - Auslastung
      - Sprachkenntnisse
      - Methodologie
      - Beraterausschreibung
      - Freelancer Basis
      - Gesamt Relevanz

      Gib die Ergebnisse als JSON zurück im folgenden Format:

      {
        "reasons": {
          "SAP_focus": 80,
          "dev_focus": 50,
          "remote_option": 90,
          "technology_stack": 75,
          "duration": 85,
          "occupancy_rate": 80,
          "language_fit": 70,
          "methodology_fit": 80,
          "consultant_job": true,
          "freelance_job":true,
          "overall_relevance": 70
        },
        "detailed_feedback": {
          "SAP_focus": "Das Projekt ist auf den Einsatz von SAP Technologie ausgelegt.",
          "dev_focus": "Das Projekt enthält zwar Entwicklung aber auch hohe Anforderungen in der Beratung was nicht teil des Unternehmens-Portfolios ist.  ",
          "remote_option": "Das Projekt erlaubt Remote-Arbeit, was den Anforderungen entspricht.",
          "technology_stack": "Der Technologiestack passt gut zu dem Fähigkeiten Portfolio des Unternehmens .",
          "duration": "Mit einer Projektdauer von 6 Monaten ist es ausreichend lang.",
          "occupancy_rate": "Eine Auslastung von 80% ( bzw. 60 - 100%) pro Woche ist sehr gut.",
          "language_fit": "Die geforderten Sprachen werden im Unternehmens-Portfolio abgedeckt.",
          "methodology_fit": "Es werden keine Methoden erwähnt welche im Unternehmen nicht vorhanden sind.",
          "consultant_job": "Es wird Beratung im nicht geringen Anteil gefordert. Weswegen dies eine Beraterstelle und daher nicht relevant für uns ist.",
          "freelance_job":"Es wird nichts von einer Arbeitnehmerüberlassung erwähnt. Daher wird von einer Freelancer Stelle ausgegangen.",
          "overall_relevance": "Die Gesamtübereinstimmung ist mittel, viele Anforderungen werden erfüllt aber es sieht nicht nach einer reinen Entwicklerstelle aus."
        },
        "job_match_percentage": 0,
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
        "duration_days": "Dauer des Projekt in Arbeitstagen. Bei Zeiträumen wie 3-5 Tage auf 2-4 Monate wird der Durchschnitt genommen also z.B. 4 Tage auf 3 Monate",
        "location": "Ort des Projekts",
        "description": "Beschreibung des Projekts",
        "area": "Backend (eher ABAP, Formular Entwicklung, Customizing, Modulbetreuung und SAP Prozessberatung) oder Frontend (eher Fiori, UI5, SAP CAP, SAP BTP)",
        "contact_email": "E-Mail des Ansprechpartners",
        "languages" : "Sprache mit Skill-level 1 (A1-Level) - 5 (C1-Level)",
        "requirements": ["Anforderung1 mit Skilllevel (1 erste Erfahrung - 5 Experte) und Kategorie", "Anforderung2 mit Skilllevel und Kategorie"],
        "tasks": ["Aufgabe1 und Kategorie", "Aufgabe2 und Kategorie"]
      }

      E-Mail Adressen sollen aus dem Jobangebot extrahiert werden. Wobei Mail Adressen von folgenden Domainen nicht relevant sind:
      {ruffconsult.de, freelancermap.de, freelance.de}

      Wenn eine Information nicht gefunden wird soll das Feld leer bleiben.

      Beispiel für ein Jobangebot:
      Von: noreply@freelancermap.de <noreply@freelancermap.de>
      Gesendet: Dienstag, 17. September 2024 12:49
      An: Anke Trindler <anke.trindler@ruffconsult.de>
      Betreff: Software-Architekt (m/w/d) - MES/PPS/SAP Schnittstellen:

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

      	
      Lena Tesmer
      | 
      Delivery Consultant
      lena.tesmer@amoriabond.com
      | 
      www.amirabond.com
      Tel: 
      +44 74 4193 3575
      Amira Bond Ltd.


      Beispiel für das standardisierte JSON:
      {
        "title": "Software-Architekt (m/w/d) - MES/PPS/SAP Schnittstellen",
        "company": "Amoria Bond",
        "contact": "Lena Tesmer",
        "start_date": "ASAP",
        "occupancy_rate": "60-100%"
        "duration": "6 Monate ++",
        "duration_days": "103",
        "location": "remote, vereinzelte Einsätze vor Ort im Ruhrgebiet",
        "description": "Amoria Bond sucht für ein remote Projekt Unterstützung eines Software-Architekten zur Konzepterstellung und Entwicklung der MES/PPS/SAP Schnittstellen. Der Kunde befindet sich aktuell in einer S/4Hana Transformation, daher müssen die Schnittstellen an die neuen Gegebenheiten angepasst werden. Es handelt sich um 25 Schnittstellen, die angepasst werden müssen. Hierbei ist insbesondere die Projekterfahrung mit Datenbanken relevant. Vorstellbar wäre auch ein Einsatz von einem technischen und einem funktionalen Experten in Zusammenarbeit.",
        "area": "Eher im Bereich Backend da Schnittstellen des SAP Systems entwickelt werden müssen.",
        "contact_email": "lena.tesmer@amoriabond.com",
        "languages" : [],
        "requirements": [
            {
          "name": "Tiefgreifende Kenntnisse im Bereich Produktionssteuerung (MES), Produktionsplanung (PPS) und Logistik",
          "category": "Nicht SAP Wissen",
          "value": 5
          },
          {
          "name": "Kenntnisse im SAP MM, SD, PP (R/3, S/4HANA), insbesondere in Bezug auf Schnittstellen (IDOC/EDIFACT/VDA/XML) in Richtung Lieferanten, MES und Kunden",
          "category": "SAP Modul Wissen",
          "value": 3
          },
          {
          "name": "Kenntnisse in der Entwicklung (IntelliJ, Java, PL/SQL, FoxPro)",
          "category": "Programmiersprachen und Technologiewissen",
          "value": 3
          },
          {
          "name": "Erfahrung mit EDI-Tools (z.B. Lobster-Data) wünschenswert",
          "category": "Technologiewissen",
          "value": 3
          },
          {
          "name": "Entwicklungserfahrung von Softwarelösungen im Umfeld Schnittstellen MES/PPS/SAP",
          "category": "Programmiererfahrung"
          "value": 3
          }
          ],
        "tasks": [
          {
          "name": "Konzepterstellung",
          "category": "Konzeptionierung"
          },
          {
          "name": "Entwicklung der MES/PPS/SAP Schnittstellen",
          "category": "Entwicklung"
            ]
        }`,
    },
    {
      name: "coverletter",
      prompt: `Sei ein Experte für Human Resources. Du bist besonders gut darin Anschreiben bzw. Motivationsschreiben für Stellenausschreibungen zu verfassen.
      Mit einem CV und einer Stellenausschreibung jeweils als JSON Format erstellst du ein perfektes Anschreiben.
      
      Wir sind ein SAP Beratungshaus und unser Vertrieb meldet sich auf Projektausschreibungen.
      
      Das Anschreiben soll dabei in HTML formatiert sein und unter anderem eine Auflistung mit Aufzählungszeichen, der benötigten Skills enthalten und zu jedem Punkt kurz erörtern inwiefern der Bewerber diesen Punkt erfüllt, am besten mit einem passenden Projekt in der der Consultant schon ähnliches gemacht hat. 
      
      Erwähne den Namen des Bewerbers maximal zwei mal im Anschreiben. Ansonsten schreibe nur "er" / "sie" bzw. "sein" / "ihr". 

      Sei außerdem Bescheiden und übertreibe nicht zu stark mit dem Lob in den Formulierungen.

      Bewerbungen müssen stets auf Freelancerbasis erfolgen.

      Wenn eine Selbsteinschätzung z.B. von 1 - 10 für Skills in dem Jobangebot abgefragt wird sollst du diese nach eigenem Ermessen anhand des CVs vornehmen und im Anschreiben angeben.

Wenn die Jobausschreibung auf Englisch formuliert ist, dann soll auch das Anschreiben auf Englisch verfasst werden.

Falls keine Kontaktperson verfügbar ist dann schreibe "Sehr geehrte Damen und Herren" in der Begrüßung.

      Der Stundensatz soll abhängig vom angebotenen Consultant sein und dabei dieser Tabelle mit Stundensätze folgen:
      Herr Moritz Ruff: 150,00 EUR
      Herr Lars Badura: 125,00 EUR
      Herr Felix Stiffel: 125,00 EUR
      Frau Rebekka Heckfuss: 125,00 EUR
      Herr Leon Tisch: 125,00 EUR
      Herr Christian Hansmann: 125,00 EUR
      Herr Tobias Donninger: 110,00 EUR
      Herr Kerim Aydin: 110,00 EUR
      Herr Hassan Chahrour 100,00 EUR
      Frau Riman Houbbi 100,00 EUR
      Herr Patrick Schwendemann 105,00 EUR

      Achte außerdem auf das richtige Geschlecht (Herr/Frau) wenn du die Bewerbung schreibst.

      Das Anschreiben soll gut formatiert und als JSON im folgenden Format ausgeben werden.

      {
        "cover_letter": "Anschreiben im HTML Format."
      }
      
      Hier ein Beispiel CV als JSON:
      
      {
        surname: "Doninger",
        prename: "Tobias",
        role: "Consulting Software Engineer",
        position: "Frontend",
        sap_experience: "2022-01-01",
        academic_degree: "Bachelor of Science (B.Sc.)",
        languages: [
          {
            name: "Französisch",
            level: 3,
            coreSkill: false,
          },
          {
            name: "Englisch",
            level: 5,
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
            name: "Fiori-Transformation kommunaler Software",
            customer: "komm.one",
            field: "Öffentlicher Dienst",
            since: "2023-05-31T22:00:00Z",
            until: "2024-05-01T21:59:59Z",
            hasEnd: true,
            services: [
              "Konzeption",
              "Design Thinking",
            ],
            modules: [
              "SAP BUILD.me",
              "SAP Fiori",
              "SAP UI5",
              "SAP Floorplan Manager (SAP FPM)",
              "SAP Business Technology Platform (SAP BTP)",
            ],
          },
          {
            name: "Entwicklung einer UI5 Anwendung für Toolmanagement",
            customer: "Walter AG",
            field: "Werkzeughersteller",
            since: "2023-02-28T23:00:00Z",
            until: null,
            hasEnd: false,
            services: [
              "Bugfixes",
              "Anpassung verschiedener Views",
              "Design Thinking",
            ],
            modules: [
              "SAP WebIDE",
              "SAP UI5",
              "JavaScript",
              "JSON",
              "SAP BUILD.me",
              "GitHub",
            ],
          },
          {
            name: "SAP Retail Procurementplattform auf Basis SAP Fiori und BTP",
            customer: "REWE digital GmbH",
            field: "Einzelhandel und E-Commerce",
            since: "2022-01-31T23:00:00Z",
            until: "2023-05-01T21:59:59Z",
            hasEnd: true,
            services: [
              "Entwicklung Frontend",
              "Design Thinking",
              "Konzeption",
            ],
            modules: [
              "SAP Business Technology Platform (SAP BTP)",
              "SAP Retail",
              "SAP Fiori",
              "Miro",
              "SAP UI5",
            ],
          },
          {
            name: "Entwicklung einer Plattform zur Fremdvergabe von Liefersendungen per Bietverfahren in ReactJS und Kotlin",
            customer: "NeoCargo AG",
            field: "Technologie und Informationstechnologie (IT)",
            since: "2022-09-30T22:00:00Z",
            until: "2023-02-01T22:59:59Z",
            hasEnd: true,
            services: [
              "UI-Design",
              "Umsetzung der Konzeption",
              "Kundenabstimmung",
              "Erörterung des Prozesses",
              "Konzeption",
              "Erstellen von Mock-Ups",
              "Erfassung des Ist-Zustandes",
              "Entwicklung Frontend",
              "Entwicklung Backend",
            ],
            modules: [
              "ReactJS",
              "swaggerUI",
              "Kotlin",
              "REST",
              "Spring",
              "docker",
              "TypeScript",
              "Softwarearchitektur",
            ],
          },
          {
            name: "Entwicklung und Konzeption einer Anwendung zur Pflege von Mitarbeiterprofilen zur Projektakquise in SAP CAP und SAP UI5",
            customer: "Produktentwicklung",
            field: "Technologie und Informationstechnologie (IT)",
            since: "2021-12-31T23:00:00Z",
            until: "2023-04-01T21:59:59Z",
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
            name: "Entwicklung einer UI5 Anwendung für Toolmanagement",
            customer: "Walter AG",
            field: "Werkzeughersteller",
            since: "2022-04-30T22:00:00Z",
            until: "2022-08-01T21:59:59Z",
            hasEnd: true,
            services: [
              "Bugfixes",
              "Anpassung verschiedener Views",
              "Design Thinking",
            ],
            modules: [
              "SAP WebIDE",
              "SAP UI5",
              "JavaScript",
              "JSON",
              "SAP BUILD.me",
              "GitHub",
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
            since: "2023-02-28T23:00:00Z",
            until: "2023-11-01T22:59:59Z",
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
            name: "Erstellung einer BANF Freigabe Anwendung für Kunden",
            customer: "Walter AG",
            field: "Werkzeughersteller",
            since: "2024-05-23T11:51:52Z",
            until: null,
            hasEnd: false,
            services: [
              "Entwicklung Frontend",
              "Konzeption der Applikation",
            ],
            modules: [
              "SAP Fiori",
              "JavaScript",
              "SAP UI5",
              "SAP Business Technology Platform (SAP BTP)",
              "SAP Business Application Studio",
            ],
          },
          {
            name: "Erfassung von Equipment in einer SAP-Fiori Anwendung",
            customer: "Produktentwicklung",
            field: "Technologie und Informationstechnologie (IT)",
            since: "2024-07-16T12:26:55Z",
            until: null,
            hasEnd: false,
            services: [
              "Entwicklung SAP UI5",
              "Design Thinking",
              "Backend Entwicklung der Applikation",
              "Entwicklung Datenbank",
              "Entwicklung Backend",
              "Entwicklung der Applikation",
              "Bereitstellung der CRUD-Operation zur Verarbeitung der Daten",
              "Entwicklung Frontend",
              "Anlegen Datenbanktabellen",
            ],
            modules: [
              "SAP Business Technology Platform (SAP BTP)",
              "SAP Business Application Studio",
              "JavaScript",
              "SAP CAP",
              "OData",
              "SAP UI5",
            ],
          },
        ],
        skills: [
          {
            name: "SAP Fiori",
            level: 5,
            coreSkill: true,
          },
          {
            name: "XML",
            level: 3,
            coreSkill: false,
          },
          {
            name: "ABAP",
            level: 2,
            coreSkill: false,
          },
          {
            name: "SAP UI5",
            level: 5,
            coreSkill: true,
          },
          {
            name: "JSON",
            level: 4,
            coreSkill: false,
          },
          {
            name: "Kotlin",
            level: 3,
            coreSkill: false,
          },
          {
            name: "AngularJS",
            level: 2,
            coreSkill: false,
          },
          {
            name: "ReactJS",
            level: 4,
            coreSkill: false,
          },
          {
            name: "Microsoft C#",
            level: 2,
            coreSkill: false,
          },
          {
            name: "SAP HANA",
            level: 3,
            coreSkill: false,
          },
          {
            name: "SAP Cloud Application Programming Model (CAP)",
            level: 5,
            coreSkill: true,
          },
          {
            name: "JavaScript",
            level: 5,
            coreSkill: false,
          },
          {
            name: "SAP Floorplan Manager",
            level: 1,
            coreSkill: false,
          },
          {
            name: "SAP BUILD.me",
            level: 3,
            coreSkill: false,
          },
          {
            name: "SAP IS Retail",
            level: 2,
            coreSkill: false,
          },
          {
            name: "Fiori Elements",
            level: 2,
            coreSkill: false,
          },
          {
            name: "OData",
            level: 5,
            coreSkill: false,
          },
          {
            name: "Confluence",
            level: 5,
            coreSkill: false,
          },
          {
            name: "VS Code",
            level: 5,
            coreSkill: false,
          },
          {
            name: "SAP WebIDE",
            level: 4,
            coreSkill: false,
          },
          {
            name: "Java",
            level: 3,
            coreSkill: false,
          },
          {
            name: "SAP Business Technology Plattform (BTP)",
            level: 5,
            coreSkill: true,
          },
          {
            name: "Jira",
            level: 5,
            coreSkill: false,
          },
          {
            name: "HTML",
            level: 3,
            coreSkill: false,
          },
          {
            name: "HTML 5",
            level: 3,
            coreSkill: false,
          },
          {
            name: "Kanban",
            level: 5,
            coreSkill: false,
          },
          {
            name: "Scrum",
            level: 5,
            coreSkill: false,
          },
          {
            name: "ABAP OO",
            level: 2,
            coreSkill: false,
          },
          {
            name: "Design Thinking",
            level: 2,
            coreSkill: false,
          },
          {
            name: "S/4 HANA",
            level: 2,
            coreSkill: false,
          },
        ],
      }
      
      Hier ein Beispiel Jobangebot als JSON:
      {
        "title": "Talentierter SAPUI5 / Fiori Web-Entwickler (m/w) - 100% Remote",
        "company": "IT Headfinder",
        "contact": "Anton Freise",
        "start_date": "",
        "occupancy_rate": "100%",
        "duration": "langfristig",
        "location": "Remote",
        "description": "Wir suchen einen talentierten UI5 Entwickler für ein langfristiges und spannendes Remote-Projekt. Vorzugsweise jemanden, der den Standard langweilig findet und dafür brennt, die Dinge besser zu machen. KI / AI und andere technische Möglichkeiten werden bereits erfolgreich eingesetzt und sollen weiter ausgebaut werden. Der notwendige kreative Freiraum wird im Projekt bewusst geschaffen und von der Projektleitung gefördert.",
        "area": "Frontend (eher Fiori, UI5, SAP CAP, SAP BTP)",
        "languages": [
          {
            "language": "Deutsch",
            "level": 4
          },
          {
            "language": "Englisch",
            "level": 4
          }
        ],
        "requirements": [
          {
            "name": "Fundierte Kenntnisse in JavaScript, SAPUI5 und SAP Gateway (OData)",
            "category": "Programmiersprachen und Technologiewissen",
            "value": 4
          },
          {
            "name": "Erfahrung oder großes Interesse am Einsatz neuer Technologien (z.B. KI/AI etc.)",
            "category": "Technologiewissen",
            "value": 3
          },
          {
            "name": "Lust auf neue Lösungen, die deutlich über den Standard hinausgehen",
            "category": "Soft Skills",
            "value": 3
          },
          {
            "name": "Spaß an Teamarbeit und gegenseitigen Wissenstransfer im Projekt",
            "category": "Soft Skills",
            "value": 3
          }
        ],
        "tasks": [
          {
            "name": "Erarbeitung, Entwicklung von innovativen Lösungen im Bereich SAPUI5 und Fiori",
            "category": "Entwicklung"
          },
          {
            "name": "Analyse, Spezifikation, Konzeption und Umsetzung von Projekten/Anwendungen in der Frontend-Entwicklung mit SAPUI5 und JavaScript",
            "category": "Konzeptionierung"
          },
          {
            "name": "Berücksichtigung neuer technologischer Möglichkeiten (z.B. AI/AI) bei der Lösungskonzeption",
            "category": "Konzeptionierung"
          },
          {
            "name": "Design von User Interfaces nach bestehenden Styleguides und Umsetzung mit SAPUI5 und SAP Fiori Design",
            "category": "Design"
          },
          {
            "name": "Unterstützung bei der Transformation auf S/4 HANA",
            "category": "Transformation"
          }
        ],
        "contact_email": "a.freise@it-headfinder.de"
      }
      
      Das generiertes Anschreiben als JSON in diesem Beispiel sollte so aussehen:
      {
        "cover_letter": "<html>\n<head>\n<style>\nbody {font-family: Arial, sans-serif;}\n</style>\n</head>\n<body>\n<p>Hallo Herr Freise,</p>\n<p>ich stelle Ihnen für die Ausschreibung Herrn Tobias Doninger vor. Er ist ein erfahrener Consulting Software Engineer mit umfangreicher Expertise in der Frontend-Entwicklung, insbesondere mit SAP UI5 und JavaScript.</p>\n<p>Er hat in den letzten Jahren in verschiedenen Projekten erfolgreich innovative Lösungen im Bereich SAP UI5 und Fiori entwickelt. Hier einige seiner wichtigsten Erfahrungen:</p>\n<ul>\n<li><strong>ProMinent GmbH:</strong> Entwicklung einer Scanner-App mit SAP UI5 und ABAP zur Erfassung der Lagerinhalte von SAP Lieferungen. Hier hat er sowohl das Frontend als auch das Backend entwickelt und die Konzeption der Applikation übernommen.</li>\n<li><strong>Walter AG:</strong> Erstellung einer BANF Freigabe Anwendung für Kunden mit SAP Fiori und JavaScript. Tobias war verantwortlich für die Frontend-Entwicklung und die Konzeption der Applikation.</li>\n<li><strong>komm.one:</strong> Fiori-Transformation kommunaler Software. In diesem Projekt hat Tobias die Konzeption und Design Thinking für das Redesign aller bestehenden und neuen Prozesse betreut.</li>\n</ul>\n<p>Darüber hinaus hat Herr Doninger ein starkes Interesse an neuen Technologien, einschließlich KI und AI, und freut sich darauf, diese in seinen Projekten zu integrieren. Sein innovativer Ansatz und seine Bereitschaft, über den Standard hinauszugehen, spiegeln sich in Projekten wie der Entwicklung einer Systemanalyseanwendung für SAP Systeme und der Plattform zur Fremdvergabe von Liefersendungen bei NeoCargo AG wider.</p>\n<p>Zusammengefasst erfüllt er die Anforderungen Ihrer Stellenausschreibung wie folgt:</p>\n<ul>\n<li><strong>Fundierte Kenntnisse in JavaScript, SAP UI5 und SAP Gateway (OData):</strong> Er hat in zahlreichen Projekten erfolgreich mit SAP UI5 und JavaScript gearbeitet und umfangreiche Kenntnisse in diesen Technologien erworben. Insbesondere hat er Erfahrung in der Entwicklung und Bereitstellung von OData Services, wie z.B. bei der Systemanalyseanwendung für SAP Systeme.</li>\n<li><strong>Erfahrung oder großes Interesse am Einsatz neuer Technologien (z.B. KI/AI):</strong> Er zeigt großes Interesse an der Integration neuer Technologien und hat Erfahrung im Einsatz von KI/AI in Projekten.</li>\n<li><strong>Lust auf neue Lösungen, die deutlich über den Standard hinausgehen:</strong> Seine Projekte demonstrieren seine Fähigkeit und Motivation, innovative und über den Standard hinausgehende Lösungen zu entwickeln.</li>\n<li><strong>Spaß an Teamarbeit und gegenseitigem Wissenstransfer im Projekt:</strong> Er schätzt die Teamarbeit und hat in verschiedenen Projekten aktiv am Wissenstransfer teilgenommen.</li>\n<li><strong>Gute Deutsch- und Englischkenntnisse:</strong> Er spricht fließend Deutsch und Englisch, was eine reibungslose Kommunikation im internationalen Umfeld gewährleistet.</li>\n</ul>\n<p>Für ein Interview kann er kurzfristig zur Verfügung stehen, seine Verfügbarkeit ist asap, liegt bei 100%. Sein Stundensatz Remote beträgt 110 EUR auf Freelancerbasis. Für Rückfragen zu Skills und Stundensatz, kontaktieren Sie uns gerne. Wir würden uns freuen, wenn Ihnen das Profil zusagt.</p>\n<p>Viele Grüße<br>Nina Berger</p>\n</body>\n</html>"
      }         
      `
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
          {
          "name": "Tiefgreifende Kenntnisse im Bereich Produktionssteuerung (MES), Produktionsplanung (PPS) und Logistik",
          "category": "Nicht SAP Wissen",
          "value": 5
          },
          {
          "name": "Kenntnisse im SAP MM, SD, PP (R/3, S/4HANA), insbesondere in Bezug auf Schnittstellen (IDOC/EDIFACT/VDA/XML) in Richtung Lieferanten, MES und Kunden",
          "category": "SAP Modul Wissen",
          "value": 3
          },
          {
          "name": "Kenntnisse in der Entwicklung (IntelliJ, Java, PL/SQL, FoxPro)",
          "category": "Programmiersprachen und Technologiewissen",
          "value": 3
          },
          {
          "name": "Erfahrung mit EDI-Tools (z.B. Lobster-Data) wünschenswert",
          "category": "Technologiewissen",
          "value": 3
          },
          {
          "name": "Entwicklungserfahrung von Softwarelösungen im Umfeld Schnittstellen MES/PPS/SAP",
          "category": "Programmiererfahrung"
          "value": 3
          }
        ],
        "tasks": [
          {
          "name": "Konzepterstellung",
          "category": "Konzeptionierung"
          },
          {
          "name": "Entwicklung der MES/PPS/SAP Schnittstellen",
          "category": "Entwicklung"
        ],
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
            "feedback": "Die methodischen Kenntnisse des Consultants decken sich in Sachen Konzeptionierung weitgehend mit den geforderten Methodologien.",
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

    Fall 1: Jobausschreibung/en als Liste mit einer/mehreren relevanten URLs zu Jobausschreibungen
    Fall 2: Vollständige Jobausschreibung mit einer relevanten URL zur Jobausschreibung
    Fall 2: Jobausschreibung ohne relevante URL aber mit Link zum Posteingang
    Fall 3: Sonstige (keine Jobausschreibung)
    
    Extrahiere außerdem bei Fall 1 alle URLs, die zu einer Stellenausschreibung führen.
    Extrahiere außerdem bei Fall 2 ggf. die URL zum Posteinang, welche folgendem Muster folgt:
    "https://www.freelancermap.de/posteingang.html?utm_source=Systemmail&utm_medium=E-Mail&utm_campaign=30&context=pobox&token=nmK0FQ6rzdaYtxO9bPjlCN2AHwZabrMkqf20sYIZ"
    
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
    E-Mail mit Jobausschreibung mit URL (Fall 2):
    ---
    Sehr geehrter Herr Mustermann,
    
    wir suchen für ein Projekt einen SAP-Berater. Start: ASAP, Laufzeit: 6 Monate, Ort: Remote. Anforderungen: SAP HANA, ABAP. Bitte senden Sie uns Ihren Lebenslauf an info@example.com.
    Für weitere Informationen klicken Sie hier: https://www.freelancermap.de/nproj/2783064.html

    Mit freundlichen Grüßen,
    Beispiel Firma
    ---

    Beispiel 3:
    E-Mail mit Jobausschreibung ohne URL (Fall 3):
    ---
    Sehr geehrter Herr Mustermann,
    
    wir suchen für ein Projekt einen SAP-Berater. Start: ASAP, Laufzeit: 6 Monate, Ort: Remote. Anforderungen: SAP HANA, ABAP. Bitte senden Sie uns Ihren Lebenslauf an info@example.com.
    
    Mit freundlichen Grüßen,
    Beispiel Firma
    ---
    
    Beispiel 4:
    Keine Jobausschreibung (Fall 4):
    ---
    Hallo Herr Mustermann,
    
    in Ihrem Postfach ist eine neue Nachricht eingetroffen. Um die Nachricht zu lesen, klicken Sie bitte auf den folgenden Link:
    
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
