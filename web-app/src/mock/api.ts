import { delay, http, HttpResponse, RequestHandler } from 'msw';
import { DEFAULT_DELAY_MILLISECONDS } from './index';
import { Dialog } from '../api/veilarbdialog';
import { AvslutningsStatusDto } from '../api/veilarboppfolging';

const antallAvsluttet = {
	antallAvsluttet: 500,
	antallKunneIkkeAvsluttes: 2
};

const aktivitetMock = {
	id: '123321123',
	funksjonellId: '4e123456-7890-1234-5678-901234567890',
	versjon: 7,
	endretDato: '2026-09-25T10:15:00.000Z',
	opprettetDato: '2026-09-20T08:00:00.000Z',
	status: 'GJENNOMFORES',
	historisk: false,
	type: 'EKSTERNAKTIVITET',
	eksternAktivitet: {
		type: 'SOKEAVTALE'
	},
	tittel: 'Mock aktivitet',
	beskrivelse: 'Mock data for single aktivitet lookup',
	lenke: 'https://example.invalid/aktivitet/123321123',
	avtalt: true,
	arbeidsgiver: 'NAV',
	arbeidssted: 'Oslo',
	oppfolgingsperiodeId: '550e8400-e29b-41d4-a716-446655440000',
	forhaandsorientering: {
		id: 'fo-1',
		type: 'SMS',
		tekst: 'Forhåndsorientering sendt',
		lestDato: '2026-09-21T09:00:00.000Z'
	},
	stillingFraNavData: {
		cvKanDelesData: {
			kanDeles: true,
			endretTidspunkt: '2026-09-21T09:00:00.000Z',
			endretAv: 'Z123456',
			endretAvType: 'SYSTEM',
			avtaltDato: '2026-09-22T09:00:00.000Z'
		},
		soknadsfrist: '2026-10-01',
		svarfrist: '2026-10-05',
		arbeidsgiver: 'NAV',
		bestillingsId: 'best-1',
		stillingsId: 'still-1',
		arbeidssted: 'Oslo',
		soknadsstatus: 'SENDT',
		livslopsStatus: 'AKTIV',
		varselId: 'varsel-1',
		detaljer: 'Detaljer for mock aktivitet',
		kontaktpersonData: {
			navn: 'Kari Nordmann',
			tittel: 'HR',
			mobil: '99999999'
		}
	}
};

export const handlers: RequestHandler[] = [
	http.get('/api/auth/me', async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json({
			navn: 'Test Testersen'
		});
	}),

	http.post('/api/v2/ident/hent-fnr', async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json({
			fnr: '12345678900'
		});
	}),
	http.post('/api/v2/ident/hent-aktorid', async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json({
			aktorId: '1111222344555'
		});
	}),
	http.post('/api/v2/ident/hent-identer', async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json([
			{ ident: '12345678900', historisk: false, gruppe: 'FOLKEREGISTERIDENT' },
			{ ident: '09876543211', historisk: true, gruppe: 'FOLKEREGISTERIDENT' },
			{ ident: '1111222344555', historisk: false, gruppe: 'AKTORID' },
			{ ident: '9998887776665', historisk: true, gruppe: 'AKTORID' }
		]);
	}),
	http.get('/api/tilgang/enhet', async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json({
			harTilgang: true
		});
	}),
	http.post('/api/v2/tilgang/hent-skriv', async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json({
			harTilgang: true
		});
	}),
	http.post('/api/v2/tilgang/hent-les', async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json({
			harTilgang: true
		});
	}),
	http.get('/api/tilgang/kode6', async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json({
			harTilgang: true
		});
	}),
	http.get('/api/tilgang/kode7', async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json({
			harTilgang: false
		});
	}),
	http.get('/api/tilgang/skjermet', async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json({
			harTilgang: false
		});
	}),
	http.put('/api/admin/veilarbvedtaksstotte/slett-vedtak', async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.text('', { status: 200 });
	}),
	http.put('/api/admin/veilarbvedtaksstotte/sladd-vedtak', async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(200);
	}),
	http.post('/api/admin/veilarbvedtaksstotte/republiser/siste-14a-vedtak', async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.post('/api/admin/veilarbvedtaksstotte/republiser/vedtak-14a-fattet-dvh', async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.get('/api/admin/veilarbportefolje/opensearch/getAliases', async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(
			'{"brukerindeks_20220825_0215":{"aliases":{"brukerindeks":{}}},".kibana_1":{"aliases":{".kibana":{}}},".opensearch-notebooks":{"aliases":{}}'
		);
	}),
	http.post(`/api/admin/veilarboppfolging/republiser/oppfolgingsperioder`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.post(`/api/v2/admin/veilarboppfolging/republiser/utmeldingskandidat`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.post(`/api/v2/admin/veilarboppfolging/republiser/utmeldingskandidater/aktive`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.post(`/api/admin/veilarboppfolging/avsluttBrukere`, async () => {
		await delay(10000);
		return HttpResponse.json(antallAvsluttet);
	}),
	http.post(`/api/veilarboppfolging/api/v2/admin/veilarboppfolging/avslutning-status`, async () => {
		await delay(100);
		return HttpResponse.json({
			[window.crypto.randomUUID()]: {
				erArbeidssoeker: true,
				erDeltakerIUngdomsprogrammet: false,
				erIserv: false,
				harAap: false,
				harAktiveTiltaksdeltakelser: false,
				inaktiveringsDato: '12-12-12',
				kanAvslutte: false,
				underKvp: false,
				underOppfolging: false
			} as AvslutningsStatusDto,
			[window.crypto.randomUUID()]: {
				erArbeidssoeker: false,
				erDeltakerIUngdomsprogrammet: false,
				erIserv: false,
				harAap: true,
				harAktiveTiltaksdeltakelser: false,
				inaktiveringsDato: null,
				kanAvslutte: false,
				underKvp: false,
				underOppfolging: true
			} as AvslutningsStatusDto
		});
	}),
	http.post(`/api/admin/veilarbdialog/republiser/endring-paa-dialog`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.post(`/api/admin/veilarbarena/republiser/endring-pa-bruker/all`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.put(`/api/admin/veilarbportefolje/indeks/bruker`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.put(`/api/admin/veilarbportefolje/indeks/bruker/fnr`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.post(`/api/admin/veilarbportefolje/indeks/AlleBrukere`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.post(`/api/admin/veilarbportefolje/indeks/AlleBrukereNyIndex`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.post(`/api/admin/veilarbportefolje/indeks/portefoljeindeksering`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.text(window.crypto.randomUUID());
	}),
	http.post(`/api/admin/veilarbportefolje/opensearch/createindex`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json('index-001');
	}),
	http.post(`/api/admin/veilarbportefolje/opensearch/assignAliasToIndex`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json('success');
	}),
	http.post(`/api/admin/veilarbportefolje/opensearch/deleteIndex`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(true);
	}),
	http.post(`/api/admin/veilarbportefolje/pdl/lastInnDataFraPdl`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.get('/api/aktivitet-arena-acl/api/admin/deltaker/mapping', async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json([
			{
				deltakelseId: 101,
				aktivitetId: 'arena-akt-1',
				aktivitetKategori: 'ARBEIDSSOKER',
				oppfolgingsPeriodeId: '550e8400-e29b-41d4-a716-446655440000',
				oppfolgingsPeriodeSluttTidspunkt: null
			},
			{
				deltakelseId: 102,
				aktivitetId: 'arena-akt-2',
				aktivitetKategori: 'TILTAK',
				oppfolgingsPeriodeId: '550e8400-e29b-41d4-a716-446655440001',
				oppfolgingsPeriodeSluttTidspunkt: '2025-01-01T00:00:00.000Z'
			}
		]);
	}),
	http.get('/api/aktivitet-arena-acl/api/admin/arena/:arenaId/data', async ({ params }) => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		const arenaId = String(params.arenaId);
		return HttpResponse.json([
			{
				id: 1,
				arenaTableName: 'ARENA_OPPFOLGING',
				arenaId,
				operation: 'INSERT',
				operationPosition: '1',
				operationTimestamp: '2026-09-22T10:30:00.000Z',
				ingestStatus: 'FAILED',
				ingestedTimestamp: null,
				ingestAttempts: 4,
				lastAttempted: '2026-09-25T12:15:00.000Z',
				note: 'Feilet etter gjentatte forsøk.\nManglende referanse i Arena.'
			},
			{
				id: 2,
				arenaTableName: 'ARENA_OPPFOLGING',
				arenaId,
				operation: 'UPDATE',
				operationPosition: '2',
				operationTimestamp: '2026-09-24T08:00:00.000Z',
				ingestStatus: 'IGNORED',
				ingestedTimestamp: '2026-09-24T08:01:00.000Z',
				ingestAttempts: 1,
				lastAttempted: '2026-09-24T08:01:00.000Z',
				note: 'Ignorert fordi raden allerede var identisk.'
			},
			{
				id: 3,
				arenaTableName: 'ARENA_OPPFOLGING',
				arenaId,
				operation: 'INSERT',
				operationPosition: '3',
				operationTimestamp: '2026-09-23T09:10:00.000Z',
				ingestStatus: 'HANDLED',
				ingestedTimestamp: '2026-09-23T09:11:00.000Z',
				ingestAttempts: 1,
				lastAttempted: '2026-09-23T09:11:00.000Z',
				note: 'Håndtert normalt.'
			},
			{
				id: 4,
				arenaTableName: 'ARENA_OPPFOLGING',
				arenaId,
				operation: 'INSERT',
				operationPosition: '4',
				operationTimestamp: '2026-09-23T10:00:00.000Z',
				ingestStatus: 'HANDLED_AND_IGNORED',
				ingestedTimestamp: '2026-09-23T10:02:00.000Z',
				ingestAttempts: 1,
				lastAttempted: '2026-09-23T10:02:00.000Z',
				note: 'Håndtert, men en del av payloaden ble ignorert.'
			},
			{
				id: 5,
				arenaTableName: 'ARENA_OPPFOLGING',
				arenaId,
				operation: 'INSERT',
				operationPosition: '5',
				operationTimestamp: '2026-09-25T07:30:00.000Z',
				ingestStatus: 'QUEUED',
				ingestedTimestamp: null,
				ingestAttempts: 0,
				lastAttempted: null,
				note: 'Ligger i kø og venter på neste kjøring.'
			},
			{
				id: 6,
				arenaTableName: 'ARENA_OPPFOLGING',
				arenaId,
				operation: 'UPDATE',
				operationPosition: '6',
				operationTimestamp: '2026-09-20T14:00:00.000Z',
				ingestStatus: 'RETRY',
				ingestedTimestamp: null,
				ingestAttempts: 2,
				lastAttempted: '2026-09-25T11:00:00.000Z',
				note: 'Skal prøves igjen etter transient feil.'
			},
			{
				id: 7,
				arenaTableName: 'ARENA_OPPFOLGING',
				arenaId,
				operation: 'DELETE',
				operationPosition: '7',
				operationTimestamp: '2026-09-18T13:15:00.000Z',
				ingestStatus: 'INVALID',
				ingestedTimestamp: null,
				ingestAttempts: 1,
				lastAttempted: '2026-09-18T13:16:00.000Z',
				note: 'Ugyldig dataformat i kilde.'
			},
			{
				id: 8,
				arenaTableName: 'ARENA_OPPFOLGING',
				arenaId,
				operation: 'INSERT',
				operationPosition: '8',
				operationTimestamp: '2026-09-19T08:45:00.000Z',
				ingestStatus: 'NEW',
				ingestedTimestamp: null,
				ingestAttempts: 0,
				lastAttempted: null,
				note: 'Ny rad som ikke er behandlet enda.'
			}
		]);
	}),
	http.post(`/api/veilarboppfolging/veilarboppfolging/api/graphql`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json({
			data: {
				oppfolgingsPerioder: [
					{
						startTidspunkt: '2024-01-01',
						sluttTidspunkt: null,
						id: '550e8400-e29b-41d4-a716-446655440000'
					},
					{
						startTidspunkt: '2021-01-01',
						sluttTidspunkt: '2023-01-01',
						id: '550e8400-e29b-41d4-a716-446655440001'
					}
				]
			}
		});
	}),
	http.post(`/api/veilarbdialog/veilarbdialog/graphql`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json({
			data: {
				dialoger: [
					{
						opprettetDato: '2021-01-01',
						ferdigBehandlet: true,
						lest: true,
						venterPaSvar: true,
						historisk: false,
						id: '121',
						sisteDato: '2021-01-01',
						erLestAvBruker: true,
						oppfolgingsperiode: '550e8400-e29b-41d4-a716-446655440001'
					},
					{
						opprettetDato: '2021-02-01',
						ferdigBehandlet: true,
						lest: true,
						venterPaSvar: true,
						historisk: false,
						id: '124',
						sisteDato: '2021-01-01',
						erLestAvBruker: true,
						oppfolgingsperiode: '550e8400-e29b-41d4-a716-446655440001'
					},
					{
						opprettetDato: '2025-01-01',
						ferdigBehandlet: true,
						lest: true,
						venterPaSvar: true,
						historisk: false,
						id: '123',
						sisteDato: '2021-01-01',
						erLestAvBruker: true,
						oppfolgingsperiode: '550e8400-e29b-41d4-a716-446655440000'
					}
				] satisfies Dialog[]
			}
		});
	}),
	http.post(`/api/veilarbaktivitet/veilarbaktivitet/graphql`, async ({ request }) => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		const body = (await request.json()) as { query?: string };
		const query = body.query ?? '';
		if (/query\s+hentAktivitet\s*\(/.test(query)) {
			return HttpResponse.json({
				data: {
					aktivitet: aktivitetMock
				}
			});
		}

		return HttpResponse.json({
			data: {
				perioder: [
					{
						id: '550e8400-e29b-41d4-a716-446655440000',
						aktiviteter: [
							{
								...aktivitetMock,
								versjon: 1,
								type: 'SOKEAVTALE',
								historisk: false,
								eksternAktivitet: {
									type: 'SOKEAVTALE'
								}
							},
							{
								id: '125321312',
								funksjonellId: '4e123456-7890-1234-5678-901234567891',
								versjon: 3,
								endretDato: '2021-01-01T00:00:00.000Z',
								opprettetDato: '2021-01-01T00:00:00.000Z',
								status: 'GJENNOMFORES',
								historisk: false,
								type: 'SOKEAVTALE'
							}
						]
					},
					{
						id: '550e8400-e29b-41d4-a716-446655440001',
						aktiviteter: [
							{
								id: '124321312',
								funksjonellId: '4e123456-7890-1234-5678-901234567892',
								versjon: 1,
								endretDato: '2021-01-01T00:00:00.000Z',
								opprettetDato: '2021-01-01T00:00:00.000Z',
								status: 'GJENNOMFORES',
								historisk: false,
								type: 'SOKEAVTALE'
							}
						]
					}
				]
			}
		});
	}),
	http.post(
		`/api/veilarbaktivitet/veilarbaktivitet/bulk/flytt-aktiviteter-til-siste-periode`,
		async ({ request }) => {
			await delay(DEFAULT_DELAY_MILLISECONDS);
			const body = (await request.json()) as { aktorIds?: string[] };
			const aktorIds = body.aktorIds ?? [];
			const response = Object.fromEntries(aktorIds.map((aktorId, index) => [aktorId, index + 1]));
			return HttpResponse.json(response);
		}
	),
	http.post(`/api/ao-oppfolgingskontor/graphql`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json({
			data: {
				kontorTilhorigheter: {
					arena: { kontorId: '4151', kontorNavn: 'Nasjonal oppfølgingsenhet' },
					geografiskTilknytning: { kontorId: '3030', kontorNavn: 'Sogn' },
					arbeidsoppfolging: { kontorId: '4151', kontorNavn: 'Nasjonal oppfølgingsenhet' }
				},
				kontorHistorikk: [
					{
						kontorId: '4145',
						kontorType: 'ARENA',
						endringsType: 'ArenaKontorVedOppfolgingStart',
						endretAv: 'ARENA',
						endretAvType: 'SYSTEM',
						endretTidspunkt: '2021-01-01T00:00:00.000Z'
					},
					{
						kontorId: '4145',
						kontorType: 'ARBEIDSOPPFOLGING',
						endringsType: 'ArenaKontorVedOppfolgingStart',
						endretAv: 'ARENA',
						endretAvType: 'SYSTEM',
						endretTidspunkt: '2021-03-01T00:00:00.000Z'
					},
					{
						kontorId: '4145',
						kontorType: 'GEOGRAFISK_TILKNYTNING',
						endringsType: 'ArenaKontorVedOppfolgingStart',
						endretAv: 'ARENA',
						endretAvType: 'SYSTEM',
						endretTidspunkt: '2021-02-01T00:00:00.000Z'
					}
				]
			}
		});
	}),
	http.post(`/api/ao-oppfolgingskontor/admin/kontortelling`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(42);
	}),
	http.post(`/api/ao-oppfolgingskontor/admin/merge-kontorer`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return new HttpResponse(null, { status: 200 });
	}),
	http.post(`/api/ao-oppfolgingskontor/admin/hent-intern-ident`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json({ internIdent: 123456 });
	}),
	http.post(`/api/ao-oppfolgingskontor/admin/identer-for-intern-ident`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json({ aktorId: '1111222344555', fnr: '12345678900' });
	}),
	http.get(`/api/ao-oppfolgingskontor/admin/failed-messages`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json([
			{
				id: 1,
				topic: 'aapen-arbeidsoppfolging-kontorEndret-v1',
				messageKeyText: '12345678-abcd-1234-efgh-123456789012',
				humanReadableValue: 'KontorEndret for bruker 12345678900',
				failureReason: 'Connection refused: broker not available',
				retryCount: 3,
				queueTimestamp: '2026-04-09T10:30:00.000Z',
				lastAttemptTimestamp: '2026-04-09T12:15:00.000Z'
			},
			{
				id: 2,
				topic: 'aapen-arbeidsoppfolging-kontorEndret-v1',
				messageKeyText: '98765432-dcba-4321-hgfe-987654321098',
				humanReadableValue: 'KontorEndret for bruker 98765432100',
				failureReason: 'Timeout after 30000ms',
				retryCount: 1,
				queueTimestamp: '2026-04-10T08:00:00.000Z',
				lastAttemptTimestamp: null
			}
		]);
	}),
	http.delete(`/api/ao-oppfolgingskontor/admin/failed-messages/:id`, async ({ params }) => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		const id = Number(params.id);
		if (!id || id <= 0) {
			return new HttpResponse(null, { status: 400 });
		}
		return new HttpResponse(null, { status: 200 });
	}),
	http.get(`/api/admin/veilarbportefolje/hentData/hentDataForBruker/muligeValg`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json([
			{ name: 'PDL_DATA', displayName: 'Persondata (PDL)' },
			{ name: 'ENSLIG_FORSORGER_DATA', displayName: 'Enslig forsørger' }
		]);
	}),
	http.post(`/api/admin/veilarbarena/republiser/endring-pa-bruker`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.post(`/api/admin/veilarbportefolje/hentData/hentDataForBruker/forValgte`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.post(`/api/admin/veilarbportefolje/lastInnTildelingsdatoForBrukere`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.post(`/api/admin/veilarbportefolje/lastInnUforetrygd`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.post(`/api/admin/veilarbportefolje/lastInnTildelingsdatoForBrukere`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(window.crypto.randomUUID());
	}),
	http.post(`/api/admin/veilarbvedtaksstotte/aktoridSjekk`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(true);
	}),
	http.post(`/api/admin/veilarbportefolje/aktoridSjekk`, async () => {
		await delay(DEFAULT_DELAY_MILLISECONDS);
		return HttpResponse.json(false);
	})
];
