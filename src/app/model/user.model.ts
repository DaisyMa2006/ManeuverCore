import {Deserializable} from '../model/deserializable'

export class UserModel extends Deserializable{
    user: string;
    name: string;
    roles: string[];
    company: string;
}
