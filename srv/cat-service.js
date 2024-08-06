const cds = require('@sap/cds');
const { getEmployeeProfiles } = require('./hana-service');

module.exports = cds.service.impl(async function () {
    const db = await cds.connect.to('db');
    const { Employee, Employee_Project, Employee_Skill, Project, Project_Module, Project_Service, Project_Skill } = db.entities;

    // Überprüfen der Reflektion der Entitäten
    if (!Employee || !Employee_Project || !Employee_Skill || !Project || !Project_Module || !Project_Service || !Project_Skill) {
        console.error('Entitäten konnten nicht geladen werden. Bitte prüfen Sie Ihre CDS-Modelldefinitionen.');
    } else {
        console.log('Alle Entitäten wurden erfolgreich geladen.');
    }

    // Implementierung der Action 'getEmployeeProfiles'
    this.on('getEmployeeProfiles', async req => {
        // Alle Mitarbeiterprofile abrufen
        const employees = await db.run(SELECT.from(Employee));

        if (!employees || employees.length === 0) {
            console.log('No employees found');
            return [];
        }

        // Funktion zur JSON-Erstellung für jeden Mitarbeiter
        const generateEmployeeJSON = async (employee) => {
            console.log(`Fetching data for employee ID: ${employee.ID}`);

            const empPro = await db.run(
                SELECT.from(Employee_Project)
                    .columns(
                        "project.ID as projectID",
                        "project.name as projectname",
                        "project.descriptionLong as description",
                        "project.customer.name as customer",
                        "project.customer.field.name as field",
                        "since",
                        "until",
                        "hasEnd"
                    )
                    .where({ employee_ID: employee.ID })
            );

            if (!empPro || empPro.length === 0) {
                console.log(`No projects found for employee ID: ${employee.ID}`);
            }

            const empSki = await db.run(
                SELECT.from(Employee_Skill)
                    .columns(
                        "skill.name as name",
                        "value",
                        "skill.category.name as category",
                        "isFocus"
                    )
                    .where({ employee_ID: employee.ID })
            );

            if (!empSki || empSki.length === 0) {
                console.log(`No skills found for employee ID: ${employee.ID}`);
            }

            let empJson = {
                employee: {
                    surname: employee.surname,
                    prename: employee.prename,
                    role: employee.role,
                    position: employee.position,
                    sap_experience: employee.sap_experience,
                    academic_degree: employee.academic_degree,
                    languages: [],
                    projects: [],
                    skills: []
                }
            };

            for (let i = 0; i < empPro.length; i++) {
                let element = empPro[i];
                let project = {
                    name: element.projectname,
                    customer: element.customer,
                    field: element.field,
                    since: element.since,
                    until: element.until,
                    hasEnd: element.hasEnd,
                    description: element.description,
                    skills: [],
                    services: [],
                    modules: []
                };

                const proMod = await db.run(
                    SELECT.from(Project_Module)
                        .columns("module.name as name")
                        .where({ project_ID: element.projectID })
                );

                if (proMod && proMod.length > 0) {
                    project.modules.push(...proMod);
                } else {
                    console.log(`No modules found for project ID: ${element.projectID}`);
                }

                const proSer = await db.run(
                    SELECT.from(Project_Service)
                        .columns("service.name as name")
                        .where({ project_ID: element.projectID })
                );

                if (proSer && proSer.length > 0) {
                    project.services.push(...proSer);
                } else {
                    console.log(`No services found for project ID: ${element.projectID}`);
                }

                const proSki = await db.run(
                    SELECT.from(Project_Skill)
                        .columns("skill.name as name", "skill.category.name as category")
                        .where({ project_ID: element.projectID })
                );

                if (proSki && proSki.length > 0) {
                    project.skills.push(...proSki);
                } else {
                    console.log(`No skills found for project ID: ${element.projectID}`);
                }

                empJson.employee.projects.push(project);
            }

            empSki.map((element) => {
                return {
                    name: element.name,
                    value: element.value,
                    category: element.category,
                    isFocus: element.isFocus,
                };
            }).forEach((element) => {
                if (element.category === "Sprachen") {
                    empJson.employee.languages.push(element);
                } else {
                    empJson.employee.skills.push(element);
                }
            });

            return empJson;
        };

        // JSON für alle Mitarbeiter generieren
        const employeeProfiles = await Promise.all(employees.map(employee => generateEmployeeJSON(employee)));
        console.log('Employee profiles fetched:', employeeProfiles);
        return employeeProfiles;

    });
});
