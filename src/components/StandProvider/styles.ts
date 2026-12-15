import { css } from '@emotion/react';
import materialSymbolsOutlined from '../../fonts/MaterialSymbolsOutlined.css?inline';
import materialSymbolsRound from '../../fonts/MaterialSymbolsRound.css?inline';
import materialSymbolsSharp from '../../fonts/MaterialSymbolsSharp.css?inline';
import { semantic } from '../../terrazzo/build/stand';

export const guardianHeadline = css`
	@font-face {
		font-family: 'GH Guardian Headline';
		src: url('https://assets.guim.co.uk/static/frontend/fonts/guardian-headline/full-not-hinted/GHGuardianHeadline-Bold.woff2')
			format('woff2');
		font-weight: 700;
		font-style: normal;
		font-display: swap;
	}
`;

export const guardianTextEgyptian = css`
	@font-face {
		font-family: 'GuardianTextEgyptian';
		src: url('https://assets.guim.co.uk/static/frontend/fonts/guardian-textegyptian/full-not-hinted/GuardianTextEgyptian-Regular.woff2')
			format('woff2');
		font-weight: 400;
		font-style: normal;
		font-display: swap;
	}
	@font-face {
		font-family: 'GuardianTextEgyptian';
		src: url('https://assets.guim.co.uk/static/frontend/fonts/guardian-textegyptian/full-not-hinted/GuardianTextEgyptian-RegularItalic.woff2')
			format('woff2');
		font-weight: 400;
		font-style: italic;
		font-display: swap;
	}
	@font-face {
		font-family: 'GuardianTextEgyptian';
		src: url('https://assets.guim.co.uk/static/frontend/fonts/guardian-textegyptian/full-not-hinted/GuardianTextEgyptian-Bold.woff2')
			format('woff2');
		font-weight: 700;
		font-style: normal;
		font-display: swap;
	}
	@font-face {
		font-family: 'GuardianTextEgyptian';
		src: url('https://assets.guim.co.uk/static/frontend/fonts/guardian-textegyptian/full-not-hinted/GuardianTextEgyptian-BoldItalic.woff2')
			format('woff2');
		font-weight: 700;
		font-style: italic;
		font-display: swap;
	}
`;

export const rootBackgroundColor = css`
	:root {
		background-color: ${semantic.colors.bg.base};
	}
`;

export const rootTextColor = css`
	:root {
		color: ${semantic.colors.text.strong};
	}
`;

export const iconFonts = {
	outlined: materialSymbolsOutlined,
	rounded: materialSymbolsRound,
	sharp: materialSymbolsSharp,
};
