import React from 'react';
import { ViewType, useViewStore } from '../../store/view-store';
import { useAppStore } from '../../store/app-store';
import { BodyShort, Heading, Tabs } from '@navikt/ds-react';

export function Navigation() {
	const { loggedInUser } = useAppStore();
	const { changeView, view } = useViewStore();
	const harFullTilgang = loggedInUser?.harFullTilgang === true;
	const valgtView = harFullTilgang ? view : ViewType.INNSYN;

	return (
		<header className="flex drop-shadow-xl flex-col bg-white flex-1 px-10">
			<div className="flex flex-row flex-1 pt-4 justify-between items-baseline">
				<Heading size="medium" className="">
					POAO Admin
				</Heading>
				<BodyShort>{loggedInUser?.navn || ''}</BodyShort>
			</div>
			<Tabs value={valgtView} onChange={value => changeView(value as ViewType)}>
				<Tabs.List>
					{harFullTilgang && (
						<>
							<Tabs.Tab value={ViewType.HOVEDSIDE} label="Hovedside" />
							<Tabs.Tab value={ViewType.VEDTAKSSTOTTE} label="Vedtaksstøtte" />
							<Tabs.Tab value={ViewType.REPUBLISERING_KAFKA} label="Republisering Kafka" />
							<Tabs.Tab value={ViewType.VEILARBPORTEFOLJE} label="Veilarbportefolje" />
							<Tabs.Tab value={ViewType.TEAM_DAB} label="Team DAB" />
						</>
					)}
					<Tabs.Tab value={ViewType.INNSYN} label="Innsyn" />
				</Tabs.List>
			</Tabs>
		</header>
	);
}
