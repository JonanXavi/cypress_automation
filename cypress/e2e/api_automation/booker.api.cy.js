/// <reference types="Cypress" />
import * as allure from 'allure-js-commons';
import { getAuthToken } from '../../utils/auth.api';
import { createBooking, getBooking, updateBooking } from '../../utils/booking.api';

describe('Booking API | Reservation management', () => {
    let authToken;
    let createdBookingId;

    beforeEach(() => {
        allure.owner('Jonathan Fernández');
        allure.tags('Booking API', 'API');
    });

    before(() => {
        getAuthToken().then((token) => {
            authToken = token;
        });
    });

    afterEach(() => {
        if (!Number.isSafeInteger(createdBookingId)) return;

        const url = `/booking/${createdBookingId}`;
        createdBookingId = undefined;

        cy.request({
            method: 'DELETE',
            url,
            headers: {
                Cookie: `token=${authToken}`,
            },
            failOnStatusCode: false,
        }).then(() => {
            cy.request({
                method: 'GET',
                url,
                failOnStatusCode: false,
            }).then((response) => {
                expect(response.status).to.eq(404);
            });
        });
    });

    it('[GET] Returns the list of existing reservations', () => {
        cy.api('/booking').then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.length).to.be.greaterThan(0);
            expect(response.body[0]).to.have.property('bookingid');
        });
    });

    it('[POST] Creates a new reservation successfully', () => {
        createBooking().then(({ bookingId, body, response }) => {
            createdBookingId = bookingId;
            expect(response.status).to.eq(200);
            expect(bookingId).to.be.a('number');
            expect(response.body.booking).to.deep.equal(body);
        });
    });

    it('[PATCH] Updates specific fields of an existing reservation', () => {
        createBooking().then(({ bookingId, body }) => {
            createdBookingId = bookingId;
            expect(Number.isSafeInteger(bookingId)).to.eq(true);

            updateBooking(bookingId, body, authToken).then(({ response, changes, expectedBooking }) => {
                expect(response.status).to.eq(200);
                expect(response.body).to.include(changes);

                getBooking(bookingId).then((updatedBooking) => {
                    expect(updatedBooking.status).to.eq(200);
                    expect(updatedBooking.body).to.deep.equal(expectedBooking);
                });
            });
        });
    });

    it('[DELETE] Deletes an existing reservation', () => {
        cy.api({
            method: 'DELETE',
            url: '/booking/1',
            headers: {
                Cookie: `token=${authToken}`,
            },
            failOnStatusCode: false,
        }).then((response) => {
            expect(response.status).to.eq(201);
            expect(response.statusText).to.eq('Created');
        });
    });
});
