

const getPrompt = (name) => {
let aPrompts=[
    {
    name: "rate",
    prompt: `Beurteile jede Stelle die du vom User erhaltest unter folgenden Kriterien:

    Wir sind ein SAP Beratungshaus mit Schwerpunkt auf SAP Entwicklung.  
    Sowohl ABAP Entwicklung als auch UI5, CAP und anderer Entwicklung auf der BTP werden angeboten.
    Remote Jobs werden bevorzugt. 
    Das Aufgabengebiet sollte sich nicht zu sehr von dem angebotenen Portfolio unterscheiden.
    
    Das Ergebnis soll auf einer Skala von 0-100% angegeben werden.
    Die Antwort MUSS in JSON formatiert sein!
    
    Beispiel:
    {"job_match_percentage": 35,"reasons": {"SAP_focus": 40,"remote_option": 20,"technology_stack": 30,"project_management_and_leadership": 50}}`,
    },
    {
        name: "format",
        prompt: `Standardisiere das folgende Jobangebot in ein JSON-Format, das die folgenden Felder enthält:
        {
          "title": "Titel des Jobangebots",
          "start_date": "Startdatum",
          "duration": "Dauer des Projekts",
          "location": "Ort des Projekts",
          "description": "Beschreibung des Projekts",
          "requirements": ["Anforderung1", "Anforderung2"],
          "tasks": ["Aufgabe1", "Aufgabe2"],
          "contact_email": "E-Mail des Ansprechpartners"
        }
        `,
    },
    {
      name: "match",
      prompt: `Der Benutzer übergibt jeweils eine Stellenausschreibung und einen CV. 
      Vergleiche diese und gebe eine prozentuale Eignung des CVs für die jeweilige Stellenausschreibung an. 
      Die Skills im CV sind bewertet mit 1 (sehr wenig ausgeprägt) und 5 (sehr ausgeprägt). 
      Gebe nur das Ergebnis zurück. Gebe das Ergebnis als JSON zurück.`
    }]
    return aPrompts.find(element => element.name == name).prompt
  
};

module.exports = { getPrompt };
