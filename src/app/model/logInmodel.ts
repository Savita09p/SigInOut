
export interface LogInModel{
    UserName: string;
    Password:string
}

export interface user{
    id: string;
    Password:string;
    name:string;
    role:string;
}

export interface Role{
    value : string;
    viewValue : string;
}