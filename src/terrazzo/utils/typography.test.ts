import { semantic } from '../../terrazzo/build/stand';
import {
	convertTypographyToEmotionObjectStyle,
	convertTypographyToEmotionStringStyle,
} from '../../utils';

const replaceNewLines = (str: string) => str.replace(/[\n\r\t]/g, '');

describe('Typography Tokens', () => {
	describe('convertTypographyToEmotionStringStyle', () => {
		it('should convert semantic typography to css string', () => {
			const titleSmToken = semantic.typography.titleSm;
			const headingXlToken = semantic.typography.headingXl;
			const bodyItalicLgToken = semantic.typography.bodyItalicLg;

			const titleSmStyles = convertTypographyToEmotionStringStyle(titleSmToken);
			const headingXlStyles =
				convertTypographyToEmotionStringStyle(headingXlToken);
			const bodyItalicLgStyles =
				convertTypographyToEmotionStringStyle(bodyItalicLgToken);

			expect(replaceNewLines(titleSmStyles.styles)).toBe(
				'font-family: var(--stand-semantic-typography-title-sm-font-font-family);font-size: var(--stand-semantic-typography-title-sm-font-font-size);font-style: var(--stand-semantic-typography-title-sm-font-font-style);font-weight: var(--stand-semantic-typography-title-sm-font-font-weight);line-height: var(--stand-semantic-typography-title-sm-font-line-height);letter-spacing: var(--stand-semantic-typography-title-sm-letter-spacing);font-variation-settings: "wdth" var(--stand-semantic-typography-title-sm-font-width);',
			);
			expect(replaceNewLines(headingXlStyles.styles)).toBe(
				'font-family: var(--stand-semantic-typography-heading-xl-font-font-family);font-size: var(--stand-semantic-typography-heading-xl-font-font-size);font-style: var(--stand-semantic-typography-heading-xl-font-font-style);font-weight: var(--stand-semantic-typography-heading-xl-font-font-weight);line-height: var(--stand-semantic-typography-heading-xl-font-line-height);letter-spacing: var(--stand-semantic-typography-heading-xl-letter-spacing);font-variation-settings: "wdth" var(--stand-semantic-typography-heading-xl-font-width);',
			);
			expect(replaceNewLines(bodyItalicLgStyles.styles)).toBe(
				'font-family: var(--stand-semantic-typography-body-italic-lg-font-font-family);font-size: var(--stand-semantic-typography-body-italic-lg-font-font-size);font-style: var(--stand-semantic-typography-body-italic-lg-font-font-style);font-weight: var(--stand-semantic-typography-body-italic-lg-font-font-weight);line-height: var(--stand-semantic-typography-body-italic-lg-font-line-height);letter-spacing: var(--stand-semantic-typography-body-italic-lg-letter-spacing);font-variation-settings: "wdth" var(--stand-semantic-typography-body-italic-lg-font-width);',
			);
		});
	});

	describe('convertTypographyToEmotionObjectStyle', () => {
		it('should convert semantic typography to emotion object styles', () => {
			const titleSmToken = semantic.typography.titleSm;
			const headingXlToken = semantic.typography.headingXl;
			const bodyItalicLgToken = semantic.typography.bodyItalicLg;

			const titleSmStyles = convertTypographyToEmotionObjectStyle(titleSmToken);
			const headingXlStyles =
				convertTypographyToEmotionObjectStyle(headingXlToken);
			const bodyItalicLgStyles =
				convertTypographyToEmotionObjectStyle(bodyItalicLgToken);

			expect(titleSmStyles).toEqual({
				fontFamily:
					'var(--stand-semantic-typography-title-sm-font-font-family)',
				fontSize: 'var(--stand-semantic-typography-title-sm-font-font-size)',
				fontStyle: 'var(--stand-semantic-typography-title-sm-font-font-style)',
				fontWeight:
					'var(--stand-semantic-typography-title-sm-font-font-weight)',
				lineHeight:
					'var(--stand-semantic-typography-title-sm-font-line-height)',
				letterSpacing:
					'var(--stand-semantic-typography-title-sm-letter-spacing)',
				fontVariationSettings:
					'"wdth" var(--stand-semantic-typography-title-sm-font-width)',
			});
			expect(headingXlStyles).toEqual({
				fontFamily:
					'var(--stand-semantic-typography-heading-xl-font-font-family)',
				fontSize: 'var(--stand-semantic-typography-heading-xl-font-font-size)',
				fontStyle:
					'var(--stand-semantic-typography-heading-xl-font-font-style)',
				fontWeight:
					'var(--stand-semantic-typography-heading-xl-font-font-weight)',
				lineHeight:
					'var(--stand-semantic-typography-heading-xl-font-line-height)',
				letterSpacing:
					'var(--stand-semantic-typography-heading-xl-letter-spacing)',
				fontVariationSettings:
					'"wdth" var(--stand-semantic-typography-heading-xl-font-width)',
			});
			expect(bodyItalicLgStyles).toEqual({
				fontFamily:
					'var(--stand-semantic-typography-body-italic-lg-font-font-family)',
				fontSize:
					'var(--stand-semantic-typography-body-italic-lg-font-font-size)',
				fontStyle:
					'var(--stand-semantic-typography-body-italic-lg-font-font-style)',
				fontWeight:
					'var(--stand-semantic-typography-body-italic-lg-font-font-weight)',
				lineHeight:
					'var(--stand-semantic-typography-body-italic-lg-font-line-height)',
				letterSpacing:
					'var(--stand-semantic-typography-body-italic-lg-letter-spacing)',
				fontVariationSettings:
					'"wdth" var(--stand-semantic-typography-body-italic-lg-font-width)',
			});
		});
	});
});
