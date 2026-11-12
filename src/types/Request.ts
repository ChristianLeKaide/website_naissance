// Correspond à la forme des données de la collection "requests" dans bouchon/db.json
export type Request = {
    _id: string;
    declarationNumber: string;
    birthCertificateNumber: string;
    status: string;
    declarationType: string;
    declarationDate: string;
    child: {
        firstName: string;
        middleName?: string;
        lastName: string;
        gender: string;
        birthDate: string;
        birthTime: string;
        birthPlace: {
            type: string;
            name: string;
            city: string;
            country: string;
        };
    };
    father: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
    };
    mother: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
    };
};
