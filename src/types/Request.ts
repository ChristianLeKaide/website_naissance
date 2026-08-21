import type {Company} from "./Company";
import type {Profile} from "./profile";

export type Request = {
    _id: string;
    declarationNumber: string;
    dateDeclaration: string;
    childName: string;
    dateBirth: string;
    status: string;
    comments: string;
    birthPlace: Company;
    father: Profile;
    mother: Profile;
    child: Profile;
};