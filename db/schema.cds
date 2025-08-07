using {
    managed,
    sap
} from '@sap/cds/common';

namespace sap.capire.employeeprofile;

entity Employee : managed {
    key ID               : UUID;
        prename          : String;
        surname          : String;
        role             : String;
        sap_experience   : Date;
        academic_degree  : String;
        availabilityTime : Int16 @assert.range: [
            0,
            100
        ] default 80;
        picture          : Association to one File;
        certificates     : Association to many Employee_File
                               on certificates.employee = $self;
        position         : Association to one Position;
        skills           : Association to many Employee_Skill
                               on skills.employee = $self;
        projects         : Association to many Employee_Project
                               on projects.employee = $self;
        history          : Association to many History
                               on history.genericID = $self.ID;
}

entity Project : managed {
    key ID                : UUID;
        name              : String;
        hasEnd            : Boolean default false;
        descriptionShort  : String;
        descriptionLong   : String;
        successStoryTitle : String;
        successStoryLink  : String @assert.format: '(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)';
        providedService   : Association to many Project_Service
                                on providedService.project = $self;
        modules           : Association to many Project_Module
                                on modules.project = $self;
        customer          : Association to Customer;
        involved          : Association to many Employee_Project
                                on involved.project = $self;
        history           : Association to many History
                                on history.genericID = $self.ID;
}

entity Skill : managed {
    key ID        : UUID;
        name      : String;
        category  : Association to SkillCategory;
        employees : Association to many Employee_Skill
                        on employees.skill = $self;
}

entity Customer {
    key ID    : UUID;
        name  : String;
        field : Association to Field;
        file  : Association to one File;
}

entity Position {
    key ID   : UUID;
        name : String;
}

entity File {
    key ID        : UUID;

        @Core.MediaType  : mediaType
        file      : LargeBinary;

        @Core.IsMediaType: true
        mediaType : String;
        fileName  : String;
        size      : Integer;
        url       : String;
        favorized : Boolean default false;
}

entity SkillCategory {
    key ID   : UUID;
        name : String;
}

entity Service {
    key ID       : UUID;
        name     : String;
        projects : Association to many Project_Service
                       on projects.service = $self;
}

entity Module {
    key ID       : UUID;
        name     : String;
        projects : Association to many Project_Module
                       on projects.module = $self;
}

entity Field {
    key ID   : UUID;
        name : String;
}

entity Employee_Skill : managed {
    key employee : Association to Employee;
    key skill    : Association to Skill;
        value    : Integer @assert.range: [
            1,
            5
        ] default 1;
        isFocus  : Boolean default false;
}

entity Employee_Project {
    key ID        : UUID;
        employee  : Association to Employee;
        project   : Association to Project;
        since     : DateTime default $now;
        until     : DateTime;
        hasEnd    : Boolean default false;
        favorized : Boolean default false;
}

entity Employee_File {
    key employee  : Association to Employee;
    key file      : Association to File;
        favorized : Boolean default false;
}

entity Project_Service {
    key project : Association to Project;
    key service : Association to Service;
}

entity Project_Module {
    key project : Association to Project;
    key module  : Association to Module;
}

entity Role : managed {
    key ID   : UUID;
        name : String;
}

entity History : managed {
    key ID                : UUID;
        genericID         : UUID;
        description       : String;
        oldValue          : String;
        newValue          : String;
        entityName        : String;
        section           : String;
        parentEntityName  : String;
        parentEntityValue : String;
}
