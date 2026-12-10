import { css } from '@emotion/react';
import { base, semantic } from '../..';
import { convertTypographyToEmotionStringStyle } from '../../utils';

export const tableStyles = css`
	width: 100%;
	border-collapse: collapse;
	${convertTypographyToEmotionStringStyle(semantic.typography.bodySm)}

	th {
		text-align: left;
		${convertTypographyToEmotionStringStyle(semantic.typography.headingSm)}
		padding: ${base.spacing['12Rem']} ${base.spacing['8Rem']};
		border-bottom: ${semantic.sizing.border.md} solid
			${semantic.colors.border.strong};
		position: sticky;
		top: 0;
		background: ${semantic.colors.bg.base};
	}

	td {
		padding: ${base.spacing['12Rem']} ${base.spacing['8Rem']};
		border-bottom: ${semantic.sizing.border.default} solid
			${semantic.colors.border.weak};
		vertical-align: middle;
	}

	tr:hover {
		background: ${semantic.colors.bg.raisedLevel1};
	}
`;
