export function mapStudentToInformation(data) {
    return {
        generalInfo: {
            firstName: data.firstName ?? "",
            lastName: data.lastName ?? "",
            email: data.email ?? "",
            birthday: data.birthday ?? null,
            gender: data.gender ?? null,
            phoneNumber: data.phoneNumber ?? "",
            note: data.note ?? ""
        },
        address: {
            street: data.street ?? "",
            city: data.city ?? "",
            zip: data.zip ?? 0,
            homeCity: data.homeCity ?? "",
            homeCityAddress: data.homeCityAddress ?? "",
            homeCityZip: data.homeCityZip ?? 0
        },
        transport: {
            hasCar: data.hasCar ?? false,
            transportRange: data.transportRange ?? 0,
        },
        education: {
            id: data.id ?? null,
            nameOfEducation: data.nameOfEducation ?? "",
            semester: data.semester ?? 0,
            currentEducation: null // backend doesn’t provide this
        }
    };
}