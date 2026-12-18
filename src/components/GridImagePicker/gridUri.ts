export const DEFAULT_GRID_PARAMS = 'cropType=all';

export const getCropPageUrl = (
	gridUri: string,
	imageId: string,
	cropId: string,
) => `${gridUri}/images/${imageId}?crop=${cropId}`;

export const getGridAssetUrl = (
	gridImageSourceDomain: string,
	imageId: string,
	cropId: string,
	imageSize = 140,
) => `${gridImageSourceDomain}/${imageId}/${cropId}/${imageSize}.jpg`;

export const getCropSelectPage = (
	gridUri: string,
	imageId: string,
	queryString: string,
) => `${gridUri}/images/${imageId}?${queryString}`;

export const getImageSearchPage = (gridUri: string, queryString: string) =>
	`${gridUri}/search?${queryString}`;
