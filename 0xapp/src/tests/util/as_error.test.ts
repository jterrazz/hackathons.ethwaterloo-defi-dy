import { asError } from '../../util/as_error';

describe('asError', () => {
    it('preserves the original error', () => {
        const error = new Error('Rejected');
        expect(asError(error)).toBe(error);
    });

    it('keeps the message of provider rejections', () => {
        expect(asError({ message: 'Declined' }).message).toBe('Declined');
        expect(asError('No connection').message).toBe('No connection');
        expect(asError(null).message).toBe('null');
    });
});
