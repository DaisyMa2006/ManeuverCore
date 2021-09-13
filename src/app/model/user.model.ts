import { Deserializable } from './deserializable'

export class UserModel extends Deserializable {
    id: string;
    user: string = "";
    name: string = "";
    roles: string[] = [];
    company: string = "";
    token_expired: number;
    nbf: number;
}