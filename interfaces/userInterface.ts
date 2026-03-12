export interface IUser{
    firstName:string,
    lastName:string,
    email:string,
    phone:string,
    address:{
        line1?:string|number,
        line2?:string,
        line3?:string,
        pincode:string
    }
}

