import { z } from 'zod';

const cropSpecSchema = z.object({
	uri: z.string(),
	bounds: z
		.object({
			x: z.number().optional(),
			y: z.number().optional(),
			width: z.number(),
			height: z.number(),
		})
		.optional(),
	aspectRatio: z.string().optional(),
	type: z.string(),
	rotation: z.number().optional(),
});

const assetSchema = z.object({
	file: z.string(),
	size: z.number(),
	mimeType: z.string(),
	dimensions: z.object({
		width: z.number(),
		height: z.number(),
	}),
	secureUrl: z.string().optional(),
	orientation: z.string().optional(),
});
export type CropAsset = z.infer<typeof assetSchema>;

export const cropSchema = z.object({
	id: z.string(),
	author: z.string().optional(),
	date: z.string().optional(),
	specification: cropSpecSchema,
	master: assetSchema.optional(),
	assets: z.optional(assetSchema.array()),
});
export type CropData = z.infer<typeof cropSchema>;

const imageMetadata = z.object({
	dateTaken: z.string().optional(),
	description: z.string().optional(),
	credit: z.string().optional(),
	creditUri: z.string().optional(),
	byline: z.string().optional(),
	bylineTitle: z.string().optional(),
	title: z.string().optional(),
	copyright: z.string().optional(),
	suppliersReference: z.string().optional(),
	source: z.string().optional(),
	specialInstructions: z.string().optional(),
	keywords: z.array(z.string()).optional(),
	subLocation: z.string().optional(),
	city: z.string().optional(),
	state: z.string().optional(),
	country: z.string().optional(),
	subjects: z.array(z.string()).optional(),
	peopleInImage: z.array(z.string()).optional(),
	domainMetadata: z.unknown().optional(),
	imageType: z.string().optional(),
});

const usageRightsSchema = z.object({
	category: z.string().optional(),
});

export const imageSchema = z.object({
	id: z.string(),
	uploadTime: z.string(),
	uploadedBy: z.string(),
	lastModified: z.string().optional(),
	identifiers: z.record(z.string(), z.string()),
	uploadInfo: z
		.object({
			filename: z.string(),
		})
		.optional(),
	source: assetSchema,
	thumbnail: assetSchema.optional(),
	optimisedPng: assetSchema.optional(),
	fileMetadata: z.unknown().optional(),
	metadata: imageMetadata,
	originalMetadata: imageMetadata,
	usageRights: usageRightsSchema.optional(),
	originalUsageRights: usageRightsSchema.optional(),
	exports: cropSchema.array(),
	// usages
	// leases
	// collections
	// syndicationRights
	// embedding
	userMetadataLastModified: z.string().optional(),
});
export type GridImageData = z.infer<typeof imageSchema>;

const gridImage = z.object({
	uri: z.string().optional(),
	data: imageSchema.optional(),
});

export const gridImageResponse = z.object({
	image: gridImage.optional(),
	crop: z
		.object({
			data: cropSchema.optional(),
		})
		.optional(),
});
