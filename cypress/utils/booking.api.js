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

export function updateBooking(bookingId, originalBooking, authToken) {
    const changes = {
        firstname: `${originalBooking.firstname} Updated`,
        lastname: `${originalBooking.lastname} Updated`,
        additionalneeds: `${originalBooking.additionalneeds} and Lunch`,
    };

    return cy
        .api({
            method: 'PATCH',
            url: `/booking/${bookingId}`,
            body: changes,
            headers: {
                'Content-Type': 'application/json',
                Cookie: `token=${authToken}`,
            },
        })
        .then((response) => ({ response, changes, expectedBooking: { ...originalBooking, ...changes } }));
}

export function getBooking(bookingId) {
    return cy.api({ method: 'GET', url: `/booking/${bookingId}`, failOnStatusCode: false });
}

export function deleteBooking(bookingId, authToken) {
    return cy.request({
        method: 'DELETE',
        url: `/booking/${bookingId}`,
        headers: {
            Cookie: `token=${authToken}`,
        },
        failOnStatusCode: false,
    });
}
