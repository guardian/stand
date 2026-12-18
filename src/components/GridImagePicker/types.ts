import type { SerializedStyles } from '@emotion/react';
import type { DeepPartial, DefaultProps } from '../../util/types';
import type { DialogTheme, ModalTheme } from '../Modal/styles';
import type { CropAsset, CropData, GridImageData } from './gridModel';
import type { GridImagePickerTheme } from './styles';

type CropPickData = {
	asset: CropAsset;
	crop: CropData;
	image: GridImageData;
	cropPageUrl: string;
	imageAssetUrl: string;
};

export type ImageAndCrop = {
	crop: CropData;
	image: GridImageData;
};

type ImageAssetParams = {
	imageId: string;
	cropId: string;
	imageSize?: number;
	assetUrl?: string;
};

export type GridImagePickerProps = DefaultProps<GridImagePickerTheme> & {
	handleCropData: (data: CropPickData) => void;
	gridUri: string;
	initialValues?: ImageAssetParams;
	noThumbnail?: boolean;
	gridImageSourceDomain?: string;
	hideDisabledButtons?: boolean;
	noPageUrlButton?: boolean;
	initialFailure?: string;
	maximumAssetSize?: number;
	minimumAssetSize?: number;
	searchParams?: string;
	imageTypeDescription?: string;
	dangerouslyOverrideCssForModal?: SerializedStyles | SerializedStyles[];
	modalTheme?: DeepPartial<ModalTheme>;
	dialogTheme?: DeepPartial<DialogTheme>;
};
