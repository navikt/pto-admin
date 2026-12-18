import { Tag } from '@navikt/ds-react';
import React from 'react';

type BooleanTagProps = { value: boolean } & (
	{ noIsGood?: boolean | undefined; neutral?: never } | { neutral: true; noIsGood?: never }
);

export function BooleanTag({ value, noIsGood, neutral }: BooleanTagProps) {
	const text = value ? 'Ja' : 'Nei';
	const isPositive = noIsGood ? !value : value;
	const variant = neutral ? 'neutral-moderate' : isPositive ? 'success-moderate' : 'error-moderate';
	return (
		<Tag size="small" variant={variant}>
			{text}
		</Tag>
	);
}
