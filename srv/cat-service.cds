using {sap.capire.employeeprofile as my} from '../db/schema';
 
service EmployeeProfileService @(path : 'browse') {
    entity Employee as projection on my.Employee;
    entity Project as projection on my.Project;
    entity Employee_Project as projection on my.Employee_Project;
    entity Skill as projection on my.Skill;
    entity Employee_Skill       as projection on my.Employee_Skill;
    entity Project_Skill        as projection on my.Project_Skill;
    entity Position  as projection on my.Position;
    entity Customer as projection on my.Customer;
    entity Field as projection on my.Field;
    entity SkillCategory as projection on my.SkillCategory;
    entity Employee_File as projection on my.Employee_File;
    entity Service as projection on my.Service;
    entity Module  as projection on my.Module;
    entity Project_Module       as projection on my.Project_Module;
    entity Project_Service      as projection on my.Project_Service;

    entity History               as projection on my.History;
    entity Exchange as projection on my.Exchange;
    entity Employee_Exchange as projection on my.Employee_Exchange;
    entity Role as projection on my.Role;
 
    entity File as projection on my.File;
 
    entity GuestUser as projection on my.GuestUser
 
    entity Employee_GuestUser as projection on my.Employee_GuestUser;
 
    view Employee_Field as
        select distinct
            key employee,
            key field.name as field
        from my.Employee_Project
        join my.Employee as e
            on e.ID = employee.ID
        join my.Project as p
            on p.ID = project.ID
        join my.Customer as c
            on c.ID = customer.ID
        join my.Field as f
            on f.ID = field.ID;
 
 
    action getEmployeeProfiles() returns String;
}