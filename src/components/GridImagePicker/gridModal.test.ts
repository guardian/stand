import { cropSchema, imageSchema } from './gridModel';
import { API_IMAGE_PAGE, GRID_IFRAME_MESSAGE } from './testFixtures';

describe('imageSchema', () => {
	it('parses the sample API fixture', () => {
		expect(imageSchema.safeParse(API_IMAGE_PAGE.data).error).toBeUndefined();
	});

	it('parses the image on the iframe message', () => {
		expect(
			imageSchema.safeParse(GRID_IFRAME_MESSAGE.image.data).error,
		).toBeUndefined();
	});
});

describe('cropSchema', () => {
	it('parses all the exports on the API fixture', () => {
		API_IMAGE_PAGE.data.exports.forEach((crop) => {
			expect(cropSchema.safeParse(crop).error).toBeUndefined();
		});
	});

	it('parses the crop on the iframe message', () => {
		expect(
			cropSchema.safeParse(GRID_IFRAME_MESSAGE.crop.data).error,
		).toBeUndefined();
	});
});
