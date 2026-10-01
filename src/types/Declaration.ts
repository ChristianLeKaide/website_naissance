import type {Company} from "./Company";
import type {Profile} from "./Profile";

export type Declaration = {
    _id: string;
    declarationNumber: string;
    dateDeclaration: string;
    childName: string;
    dateBirth: string;
    status: string;
    comments: string;
    declarationDate: string;
    birthPlace: Company;
    father: Profile;
    mother: Profile;
    child: Profile;
};