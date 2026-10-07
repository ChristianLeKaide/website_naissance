import type { Child } from "./Child";
import type {Profile} from "./Profile";

export type Declaration = {
    _id?: string;
    declarationNumber?: string;
    picture?: string;
    status: string;
    comments?: string;
    declarationDate: string;
    father: Profile;
    mother: Profile;
    child: Child;
};