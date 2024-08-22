using {
    managed,
    sap
} from '@sap/cds/common';

namespace sap.capire.employeeprofile;

entity Employee : managed {
    key ID              : UUID;
        prename         : String;
        surname         : String;
        role            : String;
        availabilityTime: Int16 @assert.range : [
            0,
            100
        ] default 80;
        sap_experience  : Date;
        academic_degree : String;
        picture         : Association to one File;
        certificates    : Association to many Employee_File
                              on certificates.employee = $self;
        position        : Association to one Position;
        skills          : Association to many Employee_Skill
                              on skills.employee = $self;
        projects        : Association to many Employee_Project
                              on projects.employee = $self;
        history         : Association to many History
                              on history.genericID = $self.ID;
        exchanges       : Association to many Employee_Exchange
                              on exchanges.employee = $self;
        isChanged       : Boolean default false;
        changes         : Integer default 0;
        sharedEmails    : Association to many Employee_GuestUser on sharedEmails.profile = $self;
}

entity Project : managed {
    key ID                : UUID;
        name              : String;
        hasEnd            : Boolean default false;
        descriptionShort  : String;
        descriptionLong   : String;
        successStoryTitle : String;
        successStoryLink  : String @assert.format : '(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)';
        providedService   : Association to many Project_Service
                                on providedService.project = $self;
        modules           : Association to many Project_Module
                                on modules.project = $self;
        customer          : Association to Customer;
        involved          : Association to many Employee_Project
                                on involved.project = $self;
        skills            : Association to many Project_Skill
                                on skills.project = $self;
        history           : Association to many History
                                on history.genericID = $self.ID;
        isChanged         : Boolean default false;
        changes           : Integer default 0;
}

entity Skill : managed {
    key ID       : UUID;
        name     : String;
        category : Association to SkillCategory;
}

entity Customer {
    key ID         : UUID;
        name       : String;
        field      : Association to Field;
        file       : Association to one File;
}

entity Position {
    key ID      : UUID;
        name    : String;
}

entity File {
    key ID: UUID;
    @Core.MediaType   : mediaType
    file      : LargeBinary;
    @Core.IsMediaType : true
    mediaType : String;
    fileName  : String;
    size      : Integer;
    url       : String;
    favorized : Boolean default false;
}

entity SkillCategory {
    key ID       : UUID;
        name     : String;
}

entity Service {
    key ID       : UUID;
        name     : String;
}

entity Module {
    key ID       : UUID;
        name     : String;
}

entity Field {
    key ID       : UUID;
        name     : String;
}

entity Employee_Skill : managed {
    key employee : Association to Employee;
    key skill    : Association to Skill;
        value    : Integer @assert.range : [
            1,
            5
        ] default 1;
        isFocus  : Boolean default false;
        isChanged: Boolean;
}

entity Project_Skill : managed {
    key skill   : Association to Skill;
    key project : Association to Project;
    isChanged   : Boolean default true;
}

entity Employee_Project {
    key ID       : UUID;
        employee : Association to Employee;
        project  : Association to Project;
        since    : DateTime default $now;
        until    : DateTime;
        hasEnd   : Boolean default false;
        favorized: Boolean default false;
        isChanged: Boolean default true;
}

entity Employee_File {
    key employee    : Association to Employee;
    key file        : Association to File;
    isChanged       : Boolean default true;
    favorized       : Boolean default false;
}

entity Project_Service {
    key project : Association to Project;
    key service : Association to Service;
    isChanged   : Boolean default true;
}

entity Project_Module {
    key project : Association to Project;
    key module  : Association to Module;
    isChanged   : Boolean default true;
}

entity GuestUser {
    key ID            : UUID;
        email         : String;
        sharedProfiles: Association to one Employee_GuestUser on sharedProfiles.guest = $self;
}

entity Employee_GuestUser {
    key ID      : UUID;
        profile : Association to one Employee;
        guest   : Association to one GuestUser;
        endDate : DateTime;
        visits  : Integer default 0;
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
        synced            : Boolean;
        parentEntityName  : String;
        parentEntityValue : String;
}

entity Exchange {
    key ID   : UUID;
    name     : String;
    url      : String @assert.format : '(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)';
}

entity Employee_Exchange {
    key ID   : UUID;
    employee : Association to Employee;
    exchange : Association to Exchange;
    synced   : Boolean default false;
}