package no.nav.pto_admin.innsyn

import no.nav.pto_admin.innsyn.client.AoKontorClient
import no.nav.pto_admin.innsyn.client.VeilarboppfolgingClient
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.mockito.kotlin.mock
import org.mockito.kotlin.whenever
import tools.jackson.databind.DeserializationFeature
import tools.jackson.databind.cfg.DateTimeFeature
import tools.jackson.databind.json.JsonMapper
import tools.jackson.module.kotlin.KotlinModule

class InnsynServiceTest {
    private val fnr = "12345678910"
    private val token = "dummy-token"
    private val objectMapper: JsonMapper = JsonMapper.builder()
        .addModule(KotlinModule.Builder().build())
        .disable(DateTimeFeature.WRITE_DATES_AS_TIMESTAMPS)
        .disable(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES)
        .build()
    private val aoKontorClient = mock<AoKontorClient>()
    private val veilarboppfolgingClient = mock<VeilarboppfolgingClient>()
    private val innsynService = InnsynService(aoKontorClient, veilarboppfolgingClient)

    @Test
    fun testHentInnsynsdataFraAoKontor() {
        whenever(aoKontorClient.hentInnsynsdata(fnr, token)).thenReturn(getAoKontorMockResponse())

        val excelfil = innsynService.hentInnsynsdata(ident = fnr, token = token, Kildesystem.AO_KONTOR)

        assertTrue(excelfil.isNotEmpty())
    }

    fun getAoKontorMockResponse(): BrukerdataUttrekk {
        val response = """
            {
              "ident": "12345678910",
              "tabeller": [
                {
                  "navn": "arbeidsoppfolgingskontor",
                  "kolonner": [
                    "fnr",
                    "kontor_id",
                    "endret_av",
                    "endret_av_type",
                    "created_at",
                    "updated_at",
                    "historikk_entry",
                    "oppfolgingsperiode_id"
                  ],
                  "rader": [
                    [
                      "12345678910",
                      "0106",
                      "VEILARBOPPFOLGING",
                      "SYSTEM",
                      "2026-11-30T06:31:34.096827Z",
                      "2026-11-30T06:31:34.492590Z",
                      218377,
                      "079847fa-5583-46d0-8370-916353955ed3"
                    ]
                  ]
                },
                {
                  "navn": "arenakontor",
                  "kolonner": [
                    "fnr",
                    "kontor_id",
                    "created_at",
                    "updated_at",
                    "sist_endret_dato_arena",
                    "historikk_entry"
                  ],
                  "rader": []
                },
                {
                  "navn": "geografisktilknytningkontor",
                  "kolonner": [
                    "fnr",
                    "kontor_id",
                    "created_at",
                    "updated_at",
                    "gt",
                    "gt_type",
                    "historikk_entry"
                  ],
                  "rader": [
                    [
                      "12345678910",
                      "0106",
                      "2026-11-30T06:31:34.096827Z",
                      "2026-11-30T06:31:34.816014Z",
                      "3107",
                      "Kommune",
                      218378
                    ]
                  ]
                },
                {
                  "navn": "kontorhistorikk",
                  "kolonner": [
                    "id",
                    "ident",
                    "kontor_id",
                    "endret_av",
                    "endret_av_type",
                    "kontorendringstype",
                    "created_at",
                    "kontor_type",
                    "oppfolgingsperiode_id"
                  ],
                  "rader": [
                    [
                      218377,
                      "12345678910",
                      "0106",
                      "VEILARBOPPFOLGING",
                      "SYSTEM",
                      "AutomatiskNorgRuting",
                      "2026-11-30T06:31:34.096827Z",
                      "ARBEIDSOPPFOLGING",
                      "079847fa-5583-46d0-8370-916353955ed3"
                    ],
                    [
                      218378,
                      "12345678910",
                      "0106",
                      "VEILARBOPPFOLGING",
                      "SYSTEM",
                      "GTKontorVedOppfolgingStart",
                      "2026-11-30T06:31:34.096827Z",
                      "GEOGRAFISK_TILKNYTNING",
                      "079847fa-5583-46d0-8370-916353955ed3"
                    ]
                  ]
                },
                {
                  "navn": "ident_mapping",
                  "kolonner": [
                    "ident",
                    "ident_type",
                    "historisk",
                    "intern_ident",
                    "created_at",
                    "updated_at",
                    "slettet_hos_oss"
                  ],
                  "rader": [
                    [
                      "12345678910",
                      "FNR",
                      false,
                      6392347,
                      "2026-11-30T06:30:55.466555Z",
                      "2026-11-30T06:30:55.768314Z",
                      null
                    ],
                    [
                      "1234567891011",
                      "AKTOR_ID",
                      false,
                      6392347,
                      "2026-11-30T06:30:55.466555Z",
                      "2026-11-30T06:30:55.768347Z",
                      null
                    ]
                  ]
                }
              ]
            }
        """.trimIndent()
        return objectMapper.readValue(response, BrukerdataUttrekk::class.java)
    }
}