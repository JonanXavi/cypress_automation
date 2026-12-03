import { generateBookingData } from './testdata';

export function createBooking() {
    const bookingData = generateBookingData();
    const body = {
        firstname: bookingData.firstName,
        lastname: bookingData.lastName,
        totalprice: bookingData.totalPrice,
        depositpaid: bookingData.depositPaid,
        bookingdates: {
            checkin: bookingData.bookingDates.checkin,
            checkout: bookingData.bookingDates.checkout,
        },
        additionalneeds: bookingData.additionalNeeds,
    };

    return cy
        .api({
            method: 'POST',
            url: '/booking',
            body,
            headers: {
                'Content-Type': 'application/json',
            },
        })
        .then((response) => ({
            bookingId: response.body?.bookingid,
            body,
            response,
        }));
}
