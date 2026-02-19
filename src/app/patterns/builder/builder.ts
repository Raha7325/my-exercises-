
class Passenger {
  name?: string;
  nationality?: string;
  passportId?: string;
}

export class PassengerBuilder {
    private passenger: Passenger;

    constructor() {
        this.passenger = new Passenger()
    }

    setName(name: string) {
        this.passenger.name = name
        return this
    }

    setNationality(nationality: string) {
        this.passenger.nationality = nationality
        return this
    }

    setPassport(passportId: string) {
        this.passenger.passportId = passportId
        return this
    }

    build() {
        return this.passenger
    }
}